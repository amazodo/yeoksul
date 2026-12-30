# 05. 개발용 데이터·원문 DB·오픈소스

> 사주 계산 엔진과 지식 베이스를 만들 때 쓸 **공공 데이터, 고전 원문 DB, 참고 오픈소스**입니다.
> 계산 결과의 정답(골든 테스트 기준값)은 공공 데이터(한국천문연구원)를 우선합니다.

[← 자료 목록으로](README.md)

---

## 1. 역법·절기 (한국천문연구원)

| ID | 자료 | 제공 내용 | 활용 | 링크 | 비고 |
| --- | --- | --- | --- | --- | --- |
| DV-D01 | 한국천문연구원_음양력 정보 (OpenAPI) | 음력↔양력 변환, 윤달, **간지(세차·월·일진)**, 율리우스적일 | 음양력 변환과 일주 간지 검증 | [공공데이터포털](https://www.data.go.kr/data/15012679/openapi.do) | JSON·XML, 자동승인, 이용허락범위 제한 없음 |
| DV-D02 | 한국천문연구원_특일 정보 (OpenAPI) | 국경일·공휴일·기념일·**24절기**·잡절. 24절기는 **1920~2028년**만 제공, 분 단위 `kst`(UTC+9 기준으로 보임) (2026-12-21 수집 확인) | 절기 날짜 검증 | [공공데이터포털](https://www.data.go.kr/data/15012690/openapi.do) | REST/XML, 무료, 개발계정 트래픽 10,000 |
| DV-D03 | 한국천문연구원_출몰시각 정보 (OpenAPI) | 지역별 해·달 출몰 시각 | 진태양시 보정 검증 참고 | [공공데이터포털](https://www.data.go.kr/data/15012688/openapi.do) | 제공 항목은 명세 확인 |
| DV-D04 | KASI 천문우주정보 — 달력자료 | 연도별 월력, 절기 시각 | **절입 시각(분 단위) 대조** | [astro.kasi.re.kr](https://astro.kasi.re.kr/life/post/calendarData) | 공식 발표 자료는 아님(공식은 월력요항) |
| DV-D05 | KASI 천문우주정보 — OpenAPI 안내 | KASI 제공 API 목록과 이용 조건 | API 선택 | [astro.kasi.re.kr](https://astro.kasi.re.kr/information/pageView/31) | |

> 특일 정보 API의 24절기는 **날짜** 위주입니다. 사주에 필요한 **절입 시각(시·분)**은 DV-D04로 대조하거나, 천문 계산(태양 황경)으로 직접 구해야 합니다.

---

## 2. 표준시·서머타임 이력

| ID | 자료 | 내용 | 링크 |
| --- | --- | --- | --- |
| DV-D06 | Time in South Korea (Wikipedia) | 한국 표준시 변경 이력(UTC+8:30 / UTC+9)과 서머타임 기간 | [Wikipedia](https://en.wikipedia.org/wiki/Time_in_South_Korea) |
| DV-D07 | timeanddate — South Korea 시간 변경 | 연도별 서머타임 시작·종료 일시 (예: 1987년 5/10~10/11, 1988년 5/8~10/9) | [timeanddate](https://www.timeanddate.com/time/change/south-korea?year=1988) |
| DV-D08 | 국가기록원 — 서머타임 | 1987~1988년 올림픽 대비 재시행, 1989년 폐지령안 기록 | [국가기록원](https://theme.archives.go.kr/next/koreaOfRecord/summerTime.do) |
| DV-D09 | 표준시·서머타임 관련 학술발표 | 표준시가 태양시보다 약 30분 빠른 기간에는 1987·1988년 외 서머타임 미시행 | [KoreaScience PDF](https://koreascience.or.kr/article/CFKO200223421081329.pdf) |
| DV-D51 | IANA tz database — `zone1970.tab`과 전 세계 시간대 (tzdata 2026b) | 1970년 이후 시각이 같은 지역마다 시간대 하나(312개)와 대표 도시 좌표(ISO 6709)·나라 코드. 전이 일시는 Node 내장 ICU의 같은 판에서 계산한다. 1970년 이전 기록은 합쳐진 시간대의 대표 도시 기록이다 (예: 하얼빈 → 상하이). 퍼블릭 도메인 | [zone1970.tab](https://data.iana.org/time-zones/tzdb-2026b/zone1970.tab) · [IANA](https://www.iana.org/time-zones) |

> 서머타임 시작일은 자료마다 하루 정도 차이가 있습니다(예: 1948년 5/31 vs 6/1). 엔진에는 **출처 ID와 함께** 구간 테이블로 넣고, 경계일 출생자에게는 안내 문구를 보여주는 방식을 검토합니다. 상세 논문은 CM-P08 참고.
> 시간대 데이터는 IANA tz database의 `Asia/Seoul`도 함께 대조합니다.

---

## 3. 한자·인명용 한자 (성명학용)

| ID | 자료 | 내용 | 링크 | 비고 |
| --- | --- | --- | --- | --- |
| DV-D10 | 대법원 전자가족관계등록시스템 — 인명용 한자 조회 | 이름에 쓸 수 있는 한자 공식 목록 | [efamily.scourt.go.kr](https://efamily.scourt.go.kr/) | 최종 기준 |
| DV-D11 | 법률신문 — 인명용 한자 확대 기사 | 인명용 한자 8,319자 → 9,389자 확대 | [법률신문](https://www.lawtimes.co.kr/news/198522) | 시행 시점은 원문 확인 |
| DV-D12 | Unicode UAX #38 (Unihan Database) | 한자별 총획수(`kTotalStrokes`), 부수·획수 정보 | [unicode.org](https://unicode.org/reports/tr38/) | `kRSKangXi` 제거 제안 있음([L2/22-195](https://www.unicode.org/L2/L2022/22195-remove-krskangxi.pdf)). 2026-12-28에 Unihan.zip(8.3MB, Unicode License)을 받아 부수·획수와 KS X 1001 여부만 `data/reference/name-hanja/`에 씀 |

> Unihan의 획수는 **필획 기준**이라 성명학의 **원획법**(氵→水 4획 등)과 다릅니다. 부수 원획 환산 테이블을 따로 만들어야 하며, NM-P02(강희자전 원획법)와 NM-C02(틀리기 쉬운 획수)를 근거로 검증합니다.

---

## 4. 고전 원문 DB

| ID | 자료 | 내용 | 링크 | 비고 |
| --- | --- | --- | --- | --- |
| DV-D13 | 中國哲學書電子化計劃 (ctext.org) — 『周易』 | 64괘 경문, 십익(계사전·상전·설괘전 등), Legge 영역 병기. **CTP API·OAI-PMH 제공** | [周易](https://ctext.org/book-of-changes/zh) · [도구·API](https://ctext.org/tools/zh) | 이용 조건은 사이트 확인 |
| DV-D14 | 維基文庫 — 『淵海子平大全』 | 연해자평 원문. 「論傷官」·「論食神」·「論正財」·「論七殺」·「論印綬」·「論倒食」·「論陽刃」·「論日刃」·「論小兒」에 네 기둥과 십신·녹·인·합충을 함께 적은 예제 명조 23개 (T2.1 테스트셋에 22개, 둔법과 맞지 않는 「論征太歲」 1개 제외) | [zh.wikisource](https://zh.wikisource.org/zh-hant/%E6%B7%B5%E6%B5%B7%E5%AD%90%E5%B9%B3%E5%A4%A7%E5%85%A8) | 미완성(일부만 입력). 「淵海子平」 문서로 넘어감. 지지 형·파·해 편은 입력되어 있지 않음 (2026-12-20 확인) |
| DV-D29 | 維基文庫 — 『三命通會』 (四庫全書本) | 萬民英 원문. 卷一: 「論五行」 土 항목 끝의 徐大升 인용 — 오행 생극 다섯 묶음(생하는 쪽이 많음 土多金埋 / 생받는 쪽이 많음 水多金沈 / 극받는 쪽이 굳음 木堅金缺 / 약한 오행이 극을 만남 金衰遇火 / 강한 오행은 자기가 생하는 오행으로 누그러짐 强金得水). 卷二: 「論十干合」·「論十干化氣」(甲己化土 등)·「論支元六合」·「論支元三合」(세 글자 가운데 하나가 빠지면 化不成局)·「論將星華葢」(화개 = 삼합의 고)·「論咸池」·「論六害」·「論三刑」·「論衝擊」. 卷三: 「論天乙貴人」·「論驛馬」·「論羊刃」(祿前一辰, 자평은 음간 무인)과 그 뒤 空亡("有支而無干曰亡", 珞琭子의 양·음 구분, 진공망·사대공망·절로공망, 충·합과 공망)·「破煞」(卯午·丑辰·子酉·未戌, 寅申巳亥 제외)·「論元辰」. 卷六: 「魁罡」(庚辰·壬辰·戊戌·庚戌). 卷四~卷六: 「論甲乙」·「時上正官」·「論印綬」·「論陽刃」·「日禄歸時」·「建禄不富」 등 격국 항목의 예제 명조(네 기둥 + 원문이 그 명조에 대해 말한 십신·녹·인·합충) — T2.1 테스트셋에 64개 | [卷一](https://zh.wikisource.org/wiki/%E4%B8%89%E5%91%BD%E9%80%9A%E6%9C%83_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B701) · [卷二](https://zh.wikisource.org/wiki/%E4%B8%89%E5%91%BD%E9%80%9A%E6%9C%83_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B702) · [卷三](https://zh.wikisource.org/wiki/%E4%B8%89%E5%91%BD%E9%80%9A%E6%9C%83_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B703) · [卷四](https://zh.wikisource.org/wiki/%E4%B8%89%E5%91%BD%E9%80%9A%E6%9C%83_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B704) · [卷五](https://zh.wikisource.org/wiki/%E4%B8%89%E5%91%BD%E9%80%9A%E6%9C%83_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B705) · [卷六](https://zh.wikisource.org/wiki/%E4%B8%89%E5%91%BD%E9%80%9A%E6%9C%83_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B706) | 2026-12-20 확인. 원문은 己 대신 巳 등 이체·오자와 판독되지 않은 글자가 있음. ⚠️ 상충: 卷二는 두 글자만으로는 국이 되지 않는다 하고 卷五·卷六은 두 글자 모임을 국이라 부른다 (2026-12-28, 위키문헌의 다른 입력본에도 같은 문장). 번역본은 SJ-B16 |
| DV-D31 | 算准网 — 『命理約言』 (淸 陳素庵) 卷一 | 「看月令法」 一·二: 월지는 본기 천간을 먼저 보고 지장간은 그다음에 본다(本支為主). 옛 책의 분일용사(지장간 날짜 배속)는 합이 약 372일이 되어 역법과 맞지 않는다고 비판한다. 본기·여기·중기의 비율은 주지 않는다. 십신별 보는 법(T2.8): 「看正官法」 관성이 너무 많으면 식상으로 제어, 관이 천간·지지 한쪽에만 있으면 재가 생한다 / 「看正偏印法」 인성이 가벼우면 관살운이 생하고 너무 많으면 재운이 제어 / 「看偏正財法」 재가 너무 왕하면 비겁, 너무 쇠하면 식상 / 「看傷官法」 상관을 쓰는 원칙: 일간이 강하면 재, 약하면 인을 기뻐함, 상관을 다스리는 데는 인운 / 「看比劫祿刃法」 비겁은 신약에 살이 왕하거나 재가 많을 때 쓴다. 卷四 「雜論」 궁합(T10.1): 여재 합혼서·신살·구궁·납음 궁합을 물리고, 비겁이 무거운 남명과 식상이 무거운 여명의 짝은 이치에 가깝다고 함 | [看生年法/看月令法](https://www.suanzhun.net/book/919.html) · [看正官法/看偏官法](https://www.suanzhun.net/book/922.html) · [看正偏印法/看偏正財法](https://www.suanzhun.net/book/924.html) · [看食神法/看傷官法](https://www.suanzhun.net/book/925.html) · [看比劫祿刃法](https://www.suanzhun.net/book/926.html) · [卷四 雜論](https://www.suanzhun.net/book/963.html) | 2026-12-23 확인. 판본 표기가 없는 전자 텍스트(신뢰도 중간). 위키문헌·ctext에는 없음. T2.4 오행 분포 기본값 근거 |
| DV-D32 | 維基文庫 — 『窮通寶鑑』 | 余春台 편. 십간별 12개월 조후 용신 규칙(예: 正月 丙火는 壬水를 으뜸으로 쓰고 庚金이 돕는다, 十二月 庚金은 丙火로 언 것을 먼저 풀고 丁火로 단련한다)과 丙 일간부터의 예제 명조 약 183개(甲·乙 일간 명조 없음). 명조마다 강약·용신 판단을 따로 적지 않는다 — T3.2 테스트셋에는 넣지 않고 T3.5 조후 용신표 근거로 둔다 | [위키문헌](https://zh.wikisource.org/zh-hant/%E7%A9%B7%E9%80%9A%E5%AE%9D%E9%89%B4) | 2026-12-23 확인. T3.5는 oldid=2294674(2023-06-14 편집본)를 썼다. 일부 명조에 간지 오자(戍, 지지 자리의 甲 등). 번역본은 SJ-B12 |
| DV-D33 | 殆知阁 — 『滴天髓阐微』 (淸 任铁樵 증주) | 通神论(天道~坎离)·六亲论(夫妻~岁运) 각 항목의 예제 명조 약 506개(연·월·일·시 순 네 기둥)와 명조마다 任氏가 말한 강약(旺·衰·中和·旺极·衰极)·용신(以X为用)·희신·기신·특수격(从·化·炎上·曲直) — 용신 테스트셋에 250개 | [殆知阁](https://daizhige.org/%E6%98%93%E8%97%8F/%E6%9C%AF%E6%95%B0/%E6%BB%B4%E5%A4%A9%E9%AB%93%E9%98%90%E5%BE%AE.html) | 2026-12-23 확인. 간체 입력본, 판본 표기 없음(신뢰도 중간). ctext.org는 자동 접근 거부로 쓰지 않음. 다른 입력본은 DV-D62. 번역본은 SJ-B03~B05, 명조 분석 논문은 SJ-P11 |
| DV-D34 | 算准网 — 『子平真诠』 (淸 沈孝瞻) 원문 | 서락오 평주·백화 번역과 따로 실린 沈孝瞻 원문(간체). 「论用神」(8): 용신은 월령에서 찾고 재·관·인·식은 순용, 살·상·겁·인(刃)은 역용, 월령에 용신이 없으면 건록·월겁격 / 「论用神成败救应」(9): 격마다 성격·패격·구응 조건 / 「论用神变化」(10): 子午卯酉 밖의 지지는 지장간이 여럿이라 본기가 투간하지 않으면 다른 투간 천간이 주인이 된다(寅: 甲 知府·丙 同知·戊 通判), 삼합이 온전하면 격이 바뀐다 / 「论用神配气候得失」(14): 월령 용신을 위주로 하되 기후와 함께 맞춰 보고(论命惟以月令用神为主，然亦须配气候而互参之), 금수 상관은 조후가 급해 정관을 쓴다(调候为急，权而用之) / 「论杂气如何取用」(16): 辰戌丑未는 투간·회지한 것을 쓰고 여럿이면 함께 쓴다 / 「论阳刃」(43): 양인은 양간에만 있다 / 「论建禄月劫」(45): 건록과 월겁은 같은 격 | [论用神](https://www.suanzhun.net/book/277.html) · [论用神成败救应](https://www.suanzhun.net/book/278.html) · [论用神变化](https://www.suanzhun.net/book/279.html) · [论用神配气候得失](https://www.suanzhun.net/book/283.html) · [论杂气如何取用](https://www.suanzhun.net/book/285.html) · [论阳刃](https://www.suanzhun.net/book/306.html) · [论建禄月劫](https://www.suanzhun.net/book/308.html) | 2026-12-24 확인. 판본 표기가 없는 전자 텍스트(신뢰도 중간), 일부 오자(「百戊官忌见」, 「旭刃」). 위키문헌에는 없음. 번역본은 SJ-B08~B10. T3.6 격국 취격·성패 근거, T3.8 억부·조후 비교 카드 근거 |
| DV-D52 | 算准网 — 『命理探原』 (袁樹珊, 1915) 卷五 「論男女合婚」 | 구궁·신살 궁합을 물리고, 필요한 오행을 상대가 가졌는지로 두 사주를 견줌(以男女命之五行，斟酌损益). 등급 넷: 필요한 오행 → 그것을 낳는 오행 → 같은 방향의 오행 → 취할 것 없음 | [卷五](https://www.suanzhun.net/book/986.html) | 2026-12-28 확인. 사이트 표기는 『命理探源』. 판본 표기가 없는 전자 텍스트(신뢰도 중간) |
| DV-D53 | 維基文庫 — 『欽定協紀辨方書』 (四庫全書本) 卷三十六 「辨譌」 | 「男女合婚大利月」: 옛 경전에 합혼설이 없었다고 하고(未嘗有合婚之説也), 구궁 유년변괘, 고신·과숙, 태원 상충, 납음 익재·퇴재를 차례로 반박 | [卷36](https://zh.wikisource.org/wiki/%E6%AC%BD%E5%AE%9A%E5%8D%94%E7%B4%80%E8%BE%A8%E6%96%B9%E6%9B%B8_%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29/%E5%8D%B736) | 2026-12-28 확인. 스캔본은 DV-D38 |

### 추가 수집 (2026-12-25, 사용자 제공 고전 목록 검토)

> 사용자 메모 `reference/역술 고전 자료 목록.md`(저장소에 올리지 않음)에 있던 저작권 만료 고전 원문 사이트를 2026-12-25에 다시 열어 확인했다.
> - 판본 연도·권 수는 archive.org 업로더가 메타데이터에 적은 값이다. 베트남어 음역 제목으로 올라온 한문 고판본 스캔이 많다.
> - archive.org 스캔본(Community Texts)에는 권리 표기가 없다. 그래서 링크와 서지만 적고 스캔·텍스트는 저장소에 옮기지 않는다.
> - 사주(v1)와 직접 관련된 것은 DV-D35~D38이다. 나머지는 v1 범위 밖(PRD 향후 확장 후보)이다.

| ID | 자료 | 내용 | 링크 | 비고 |
| --- | --- | --- | --- | --- |
| DV-D35 | 維基文庫 — 『滴天髓』 (滴天髓輯要) | 通天論~貞元論 42절 원문 (劉基 저로 표기). 任氏 증주가 없는 본문 | [zh.wikisource](https://zh.wikisource.org/wiki/%E6%BB%B4%E5%A4%A9%E9%AB%93) | DV-D33(『滴天髓阐微』)의 본문 대조용. 텍스트 |
| DV-D36 | archive.org — 『刻京台增補淵海子平大全』 6권 | 明 萬曆 28년(1600) 喬山堂 간본 스캔 (李欽 增補로 표기) | [archive.org](https://archive.org/details/20260506_20260506_1149) | OCR 텍스트가 거의 깨져 이미지로만 볼 수 있다. DV-D14(위키문헌, 미완성)에 없는 대목(起運 등)을 확인할 후보 |
| DV-D37 | archive.org — 『三命通會』 卷一~十二 스캔 | 권별 24건. 같은 권이 두 벌씩 있어 다른 스캔으로 보인다. 날짜 메타 없음 | [검색](https://archive.org/search?query=title%3A%28%E4%B8%89%E5%91%BD%E9%80%9A%E6%9C%83%29) | DV-D29(위키문헌 四庫全書本) 판본 대조용 |
| DV-D38 | archive.org — 『欽定協紀辨方書』 36권 | 淸 乾隆 6년(1741) 允祿 등이 엮은 황실 택일서 | [1741년 판본](https://archive.org/details/20260504_20260504_0517) · [권별 검색](https://archive.org/search?query=title%3A%28%E5%8D%94%E7%B4%80%E8%BE%A8%E6%96%B9%E6%9B%B8%29) | OCR 텍스트 있음(품질 미확인). 내용 미확인. 신살 정의 대조 후보. 위키문헌에는 사고전서본이 있다 (DV-D53) |
| DV-D39 | Project Gutenberg #25501 — 『易經』 | 원문 평문 텍스트(111kB), 미국 퍼블릭 도메인. 64괘의 괘사와 대상전을 2026-12-28에 한 구절씩 확인함 (T12.1). 384 효사와 用九·用六도 읽어 `data/reference/iching-text/`에 둠 (T12.5) | [gutenberg](https://www.gutenberg.org/ebooks/25501) | DV-D13(ctext) 대조용. 십익도 들어 있음. 통행본과 글자가 다른 곳이 있음(蒙괘 初噬告, 賁괘 小利有所往, 巽괘 利攸往) |
| DV-D40 | archive.org — 『周易本義』 (朱熹) | 검색 70건 (本義·拾遺·通釋 등 여러 계열) | [검색](https://archive.org/search?query=title%3A%28%E5%91%A8%E6%98%93%E6%9C%AC%E7%BE%A9%29) | 판본 미정리 |
| DV-D41 | archive.org — Legge, *The Yi King* (Sacred Books of the East 16, 1882) | 영역본 490쪽 (Motilal Banarsidass 재간 스캔) | [archive.org](https://archive.org/details/mlbd.sacredbooksofeas0000fmax.vol.16) | DV-D13에도 Legge 영역이 병기됨 |
| DV-D42 | 『增刪卜易』 (野鶴老人) — 육효 | 1698년 판본 6권 스캔(OCR 있음), 위키문헌 텍스트(卷之一부터, 排版不佳 표시) | [archive.org](https://archive.org/details/20260507_20260507_0127) · [zh.wikisource](https://zh.wikisource.org/wiki/%E5%A2%9E%E5%88%AA%E5%8D%9C%E6%98%93) | v1 범위 밖 |
| DV-D43 | archive.org — 『卜筮正宗全書』 — 육효 | 1787년 판본 6건 | [검색](https://archive.org/search?query=title%3A%28%E5%8D%9C%E7%AD%AE%E6%AD%A3%E5%AE%97%29) | v1 범위 밖 |
| DV-D44 | 維基文庫 — 『梅花易數』 (邵雍) | 서문·목록·부록. 본문은 하위 문서 | [zh.wikisource](https://zh.wikisource.org/wiki/%E6%A2%85%E8%8A%B1%E6%98%93%E6%95%B8) | v1 범위 밖 |
| DV-D45 | archive.org — 『六壬大全』 | 12건 (1886년 메타 포함) | [검색](https://archive.org/search?query=title%3A%28%E5%85%AD%E5%A3%AC%E5%A4%A7%E5%85%A8%29) | v1 범위 밖 |
| DV-D46 | archive.org — 『新鋟希夷陳先生紫微斗數全書』 7권 | 1600년 판본 스캔, OCR 있음 | [archive.org](https://archive.org/details/20260506_20260506_1217) | v1 범위 밖 |
| DV-D47 | archive.org — 『葬經箋註』 (淸 吳元音) — 풍수 | 116쪽, 北京大 도서관 소장본 스캔 | [archive.org](https://archive.org/details/02094303.cn) | v1 범위 밖 |
| DV-D48 | archive.org — 『撼龍經』·『疑龍經』 (唐 楊筠松) — 풍수 | 132쪽 스캔(葬法倒杖 포함), 1700년 葉九升 주석본 | [archive.org](https://archive.org/details/06054153.cn) · [1700년 판본](https://archive.org/details/20260509_20260509_0252) | v1 범위 밖 |
| DV-D49 | archive.org — 『水龍經』·『雪心賦』 등 4종 합본 — 풍수 | 1624년 판본 (地理四彈子·扒砂經 포함) | [archive.org](https://archive.org/details/20260509_20260509_0800) | v1 범위 밖 |
| DV-D50 | archive.org — 『神相全編』 — 관상 | 陳搏 표기 12권 판본(메타 1450년), 袁柳莊 판본(1889) | [archive.org](https://archive.org/details/20260503_20260503_1256) · [袁柳莊 판본](https://archive.org/details/20260503_20260503_1414) | OT-B09 번역서의 원문. v1 범위 밖 |

- 메모의 "적천수·자평진전·궁통보감은 원문 사이트에 없다"는 확인 결과와 다르다.
  - 위키문헌에 『滴天髓』(DV-D35)와 『窮通寶鑑』(DV-D32)이 있다.
  - 『子平真詮』은 위키문헌에 없어 算准网 판본(DV-D34)을 쓴다. 『滴天髓阐微』는 殆知阁 판본(DV-D33)이다.
- 메모에서 뺀 것은 이 목록에도 넣지 않았다: Z-Library·LibGen 같은 저작권 침해 사이트, archive.org에 올라온 현대 해설서. 서양 점술(Gutenberg 4종)은 서비스 범위 밖이라 넣지 않았다.

### 추가 수집 (2026-12-28, 공개 AI 스킬에서 찾은 원전)

> 5절의 저장소(DV-D54~58)가 가리킨 원전을 위키문헌에서 직접 열어 확인한 것입니다. 전문을 다 읽지는 않았습니다. 규칙의 근거로 쓸 때는 해당 대목을 원문에서 다시 확인합니다.

| ID | 자료 | 내용 | 링크 | 비고 |
| --- | --- | --- | --- | --- |
| DV-D59 | 維基文庫 — 『紫微斗數全書』 3권 — 자미두수 | 글자로 된 전문. 卷一 별마다의 문답(諸星問答論)과 격국, 卷二 「安身命例」와 12궁, 卷三 대한·유년 | [목차](https://zh.wikisource.org/wiki/%E7%B4%AB%E5%BE%AE%E6%96%97%E6%95%B8%E5%85%A8%E6%9B%B8) · [卷一](https://zh.wikisource.org/wiki/%E7%B4%AB%E5%BE%AE%E6%96%97%E6%95%B8%E5%85%A8%E6%9B%B8/%E5%8D%B7%E4%B8%80) · [卷二](https://zh.wikisource.org/wiki/%E7%B4%AB%E5%BE%AE%E6%96%97%E6%95%B8%E5%85%A8%E6%9B%B8/%E5%8D%B7%E4%BA%8C) · [卷三](https://zh.wikisource.org/wiki/%E7%B4%AB%E5%BE%AE%E6%96%97%E6%95%B8%E5%85%A8%E6%9B%B8/%E5%8D%B7%E4%B8%89) | 2026-12-28 확인. 번체와 간체가 섞인 입력본, 판본 표기 없음(신뢰도 중간). 1600년 판본 스캔(DV-D46)으로 대조한다. 자미두수(T14.1)의 근거로 씀. 2026-12-30에 卷二의 별마다의 廟旺과 入限吉凶訣, 卷三을 끝까지 읽음(T14.6). 丙丁의 天鉞 자리는 잘못 적힌 글자로 봄 |
| DV-D60 | 維基文庫 — 『遁甲演義』·『奇門遁甲統宗』·『煙波釣叟歌』 — 기문둔갑 | 『遁甲演義』(明 程道生)는 현대 해설이 붙은 입력본과 四庫全書本 두 가지. 『煙波釣叟歌』는 포국 순서를 읊은 노래 | [遁甲演義](https://zh.wikisource.org/wiki/%E9%81%81%E7%94%B2%E6%BC%94%E7%BE%A9) · [四庫全書本](https://zh.wikisource.org/wiki/%E9%81%81%E7%94%B2%E6%BC%94%E7%BE%A9_%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29) · [奇門遁甲統宗](https://zh.wikisource.org/wiki/%E5%A5%87%E9%96%80%E9%81%81%E7%94%B2%E7%B5%B1%E5%AE%97) · [煙波釣叟歌](https://zh.wikisource.org/wiki/%E7%85%99%E6%B3%A2%E9%87%A3%E5%8F%9F%E6%AD%8C) | 2026-12-28 확인. 『遁甲演義』는 앞머리 해설이 원문이 아니므로 四庫全書本을 우선한다. 권1·2와 『煙波釣叟歌』만으로는 판을 하나로 정하지 못했고, 2026-12-30에 『遁甲演義』 권3과 『奇門遁甲統宗』을 더 읽어 정함(T19.1) |
| DV-D61 | 維基文庫 — 『神峯通考』 (明 張楠) | 격국별 예제 명조. 서로 다른 네 기둥 307개, 우리 용신 테스트셋과 겹치는 것 0개 | [zh.wikisource](https://zh.wikisource.org/wiki/%E7%A5%9E%E5%B3%AF%E9%80%9A%E8%80%83) | 2026-12-28 확인. **용신 테스트셋을 늘릴 후보**. 간체 입력본에 입력자의 주가 섞여 있고, 명조마다 용신을 적었는지는 세지 않았다 |
| DV-D62 | 維基文庫 — 『滴天髓闡微』 (任鐵樵) | DV-D33과 같은 책의 다른 입력본. 원주와 任氏 주가 나뉘어 있다 | [zh.wikisource](https://zh.wikisource.org/wiki/%E6%BB%B4%E5%A4%A9%E9%AB%93%E9%97%A1%E5%BE%AE) | 2026-12-28 확인. **용신 테스트셋의 명조 250개가 이 판본에도 모두 있다** (네 기둥만 대조, 판단 문장은 대조하지 않음) |
| DV-D63 | 維基文庫 — 『宅經』·『葬書』·『地理辨正』 — 풍수 | 『宅經』은 집, 『葬書』는 묏자리, 『地理辨正』은 『靑囊序』 등에 蔣大鴻이 주를 단 책 | [宅經](https://zh.wikisource.org/wiki/%E5%AE%85%E7%B6%93) · [葬書 內篇](https://zh.wikisource.org/wiki/%E8%91%AC%E6%9B%B8/%E5%85%A7%E7%AF%87) · [地理辨正](https://zh.wikisource.org/wiki/%E5%9C%B0%E7%90%86%E8%BE%A8%E6%AD%A3) | 2026-12-28 확인. 『宅經』은 상·하권을 모두 읽음(방위 글자가 여러 곳 깨져 있음), 『葬書』는 내편만 열어 봄. 번역서는 OT-B10·B11(금낭경). 『宅經』의 오허오실을 집 살펴보기(T15.1)의 근거로 씀. 2026-12-30에 [四庫全書本](https://zh.wikisource.org/wiki/%E5%AE%85%E7%B6%93_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC))과 대조해 깨진 방위 글자를 바로잡고 24방위와 다달의 생기 방위를 읽음(T15.4) |
| DV-D64 | 위키문헌 — 『훈민정음』 해례본 (1446) | 「制字解」에 첫소리 다섯 갈래의 오행·계절·음이 적혀 있다. 조선어학회 영인본을 옮긴 글 | [ko.wikisource](https://ko.wikisource.org/wiki/%ED%9B%88%EB%AF%BC%EC%A0%95%EC%9D%8C) · [zh.wikisource](https://zh.wikisource.org/wiki/%E8%A8%93%E6%B0%91%E6%AD%A3%E9%9F%B3) | 2026-12-28 두 입력본 대조. 입술소리 대목은 ko "脣方而合", zh "脣方爲合"으로 한 글자가 다르고 오행은 같다. 반혀소리(ㄹ)의 오행은 적혀 있지 않다 |
| DV-D65 | 維基文庫 — 『御纂周易折中』(四庫全書本) 卷20에 실린 朱熹 『易學啓蒙』 「考變占」 — 주역 | 변하는 효가 몇 개인지에 따라 어느 글을 읽을지 정한 일곱 규칙 | [卷20](https://zh.wikisource.org/wiki/%E5%BE%A1%E7%BA%82%E5%91%A8%E6%98%93%E6%8A%98%E4%B8%AD_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B720) | 2026-12-28 확인. 두 효와 네 효가 변할 때의 규칙은 경전에 없어 미루어 정했다고 원문이 밝힌다(經傳無文今以例推之) |
| DV-D66 | 維基文庫 — 『欽定協紀辨方書』(四庫全書本) 卷3~11·32·34·36과 머리의 奏議 — 택일 | 건제십이신(卷4), 날의 신살(卷3~6), 길과 흉이 겹칠 때의 여섯 등급(卷10), 할 일마다 좋은 날과 꺼리는 날(卷11), 태백유방과 본명에 대한 편찬자의 말(奏議), 시의 신살(卷7·9), 60일의 시각 표(卷32), 시각을 쓰는 차례(卷34), 물리친 방법(卷36), 해의 방향(卷3), 해와 달의 아홉 별(卷8) | [목차](https://zh.wikisource.org/wiki/%E6%AC%BD%E5%AE%9A%E5%8D%94%E7%B4%80%E8%BE%A8%E6%96%B9%E6%9B%B8_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)) | 2026-12-28 확인, 2026-12-30에 卷7~10·32·34·36을 더 읽음(T13.6). 卷32는 칸이 밀린 자리가 있어 규칙으로 셈한 값과 글자로 견줌. 卷36은 DV-D53, 다른 판본은 DV-D38. 天願·天喜·五富·王日은 책 안에서 값이 둘이거나 고친 말이 있어 쓰지 않는다. 宜와 忌가 겹칠 때의 순서는 卷10에 있다 |
| DV-D67 | 한국민족문화대백과사전 — 「손」 (권오호, 1995) — 택일 | 손이 날마다 머무는 방향, 손 없는 날, 태백살과 같다는 설명 | [encykorea](https://encykorea.aks.ac.kr/Article/E0030463) | 2026-12-28 확인. 방향은 네 방위로 적어 DV-D66의 여덟 방위와 다르다. 9와 0으로 끝나는 날에 방향이 없는 것은 같다 |
| DV-D68 | rutopio/Korean-Name-Hanja-Charset — 작명 | 대법원 조회 결과로 모은 인명용 한자의 음과 글자 (2024-06 확대 뒤) | [GitHub](https://github.com/rutopio/Korean-Name-Hanja-Charset) | 2026-12-28 받음. MIT. data-gov.csv에서 9,054자 9,904짝을 뽑아 `data/reference/name-hanja/`에 둠. 유니코드 사설 영역을 쓴 약 335자는 빠짐. 뜻풀이(data-naver.csv)는 쓰지 않는다 |
| DV-D69 | 日本語版ウィキペディア — 「姓名判断」 — 작명 | 81수의 길흉 목록(일반적인 예), 오격, 메이지 끝~쇼와 초에 체계가 잡혔다는 설명 | [ja.wikipedia](https://ja.wikipedia.org/wiki/姓名判断) | 2026-12-28 확인. 근거가 밝혀지지 않은 점이라고 본문에 적혀 있다. 길흉만 견주고 문장은 옮기지 않는다 |
| DV-D70 | 大紀元 — 「姓名学理论知识」 (2008) — 작명 | 81수의 길흉 (길·반길·흉) | [epochtimes](https://www.epochtimes.com/gb/8/10/22/n2305146.htm) | 2026-12-28 확인. 길흉만 견주고 문장은 옮기지 않는다 |
| DV-D71 | 다음 카페 — 「작명요결」 — 작명 | 81수의 길흉, 네 격(이름의 합 · 성과 첫 글자 · 성과 끝 글자 · 모두)의 셈법, 원획 | [cafe.daum](https://m.cafe.daum.net/sinbisaju/ZuRA/81) | 2026-12-28 확인. 쓴 사람을 알 수 없는 글이라 셈법과 길흉만 견준다 |
| DV-D72 | 維基文庫 — 『備急千金要方』 卷2 — 출산 | 해산하는 달의 꺼림(反支月)과 해산할 때의 마음가짐. 날을 고르는 규칙은 없음 | [wikisource](https://zh.wikisource.org/wiki/備急千金要方/第二) | 2026-12-28 확인. 출산일을 고르는 근거가 옛 책에 없다는 것을 확인하는 데만 쓴다 |
| DV-D73 | 한국민족문화대백과사전 — 「양택」 — 풍수 | 대문·안방·부엌의 3요, 동사택·서사택, 명궁, 문·방·부엌·잠자리의 금기 | [encykorea](https://encykorea.aks.ac.kr/Article/E0035817) | 2026-12-28 확인 |
| DV-D74 | 大紀元 — 「八星與八方的風水」, 「宅命相配家计兴」 (2009) — 풍수 | 여덟 괘마다의 팔택 방위 표, 동사명·서사명, 부엌 자리의 다른 설 | [八星](https://www.epochtimes.com/b5/9/6/18/n2562171.htm) · [宅命](https://www.epochtimes.com/gb/9/6/16/n2559780.htm) | 2026-12-28 확인. 방위 표만 견준다. 괘의 줄로 셈한 값과 64칸이 모두 같다 |
| DV-D75 | 「경복궁의 전각 배치에 대한 풍수적 해석 - 팔택론의 관점에서」, 건축역사연구 28-3 (2019) — 풍수 | 팔택론과 『양택삼요』의 문·주·조, 사길택과 사흉택, 구성 | [KoreaScience](https://koreascience.kr/article/JAKO201919341607860.pdf) | 2026-12-28 확인 |
| DV-D76 | 경남신문 — 「생활 속의 풍수지리」 (주재민) — 풍수 | 서향과 동향의 볕, 배산임수, 도로살, 각살 | [서향](https://knnews.co.kr/news/articleView.php?idxno=1346986) · [배산임수](https://knnews.co.kr/news/articleView.php?idxno=1276414) | 2026-12-28 확인. 요즘 풍수사의 말이다 |
| DV-D77 | 레이디경향 — 거울 풍수(풍수인테리어 25), 부엌 풍수 — 풍수 | 현관 거울의 자리, 부엌의 물과 불, 정돈 | [거울](https://lady.khan.co.kr/living/article/3895) · [부엌](https://lady.khan.co.kr/living/article/202602170600011) | 2026-12-28 확인. 재물과 애정의 단정은 옮기지 않는다 |
| DV-D78 | 트윅24 — 풍수에서 피하라는 집 구조 3가지 (2026) — 풍수 | 현관과 거실 창의 일직선, 집 가운데 화장실, 방문 정면의 침대 | [twig24](https://www.twig24.com/news/2026/10/20/20261020500140) | 2026-12-28 확인. 과학적 근거는 없다고 기사에 적혀 있다 |
| DV-D79 | vyomakesa — 집의 방향과 장단점 — 풍수 | 거실 창을 집의 방향으로 보는 기준, 방향마다의 볕과 장단점, 선호 차례 | [블로그](https://vyomakesa.com/home-direction-and-pros-and-cons/) | 2026-12-28 확인. 개인 글이다 |
| DV-D80 | 김만태, 「한국 택일풍속의 전승양상과 특징」, 정신문화연구 32-1 (2009) — 택일 | 조선의 택일서와 책력, 혼인·출산·이사·개업의 택일, 손 없는 날의 쓰임 | [accesson](https://www.accesson.kr/ksq/assets/pdf/40681/journal-32-1-373.pdf) | 2026-12-28 확인 |
| DV-D81 | DateDB — 손 없는 날과 황도길일 (2030-12) — 택일 | 날마다의 황도 여섯과 흑도 여섯 | [datedb](https://datedb.net/tool/good-days/2030/12/) | 2026-12-28 확인. 한 달의 이름을 엔진의 계산과 견준다 |
| DV-D82 | 권익기, 「한글소리 이름짓기의 비판적 고찰」, 한국학 44-1 (2021) — 작명 | 수리작명법·수리오행·자원오행·한글오행 등 요즘 쓰는 작명법의 갈래와 비판 | [accesson](https://accesson.kr/ksq/assets/pdf/41169/journal-44-1-181.pdf) | 2026-12-28 확인 |
| DV-D83 | kmoney101 — 피해야 할 구조 10가지 — 풍수 | 현관과 화장실·부엌, 창문 아래 머리맡, 발이 문을 향하는 침대 | [블로그](https://kmoney101.com/나쁜-풍수지리-구조-피해야-할-구조-10가지/) | 2026-12-28 확인. 개인 글이다. 병을 말하는 대목은 옮기지 않는다 |
| DV-D84 | 집품 — 풍수지리 인테리어 뜯어보기 — 풍수 | 현관·거실·침실·주방·욕실에서 널리 하는 말 | [zippoom](https://zippoom.com/블로그/풍수지리-인테리어-뜯어보기/349) | 2026-12-28 확인 |
| DV-D85 | 천인호, 「양택풍수의 택지론과 현대적 의미」, 한국민족문화 77 (2020) — 풍수 | 『양택십서』·『영조택경』·『산림경제』의 길과 물, 충살, 앞이 트인 양택 사신사 | [부산대](https://pncc.pusan.ac.kr/bbs/pncc/11985/705619/download.do) | 2026-12-28 확인 |
| DV-D86 | Homebuilding — Feng Shui bedroom layout — 풍수 | 침실의 거울과 침대 자리 | [homebuilding](https://homebuilding.co.uk/advice/feng-shui-bedroom-layout) | 2026-12-28 확인 |
| DV-D87 | 미래작명연구소 — 신생아 작명 안내 — 작명 | 아이의 사주에 부모의 사주를 더해 이름을 설계한다고 밝힘. 셈법은 적지 않음 | [작명](https://m.mire2000.co.kr/naming/) · [소개](https://m.mire2000.co.kr/introduce/) | 2026-12-28 확인. 업체 홍보 글 |
| DV-D88 | 정원작명소 — 신생아작명 — 작명 | 출생정보와 부모정보를 받고, 가족 가운데 같은 글자를 쓰는 사람과 항렬자를 함께 검토 | [kangname](https://kangname.com/theme/2025skin/page/naming_intro_1.php) | 2026-12-28 확인. 업체 홍보 글 |
| DV-D89 | 육아크루 크루레터 — 아기 이름 짓기, 이름 돌림자 (2026-09) — 작명 | 부모와 같은 이름은 출생신고가 수리되지 않음, 조상의 이름에 쓴 글자는 되풀이하지 않는 원칙 | [이름](https://www.yugacrew.com/crewletter/baby-name) · [돌림자](https://www.yugacrew.com/crewletter/dollimja-hangryeolja) | 2026-12-28 확인 |
| DV-D90 | 「십성 및 궁위론을 활용한 부모 자녀 갈등 시기 고찰」, 역사와 융합 20 (2024) — 명리 | 부모와 자녀 사주의 상관관계를 궁위와 십성으로 봄. 작명은 다루지 않음 | [교보 스콜라](https://scholar.kyobobook.co.kr/article/detail/4010069549202) | 초록만 확인 (2026-12-28) |
| DV-D91 | 网易号 通史先生 — 「宝宝起名最大的误区」 (2026-08) — 작명 | 모자란 오행을 무조건 채우지 말고 사주에 필요한 기운을 먼저 보자는 글 | [163](https://www.163.com/dy/article/L3G03LQL0556NPVU.html) | 2026-12-28 확인. 작명 서비스 추천이 붙은 글 |
| DV-D92 | 오마이베이비 — AI 사주 작명 — 작명 | 출산 전이면 예정일로 미리 후보를 보고, 그 사주는 참고로만 씀 | [ohmybaby](https://www.ohmybaby.kr/ai-naming) | 2026-12-28 확인 |
| DV-D93 | Google Fonts — 함렛(Hahmlet) 700, 노토 세리프 KR 700 — 화면 제목 | 화면 제목에 쓰는 글자만 담은 woff2 셋: 첫 화면 한글 13.5KB, 안쪽 화면 한글 23.8KB(T16.2), 한자 4.9KB. `apps/web/src/assets/fonts/` | [Hahmlet](https://github.com/hyper-type/hahmlet), [Noto Serif KR](https://github.com/google/fonts/tree/main/ofl/notoserifkr) | 2026-12-28 받음. 둘 다 SIL OFL 1.1, 허락 글을 함께 둠 |
| DV-D94 | anthropics/skills — frontend-design — 디자인 지침 | 주제의 실제 물건에서 모양을 가져오고, 눈에 띄는 것은 하나만 | [GitHub](https://github.com/anthropics/skills) | 2026-12-28 글만 읽음(9KB), 저장소 자체 허락 조건. 저장소에 넣지 않음 |
| DV-D95 | Nutlope/hallmark — 디자인 지침 | 흔한 AI 디자인의 버릇, 색·글꼴 토큰, 글자 끊김과 대비의 하한 | [GitHub](https://github.com/Nutlope/hallmark) | 2026-12-28 글만 읽음(44KB), MIT. 저장소에 넣지 않음 |
| DV-D96 | pbakaus/impeccable — 디자인 지침 | 과감함을 한곳에 모으기, 글자 크기의 단계, 마감 점검표 | [GitHub](https://github.com/pbakaus/impeccable) | 2026-12-28 글만 읽음(23KB), Apache-2.0. 저장소에 넣지 않음 |
| DV-D97 | Leonxlnx/taste-skill — 디자인 지침 | 첫 화면은 3초 안에 무엇을 하는지 알리기, 꾸밈 줄이기 | [GitHub](https://github.com/Leonxlnx/taste-skill) | 2026-12-28 글만 읽음(19KB), MIT. 저장소에 넣지 않음 |
| DV-D98 | emilkowalski/skills — 움직임 지침 | 움직임은 까닭이 있을 때만, 움직이는 속성과 길이, 움직임 줄이기 설정 | [GitHub](https://github.com/emilkowalski/skills) | 2026-12-28 글만 읽음(14KB), MIT. 저장소에 넣지 않음 |
| DV-D99 | vercel-labs/agent-skills — web-design-guidelines — 화면 점검표 | 초점 표시, 입력 칸, 움직임, 글자 넘침의 점검 항목 | [GitHub](https://github.com/vercel-labs/agent-skills) | 2026-12-28 글만 읽음(8KB), 허락 조건이 적혀 있지 않음. 저장소에 넣지 않음 |
| DV-D100 | 유채명·조성제, 「도심 빌딩의 이기적 풍수 적용사례에 관한 연구」, 한국정보전자통신기술학회논문지 (2014) — 풍수 | 현공비성의 운, 24좌의 순역, 하괘와 체괘, 네 모양과 앞뒤의 지세, 서울 건물 세 채의 별 배치 | [KoreaScience](https://koreascience.kr/article/JAKO201425249160836.pdf) | 2026-12-30에 받아 끝까지 읽음. 저장소에 넣지 않음. 건물 세 채를 셈의 시험으로 씀(T15.4). 둘째와 셋째는 아홉 칸이 모두 같음. 첫째는 그림의 향성이 거꾸로 돌아 논문이 적은 결론(왕산왕향)과 어긋나므로 결론을 따름. 셋째의 지운은 논문이 60년, 셈이 120년이라 따르지 않음 |
| DV-D101 | 維基文庫 — 『靑囊奧語』 — 풍수 | 체괘의 별을 적은 첫 네 구. 스물네 자리 가운데 열두 자리만 있음 | [원문](https://zh.wikisource.org/wiki/%E9%9D%92%E5%9B%8A%E5%A5%A7%E8%AA%9E) | 2026-12-30 확인. 四庫全書本도 같은 글자임. 나머지 열두 자리는 DV-D58을 따름 |
| DV-D102 | 박정해, 현공풍수를 비판한 논문 (2025) — 풍수 | 현공풍수의 근거가 모자란다는 비판 | [한양대 ERICA](https://scholarworks.bwise.kr/erica/handle/2021.sw.erica/125295?mode=full) | 2026-12-30 초록만 읽음. 반대쪽의 말로 참고에 적음 |
| DV-D103 | 維基文庫 — 『奇門遁甲元靈經』 — 기문둔갑 | 절기마다의 국수와 문·별·신의 풀이 | [원문](https://zh.wikisource.org/wiki/%E5%A5%87%E9%96%80%E9%81%81%E7%94%B2%E5%85%83%E9%9D%88%E7%B6%93) | 2026-12-30 확인. 국수표가 『奇門遁甲統宗』(DV-D60)과 스물네 절기 모두 같음(T19.1) |

---

## 5. 참고 오픈소스 (만세력·사주 계산)

> 코드 품질·정확도·라이선스는 **검증하지 않았습니다**. 구현 방식 참고와 결과 대조용이며, 코드를 가져다 쓸 경우 라이선스를 먼저 확인합니다.
> 설명은 각 저장소의 소개 문구를 옮긴 것입니다.

| ID | 저장소 | 언어 | 소개 | 링크 |
| --- | --- | --- | --- | --- |
| DV-D15 | 6tail/lunar-javascript (+ lunar-typescript) | JS / TS | 공력·농력·불력·도력 달력 도구, 의존성 없음. `EightChar`(八字)·오행·십신 지원. MIT | [GitHub](https://github.com/6tail/lunar-javascript) · [TS판 (Gitee)](https://gitee.com/6tail/lunar-typescript) · [API 문서](https://6tail.cn/calendar/api.html) |
| DV-D16 | yhj1024/manseryeok | TS | 양음력 변환, 사주팔자 계산, 택일 | [GitHub](https://github.com/yhj1024/manseryeok) |
| DV-D17 | devgyurak/pysaju | Python | 음양력 변환·24절기·십신·대운·**진태양시**, 의존성 0. **KASI 음력 자료 + VSOP87 천문 계산** 기반. 신살 표(`constants.py`·`features/spirits.py`·`twelve_spirits.py`: 천을귀인·12신살·양인·괴강, 주석에 『삼명통회』 권3·권6 인용). Apache-2.0 (2026-12-20 확인, T0.10 대조) | [GitHub](https://github.com/devgyurak/pysaju) |
| DV-D18 | jaeyeonling/saju | Kotlin | 한국 사주 만세력 라이브러리. 자체 천문엔진 + **학파 확장 포인트**. 신살 6종(`SinSal.kt`: 도화·역마·화개·천을귀인·양인·문창귀인, 일지·일간 기준). MIT (2026-12-20 확인, T0.10 대조) | [GitHub](https://github.com/jaeyeonling/saju) |
| DV-D19 | sungheeyoon/saju | - | 천문 계산·시간대 보정을 순수 함수로 분리, 서버 없이 브라우저에서 실행 | [GitHub](https://github.com/sungheeyoon/saju) |
| DV-D20 | syp-del/saju | - | 천문 계산으로 절기와 삭을 직접 구하는 만세력. 총운·연운·월운·가족 궁합 | [GitHub](https://github.com/syp-del/saju) |
| DV-D21 | 0ssw1/sajupy | Python | 사주팔자 만세력 계산 라이브러리 | [GitHub](https://github.com/0ssw1/sajupy) |
| DV-D22 | @publicdata/lunar-solar | JS (npm) | KASI 음양력 API 래퍼 (내장 테스트 키는 평가용) | [npm](https://www.npmjs.com/package/@publicdata/lunar-solar) |

### 추가 수집 (2026-12-13, Q2 검토 중)

| ID | 자료 | 내용 | 링크 | 비고 |
| --- | --- | --- | --- | --- |
| DV-D23 | 한국천문연구원 음양력 변환 페이지 | 양력 입력 범위 -59-02-13 ~ 2050-12-31, 율리우스적일 1699554 ~ 2470172 | [astro.kasi.re.kr](https://astro.kasi.re.kr/life/pageView/8) | **음양력 공식 기준의 상한 근거** |
| DV-D24 | IANA tz database (`Asia/Seoul`) | 표준시 변경·서머타임 전이 일시 | [IANA](https://www.iana.org/time-zones) | PLAN T1.6에서 전이 일시 확정용 |
| DV-D25 | astronomy-engine | **T1.3 측정(2.1.19): KASI 절입 시각 2,616개 대비 평균 +2.2초·최대 71.8초, 분 단위 81.6% 일치 → 절입 표 생성 도구로 채택 (ADR-0004)**. VSOP87·NOVAS 기반 천문 계산, TypeScript 원본, 브라우저·Node 빌드. `SearchSunLongitude`(태양이 특정 황경에 도달하는 시각 탐색) 제공. 정확도 ±1각분 목표 (검색 요약 기준) | [GitHub](https://github.com/cosinekitty/astronomy) · [npm](https://www.npmjs.com/package/astronomy-engine) | PLAN T1.3 비교 후보 |
| DV-D26 | korean-lunar-calendar | KASI 기준 음양력 변환. 양력 1000-02-13 ~ 2050-12-31, 음력 1000-01-01 ~ 2050-11-18 (검색 요약 기준) | [GitHub](https://github.com/usingsky/korean_lunar_calendar_js) | |
| DV-D27 | kor-lunar | 1890~2050년, KASI 공개 데이터(2025-05-20 기준) (검색 요약 기준) | [GitHub](https://github.com/kahyou22/kor-lunar-js) | |
| DV-D28 | manseryeok 2.0.0 (npm) | 음력 KASI 1391~2049 + 천문 계산 2050~2100, 절기표 1800~2300(KASI 대조), 표준시·서머타임 IANA(1908~), 1908년 이전은 KST로 간주, 경도 보정 `(경도 − 135°) × 4분`. MIT | [README](https://cdn.jsdelivr.net/npm/manseryeok@2.0.0/README.en.md) | DV-D16과 같은 프로젝트인지 미확인 |
| DV-D30 | 기상청 동네예보 지점 좌표(위도, 경도) 정보 (2026년 3분기) | 시도·시군구·읍면동 행정구역코드별 예보 격자와 경위도(도·분·초와 십진). 분기마다 행정구역 변경 반영. 파일 `동네예보지점좌표(위경도)_260930.xlsx` | [기상자료개방포털 자료실](https://data.kma.go.kr/community/board/selectBoardList.do?bbrdTypeNo=4) (#71, 2026-10-19 게시) | PLAN T1.7 출생지 좌표 (`data/reference/kr-places`). 공공누리 제1유형(출처표시). 화면 바닥글에 출처를 적음. 시·도와 구가 있는 시는 그 안 시·군·구의 가운데 경도로 셈해 씀(T18.10) |

### 추가 수집 (2026-12-28, 사용자 제공 AI 스킬 다섯 개)

> 사용자가 X 글에서 옮겨 준 저장소입니다. 모두 AI에게 점술을 시키는 지침 묶음이라 **2차 자료**입니다. 카드와 규칙의 근거(`sources`)로는 쓰지 않고, 원전을 찾는 길잡이와 계산 대조에만 씁니다.
> 문서와 라이선스, 코드 일부를 읽기만 했고 실행하지 않았습니다.

| ID | 저장소 | 분야 | 확인한 내용 | 쓸 곳 | 라이선스 |
| --- | --- | --- | --- | --- | --- |
| DV-D54 | [FANzR-arch/Numerologist_skills](https://github.com/FANzR-arch/Numerologist_skills) | 기문둔갑·자미두수·사주 | 계산을 Python 코드로 나누고 규칙마다 원전 구절을 댄다. 자미두수는 iztro 2.6.2의 명반 120개와 대조하고(2026-12-28에 받아 `data/reference/ziwei-charts/`에 둠), 기문둔갑은 『遁甲演義』의 예와 맞춘다. 2026-12-30에 명반의 대한과 밝기도 꺼내 씀(T14.6). 기문둔갑의 예 하나를 판 대조에 씀(T19.1) | 두 분야를 만들 때 계산 대조 | MIT |
| DV-D55 | [jinchenma94/bazi-skill](https://github.com/jinchenma94/bazi-skill) | 사주 | 사주 배반 코드와 고전 아홉 권의 요약. 요약에 권·편 위치와 원문이 없다 | 없음 (이미 더 나은 자료가 있음) | MIT |
| DV-D56 | [Ming-H/yinyuan-skills](https://github.com/Ming-H/yinyuan-skills) | 궁합·월하노인 | 점수와 등급으로 말하는 궁합. 띠·납음을 넣고 항목별 비중을 정했지만 출처가 하나도 없다. 점괘 100개는 이름·질문·날짜로 고른다 | 없음. 점수·띠·납음을 쓰지 않기로 한 우리 결정(G3, FR-GH-08)과 반대 | **없음** — 글과 코드를 가져올 수 없음 |
| DV-D57 | [xr843/Master-skill](https://github.com/xr843/Master-skill) | 불교 경전 | 인용문을 경전 DB와 대조해 '찾음·비슷함·일부·못 찾음·확인 불가'로 나누고, 찾은 것만 따옴표로 쓴다 | 고전 인용을 검사하는 방법 | 코드 MIT, 인물 자료 CC BY-NC-SA 4.0, 프롬프트 CC BY 4.0 |
| DV-D58 | [voidforall/fengshui.skill](https://github.com/voidforall/fengshui.skill) | 풍수·택일·사주 | 규칙마다 출처와 확인 상태(원문 확인·계산 확인·원문 미확인·유파 설·삭제)를 적은 [풍수 표](https://github.com/voidforall/fengshui.skill/blob/main/skills/fengshui-master/references/sources.md)와 [사주 표](https://github.com/voidforall/fengshui.skill/blob/main/skills/bazi-mingli/references/sources.md)가 있다. 『滴天髓闡微』 명조 485개로 대운을 대조했다고 적었다 | 원전 길잡이. 풍수를 만들 때 계산 대조 | MIT |

- DV-D58의 표에 따르면 『八宅明鏡』·『沈氏玄空學』·『紫白訣』은 위키문헌에 없다. 팔택과 현공비성의 규칙은 그 저장소도 원문을 확인하지 못했다.
- DV-D58의 표를 따라가 『三命通會』 권2에서 반합에 관한 다른 말을 찾았다 (DV-D29 비고).

### 오픈소스에서 확인한 구현 동향 (검색 결과 요약)

- 절기 시각은 표로 고정하거나 근사식을 쓰면 **절입일 근처 출생에서 오판**이 생기므로, 태양 황경을 천문 공식(VSOP87, Meeus 『Astronomical Algorithms』)으로 계산하는 방식이 늘고 있습니다.
- 검증은 KASI 발표값과 대조하는 방식이 일반적이며, 절입 직전·직후 출생에는 경고를 띄우는 구현도 있습니다.
- 진태양시, 서머타임, 자시 처리는 절기 계산과 별도 모듈로 분리합니다.
- 6tail/lunar-javascript는 중국 역법 기준 라이브러리이므로 한국 표준시·서머타임 처리는 별도로 검증해야 합니다.
