/**
 * 이름 입력 검사 (T11.4, FR-NM-01): 한글만 받는다. 이름을 아직 짓지 않았으면 비워 둘 수 있다.
 */
import { z } from 'zod';

/** 성은 두 글자까지 (남궁·제갈), 이름은 네 글자까지 */
const SURNAME_PATTERN = /^[가-힣]{1,2}$/;
const GIVEN_NAME_PATTERN = /^[가-힣]{0,4}$/;

/** 앞뒤 빈칸을 지우고, 풀어 쓴 한글(NFD)을 한 글자로 모은다 */
const hangulText = z.string().transform((text) => text.trim().normalize('NFC'));

/** 성을 뺀 이름. 비워 둘 수 있다 */
const givenNameField = (error: string) =>
  hangulText.pipe(z.string().regex(GIVEN_NAME_PATTERN, { error }));

/** 부모 이름의 오류 */
const PARENT_NAME_ERROR = '성을 빼고 한글 네 글자까지 넣어 주세요. 비워 두어도 돼요.';

/** 이름 입력 폼. 부모의 이름은 넣지 않아도 된다 (FR-NM-14) */
export const nameFormSchema = z.object({
  surname: hangulText.pipe(
    z.string().regex(SURNAME_PATTERN, { error: '성을 한글 한두 글자로 넣어 주세요.' }),
  ),
  givenName: givenNameField(
    '이름은 빈칸 없이 한글 네 글자까지 넣어 주세요. 아직 없으면 비워 두세요.',
  ),
  fatherName: givenNameField(PARENT_NAME_ERROR),
  motherName: givenNameField(PARENT_NAME_ERROR),
});

export type NameFormValues = z.input<typeof nameFormSchema>;
/** 폼을 통과한 입력 */
export type NameInput = z.output<typeof nameFormSchema>;
/** 풀이할 이름 */
export type NameEntry = Pick<NameInput, 'surname' | 'givenName'>;
