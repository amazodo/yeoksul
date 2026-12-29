/**
 * 담아 둔 이름 (T18.8, FR-NM-16): 담은 이름과 한자만 브라우저에 남고, 깨진 값은 버리며, 모두 빼면 저장한 것도 지운다.
 * 견줄 때는 지금 넣은 사주로 다시 셈하고, 보낼 글에 생년월일시가 없다.
 */
import { NO_PEOPLE } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  keptNameKey,
  SHORTLIST_LIMIT,
  shortlistOf,
  shortlistTextOf,
  type KeptName,
} from '@/features/naming/name-shortlist';

import { NAME_SHORTLIST_KEY, useNameShortlistStore } from './name-shortlist-store';

// 테스트는 node 환경이라 브라우저 저장소를 메모리로 흉내 낸다 (스토어를 불러오기 전에)
const memory = vi.hoisted(() => {
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true });
  return data;
});

/** 담을 이름 */
function nameOf(givenName: string, hanja: string): KeptName {
  return { entry: { surname: '김', givenName }, choice: ['金', ...Array.from(hanja)] };
}

const KEONU = nameOf('건우', '健宇');
const JIHYE = nameOf('지혜', '智慧');
const store = () => useNameShortlistStore.getState();
const stored = () => memory.get(NAME_SHORTLIST_KEY) ?? '';

/** 저장소에 이 값을 두고 화면을 새로 연 것처럼 읽는다 */
async function reopenWith(names: unknown) {
  memory.set(NAME_SHORTLIST_KEY, JSON.stringify({ state: { names }, version: 0 }));
  await useNameShortlistStore.persist.rehydrate();
}

beforeEach(() => {
  useNameShortlistStore.setState({ names: [] });
  memory.clear();
});

describe('담아 두기', () => {
  it('담은 이름과 한자만 남기고, 부모의 이름은 넣지 않는다', () => {
    const entry = { surname: '김', givenName: '건우', fatherName: '철수', motherName: '영희' };
    store().keep({ entry, choice: KEONU.choice });
    expect(store().names).toEqual([KEONU]);
    expect(stored()).toContain('건우');
    expect(stored()).not.toMatch(/철수|영희/);
  });

  it('같은 이름은 한 번만 담고, 한자가 다르면 따로 담는다', () => {
    for (const name of [KEONU, KEONU, nameOf('건우', '建祐'), JIHYE]) store().keep(name);
    expect(store().names).toHaveLength(3);
    store().drop(keptNameKey(KEONU));
    expect(store().names.map((name) => name.choice.join(''))).toEqual(['金建祐', '金智慧']);
  });

  it('자리가 없으면 더 담지 않는다', () => {
    const letters = Array.from('가나다라마바사아자차카타파하거너더러머버서어');
    for (const letter of letters) store().keep(nameOf(`${letter}온`, '  '));
    expect(store().names).toHaveLength(SHORTLIST_LIMIT);
  });

  it('새로 열어도 남아 있고, 깨진 값은 버린다', async () => {
    const broken = [{ entry: { surname: '金', givenName: 'x' }, choice: [] }, null, 7];
    await reopenWith([KEONU, ...broken, { ...JIHYE, choice: ['金'] }, JIHYE]);
    expect(store().names).toEqual([KEONU, JIHYE]);
    await reopenWith('엉뚱한 값');
    expect(store().names).toEqual([]);
  });

  it('모두 빼면 저장한 것도 지운다', () => {
    store().keep(KEONU);
    store().clear();
    expect(store().names).toEqual([]);
    expect(memory.has(NAME_SHORTLIST_KEY)).toBe(false);
  });
});

describe('견주기와 보낼 글', () => {
  it('점수가 높은 차례로 보이고, 글에 이름과 점수, 좋은 점, 주소가 있다', () => {
    const views = shortlistOf([JIHYE, KEONU], NO_PEOPLE, 'haerye');
    const scores = views.map((view) => view.result.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    const text = shortlistTextOf(views);
    expect(text).toMatch(/^이름 후보 2개 — 코도사\n\n1\. 김/);
    expect(text).toContain('김건우 (金健宇)');
    expect(text).toContain('뜻: 굳셀 건 · 집 우');
    expect(text).toContain('좋은 점:');
    expect(text).toContain('https://yeoksul.vercel.app/naming');
    for (const line of text.split('\n')) expect(checkSentence(line, 'user'), line).toEqual([]);
  });

  it('한자를 고르지 않은 이름도 견준다', () => {
    const [view] = shortlistOf([{ ...KEONU, choice: ['金', '', ''] }], NO_PEOPLE, 'haerye');
    expect(view).toMatchObject({ title: '김건우', meaning: null });
  });
});
