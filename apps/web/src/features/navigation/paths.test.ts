import { describe, expect, it } from 'vitest';

import {
  documentTitleOf,
  GUNGHAP_PATH,
  DAYPICK_PATH,
  HOUSE_PATH,
  ZIWEI_PATH,
  HOME_PATH,
  ICHING_PATH,
  NAMING_PATH,
  RESULT_PATH,
} from './paths';

describe('화면 이름', () => {
  it('문서 제목은 layout·결과 페이지 metadata와 같은 꼴이다', () => {
    expect(documentTitleOf(RESULT_PATH)).toBe('사주 원국 — 코도사');
    expect(documentTitleOf(GUNGHAP_PATH)).toBe('궁합 — 코도사');
    expect(documentTitleOf(NAMING_PATH)).toBe('작명·이름 풀이 — 코도사');
    expect(documentTitleOf(ICHING_PATH)).toBe('주역 점 — 코도사');
    expect(documentTitleOf(DAYPICK_PATH)).toBe('날 고르기 — 코도사');
    expect(documentTitleOf(ZIWEI_PATH)).toBe('자미두수 — 코도사');
    expect(documentTitleOf(HOUSE_PATH)).toBe('집 살펴보기 — 코도사');
    expect(documentTitleOf(HOME_PATH)).toBe('코도사 — 쉬운 말로 풀어 주는 사주');
  });
});
