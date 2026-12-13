/**
 * 공공데이터포털 한국천문연구원 API 연결 확인 (pnpm kasi:ping).
 * .env.local의 DATA_GO_KR_SERVICE_KEY로 음양력·24절기 API를 한 번씩 호출하고 결과 코드만 출력한다.
 * 인증키는 출력하지 않으며, 응답 본문에 키가 섞여 있으면 가린다. (docs/kasi-openapi.md)
 */
const API_BASE = 'https://apis.data.go.kr/B090041/openapi/service';
const KEY_ENV_NAME = 'DATA_GO_KR_SERVICE_KEY';
const SUCCESS_CODE = '00';
const BODY_PREVIEW_LENGTH = 200;
const KEY_MASK = '[KEY]';

interface PingTarget {
  label: string;
  path: string;
  params: Record<string, string>;
  fields: string[];
}

const TARGETS: PingTarget[] = [
  {
    label: '음양력 정보 getLunCalInfo (2015-01-01)',
    path: 'LrsrCldInfoService/getLunCalInfo',
    params: { solYear: '2015', solMonth: '01', solDay: '01' },
    fields: ['lunIljin', 'lunSecha', 'lunWolgeon'],
  },
  {
    label: '특일 정보 get24DivisionsInfo (2019-03)',
    path: 'SpcdeInfoService/get24DivisionsInfo',
    params: { solYear: '2019', solMonth: '03' },
    fields: ['dateName', 'kst', 'sunLongitude'],
  },
];

/** 한 줄 출력 */
function writeLine(text = ''): void {
  process.stdout.write(`${text}\n`);
}

/** 키를 이중 인코딩하지 않도록 요청 URL을 만든다 (포털의 '인코딩된 키'는 % 포함) */
function buildUrl(key: string, target: PingTarget): string {
  const query = new URLSearchParams(target.params).toString();
  const serviceKey = key.includes('%') ? key : encodeURIComponent(key);
  return `${API_BASE}/${target.path}?${query}&ServiceKey=${serviceKey}`;
}

/** XML 응답에서 태그 값 하나를 꺼낸다 */
function pickTag(body: string, tag: string): string {
  return new RegExp(`<${tag}>([^<]*)</${tag}>`).exec(body)?.[1]?.trim() ?? '-';
}

/** API 하나를 호출하고 결과를 출력한다. 성공 여부를 돌려준다 */
async function ping(key: string, target: PingTarget): Promise<boolean> {
  const response = await fetch(buildUrl(key, target));
  const body = (await response.text()).split(key).join(KEY_MASK);
  const resultCode = pickTag(body, 'resultCode');
  writeLine(`[${target.label}] HTTP ${String(response.status)}`);
  writeLine(`  resultCode=${resultCode} resultMsg=${pickTag(body, 'resultMsg')}`);
  writeLine(
    `  totalCount=${pickTag(body, 'totalCount')} returnAuthMsg=${pickTag(body, 'returnAuthMsg')}`,
  );
  for (const field of target.fields) writeLine(`  ${field}=${pickTag(body, field)}`);
  if (resultCode === '-') writeLine(`  응답 앞부분: ${body.slice(0, BODY_PREVIEW_LENGTH)}`);
  return resultCode === SUCCESS_CODE;
}

/** 명령 진입점 */
async function main(): Promise<void> {
  const key = process.env[KEY_ENV_NAME];
  if (key === undefined || key === '') {
    writeLine(
      `${KEY_ENV_NAME}를 찾지 못했습니다. .env.local에 '${KEY_ENV_NAME}=키' 한 줄이 있는지,`,
    );
    writeLine('파일이 UTF-8(BOM 없음)로 저장되었는지 확인하세요.');
    process.exitCode = 1;
    return;
  }
  writeLine(`${KEY_ENV_NAME}: 있음 (인코딩된 키: ${key.includes('%') ? '예' : '아니오'})`);
  let allPassed = true;
  for (const target of TARGETS) {
    allPassed = (await ping(key, target)) && allPassed;
  }
  process.exitCode = allPassed ? 0 : 1;
}

await main();
