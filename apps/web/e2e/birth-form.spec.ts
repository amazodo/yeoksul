import { expect, test, type Page } from '@playwright/test';

/** 작은 휴대폰 화면 (NFR-WEB-01). 주소창·자판을 뺀 높이를 넉넉히 잡은 값 */
const MOBILE = { width: 360, height: 640 } as const;

test.use({ viewport: MOBILE });

/** 출생지를 검색해 목록에서 누른다 */
async function choosePlace(page: Page, query: string, label: string) {
  await page.getByRole('combobox', { name: '출생지' }).fill(query);
  await page.getByRole('option', { name: label }).click();
}

/** 사주 보기 단추의 아래끝(px)을 재고 기록한다 */
async function submitBottom(page: Page, label: string): Promise<number> {
  const box = await page.getByRole('button', { name: '사주 보기' }).boundingBox();
  const bottom = box === null ? Infinity : Math.round(box.y + box.height);
  test.info().annotations.push({ type: label, description: `${String(bottom)}px` });
  return bottom;
}

/** 양력 날짜·시각·성별·출생지를 채운다 */
async function fillValid(page: Page) {
  await page.getByLabel('태어난 해').fill('1990');
  await page.getByLabel('태어난 달').fill('5');
  await page.getByLabel('태어난 날').fill('15');
  await page.getByLabel('태어난 시 (0~23시)').fill('14');
  await page.getByLabel('태어난 분').fill('30');
  await page.getByRole('radiogroup', { name: '성별' }).getByText('여').click();
  await choosePlace(page, '종로', '서울특별시 종로구');
}

test('360×640 한 화면: 스크롤 없이 모든 칸과 사주 보기 단추가 보인다 (FR-IN-07)', async ({
  page,
}) => {
  await page.goto('/');
  expect(await submitBottom(page, '단추 아래끝')).toBeLessThanOrEqual(MOBILE.height);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await page.screenshot({ path: 'test-results/birth-form-360.png' });
});

test('빈 폼을 내면 칸마다 무엇을 넣어야 하는지 알리고 첫 칸에 포커스', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText('태어난 해를 입력하세요.')).toBeVisible();
  await expect(page.getByText("태어난 시를 입력하세요. 모르면 '모름'을 고르세요.")).toBeVisible();
  await expect(page.getByText('성별을 고르세요. 대운 방향을 정하는 데 씁니다.')).toBeVisible();
  await expect(page.getByText('출생지를 검색해서 목록에서 고르세요.')).toBeVisible();
  await expect(page.getByLabel('태어난 해')).toBeFocused();
  await expect(page.getByLabel('태어난 해')).toHaveAttribute('aria-invalid', 'true');
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  // 오류 문장이 네 줄 떠도 단추가 한 화면 안에 남는다
  expect(await submitBottom(page, '오류 때 단추 아래끝')).toBeLessThanOrEqual(MOBILE.height);
  await page.screenshot({ path: 'test-results/birth-form-360-errors.png', fullPage: true });
});

test('없는 날짜는 이유를 설명하고, 고치면 메시지가 사라진다 (FR-IN-06)', async ({ page }) => {
  await page.goto('/');
  await fillValid(page);
  await page.getByLabel('태어난 달').fill('2');
  await page.getByLabel('태어난 날').fill('30');
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText('양력 1990년 2월은 28일까지 있습니다.')).toBeVisible();

  await page.getByRole('radiogroup', { name: '달력' }).getByText('음력').click();
  await page.getByLabel('태어난 해').fill('2000');
  await page.getByLabel('태어난 날').fill('1');
  await page.getByLabel('윤달').check();
  await expect(
    page.getByText('음력 2000년에는 윤달이 없습니다. 윤달 표시를 끄세요.'),
  ).toBeVisible();
  await page.getByLabel('윤달').uncheck();
  await expect(page.getByText(/윤달이 없습니다/)).toHaveCount(0);

  await page.getByLabel('태어난 해').fill('1908');
  await page.getByLabel('태어난 달').fill('1');
  await expect(page.getByText(/1908년 4월 1일부터 2050년 12월 31일까지/)).toBeVisible();
});

test('출생지는 자판으로도 고른다: 화살표와 Enter (FR-IN-04)', async ({ page }) => {
  await page.goto('/');
  const place = page.getByRole('combobox', { name: '출생지' });
  await place.fill('수원');
  await expect(page.getByRole('listbox', { name: '출생지 검색 결과' })).toBeVisible();
  await place.press('ArrowDown');
  await place.press('Enter');
  await expect(place).toHaveValue(/^경기도 수원시/);
  await expect(page.getByText(/^동경 127\.\d\d° \(진태양시 보정\)$/)).toBeVisible();
  // 가리키지 않고 Enter면 맨 위 결과
  await place.fill('제주시');
  await place.press('Enter');
  await expect(place).toHaveValue('제주특별자치도 제주시');
  await place.fill('없는동네');
  await expect(
    page.getByText('검색 결과가 없습니다. 시·군·구 이름으로 찾아 보세요.'),
  ).toBeVisible();
});

test('내면 결과 화면에 여덟 글자, 고치기로 돌아오면 입력이 남아 있다', async ({ page }) => {
  await page.goto('/');
  await fillValid(page);
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page).toHaveURL(/\/saju$/);
  await expect(
    page.getByText('양력 1990년 5월 15일 14시 30분 · 여 · 서울특별시 종로구'),
  ).toBeVisible();
  // 1990년 庚午년, 입하(5월 6일) 뒤라 辛巳월
  await expect(page.getByRole('definition').nth(3)).toHaveText('庚午');
  await expect(page.getByRole('definition').nth(2)).toHaveText('辛巳');
  await page.screenshot({ path: 'test-results/saju-summary-360.png' });

  await page.getByRole('link', { name: '입력 고치기' }).click();
  await expect(page.getByLabel('태어난 해')).toHaveValue('1990');
  await expect(page.getByRole('combobox', { name: '출생지' })).toHaveValue('서울특별시 종로구');
});

test("시각 '모름'이면 시주 없이 계산하고, 새로 고침하면 입력이 남지 않는다 (NFR-PRIV-02)", async ({
  page,
}) => {
  await page.goto('/');
  await fillValid(page);
  await page.getByLabel('모름').check();
  await expect(page.getByText('시주 없이 연·월·일 세 기둥으로 봅니다.')).toBeVisible();
  await page.getByRole('button', { name: '사주 보기' }).click();
  await expect(page.getByText(/시각 모름/)).toBeVisible();
  await expect(page.getByRole('definition').nth(0)).toHaveText('?');

  await page.reload();
  await expect(page.getByRole('heading', { name: '입력한 사주 정보가 없습니다' })).toBeVisible();
  const stored = await page.evaluate(() =>
    [localStorage, sessionStorage]
      .flatMap((storage) => Object.keys(storage).map((key) => storage.getItem(key)))
      .join('\n'),
  );
  expect(stored).not.toContain('1990');
});
