# 00. 공통기초 — 음양오행·간지·역법·시간 보정

> 모든 역술 분야의 바탕이 되는 음양오행 원전과, 사주 계산의 정확도를 좌우하는 **역법·만세력·시간 보정** 자료입니다.
> 사주 v1 개발에서 계산 엔진의 근거가 되므로 특히 중요합니다.

[← 자료 목록으로](README.md)

---

## 1순위 — 서적 (B)

### 음양오행 원전

| ID | 서명 | 저자 / 역자 | 출판사 · 연도 | 내용 · 활용 포인트 | 출처 | 비고 |
| --- | --- | --- | --- | --- | --- | --- |
| CM-B01 | 오행대의 (상·하) | 소길(蕭吉) 저 / 김수길·윤상철 공역 | 대유학당 (대유학술총서 1·2), 2020 개정판 | 수나라 초까지의 오행 학설을 24개 범주로 정리한 원전. 오행 배속의 근거 문헌 | [예스24 상](https://www.yes24.com/Product/Goods/93540222) · [예스24 하](https://www.yes24.com/Product/Goods/93970668) | ⚠️ 상권 2008년판 표기도 존재 |
| CM-B02 | 원문 오행대의 | 소길 저 / 김수길 옮김 | 대유학당 (학술총서 10), 1998 | 『오행대의』 원문 수록본 | [알라딘](https://www.aladin.co.kr/shop/wproduct.aspx?itemid=107334) | |

### 만세력

| ID | 서명 | 저자 | 출판사 · 연도 | 내용 · 활용 포인트 | 출처 | 비고 |
| --- | --- | --- | --- | --- | --- | --- |
| CM-B03 | 만세력 (한국천문대) | 한국천문연구원 | 명문당, 2004 | 천문연구원 자료 기반 만세력. 엔진 결과 대조용 | [교보문고](https://product.kyobobook.co.kr/detail/S000001122407) | |
| CM-B04 | 한국천문대만세력 | 한국천문연구원 | 2007 | 1900~2100년 수록, 2쪽에 1년 구성 | [예스24](https://www.yes24.com/Product/Goods/2802185) | 품절 |
| CM-B05 | 천문 컴퓨터 만세력 | 권갑현 | 명문당, 2015 | 컴퓨터 프로그램으로 연력 자동 생성 | [교보문고](https://product.kyobobook.co.kr/detail/S000001872508) | |
| CM-B06 | 천문 컴퓨터 절기 만세력 | 권갑현 | 명문당 | 절기 시각 중심 만세력 | [예스24](https://m.yes24.com/Goods/Detail/23760136) | ⚠️ 수록 기간 표기 상충 |

---

## 2순위 — 논문 (P)

### 시간 보정 (진태양시·자시)

| ID | 제목 | 저자 | 학술지 · 연도 | 핵심 내용 | 출처 |
| --- | --- | --- | --- | --- | --- |
| CM-P01 | 역서류(曆書類)의 시진(時辰) 적용에 관한 연구 | 이수동 | 문화와융합 43(10) 통권 86호, 2021, pp.661-680 | 평균태양시 사용 시 한 시진 기준 최대 22분 내외 오차. 진태양시+지방시로 12시진을 정한 뒤 둔시법 적용 제안 | [KCI](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002769296) |
| CM-P02 | 역법에서의 시진(時辰) 설정에 대한 타당성 논의 | 이청하·신순옥 | 산업진흥연구 8(2), 2023, pp.119-132 (DOI 10.21186/IPR.2023.8.2.119) | 출생지 경도 기준 진태양시 사용, 야자시·정자시 중 **정자시 적용** 주장 (기문둔갑 포국 사례로 검증) | [KISS](https://kiss.kstudy.com/Detail/Ar?key=4018192) · [KoreaScience](https://koreascience.kr/article/JAKO202317262225360.do) |
| CM-P03 | 동서양 각국의 진태양시 보정에 관한 연구 | 최원호 | 산업진흥연구 8(3), 2023, pp.137-152 (DOI 10.21186/IPR.2023.8.3.137) | 해외 출생자는 출생지 현지 표준시 기준이 타당. 국가별·도시별 표준시와 진태양시 차이 환산 | [KCI](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002985374) |
| CM-P04 | 명리학에서 시간(時間)에 관한 논점 고찰 — 자시(子時)를 중심으로 | 김만태·신동현 | 원불교사상과 종교문화 59, 2014, pp.429-468 | 천문학적으로는 야자시설이 타당하나, 간지력법은 점성술적 의미가 강해 명리학에는 **정자시설**이 더 맞다는 결론 | [KCI](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART001867073) · [DBpia](https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE02479023) |

### 역법·절기·대운 계산

| ID | 제목 | 저자 | 학술지 · 연도 | 핵심 내용 | 출처 |
| --- | --- | --- | --- | --- | --- |
| CM-P05 | 사주명리의 대운계산법 검토 | - | 동방문화와 사상 | 현행 대운 프로그램 3종 비교. 2종은 보정치를 쓰지 않아 **첫 대운 시점이 프로그램마다 다름** | [KCI](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003221050) |
| CM-P06 | 한국 음력의 운용과 계산법 연구 | - | (KoreaScience 수록) | 한국 음력은 **정기법**으로 24기를 정함 (중국·일본도 동일). 음력 운용 지침 | [KoreaScience PDF](https://www.koreascience.kr/article/JAKO201706163145174.pdf) |
| CM-P07 | 『협길통의(協吉通義)』 本原一의 역률(曆律)에 대한 분석 | - | 산업진흥연구 | 사주 간명과 역법의 관계, 만세력 정확성 문제 제기 | [KISS](https://kiss.kstudy.com/Detail/Ar?key=3857379) · [KoreaScience PDF](https://koreascience.kr/article/JAKO202107163270483.pdf) |
| CM-P08 | 한국 일광절약시간제(서머타임) 시행 이력 연구 | - | Journal of Astronomy and Space Sciences, 2009 | 해방 이후 1988년까지 **12차례** 서머타임 시행 정리 | [KoreaScience](https://koreascience.kr/article/JAKO200931559904184.page?lang=en) | 
| CM-P09 | 음양오행과 천간지지의 사주명리적 관점에 관한 고찰 | - | (KCI 등재) | 음양오행·간지의 명리학적 개념 정리 | [KCI](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002135125) |

> CM-P08의 정확한 논문 제목은 링크에서 확인이 필요합니다.

---

## 2순위 — 카페·전문가 (C)

공통기초만 다루는 카페·전문가는 따로 수집하지 않았습니다. 명리학 카페([01-saju.md](01-saju.md#2순위--카페전문가-c))에서 함께 다룹니다.

---

## 3순위 — 블로그 (L)

| ID | 제목 | 플랫폼 | 내용 | 출처 | 참고도 |
| --- | --- | --- | --- | --- | --- |
| CM-L01 | 챗GPT 사주 프롬프트: 만세력 먼저 뽑고 '새로 계산 금지' 한 줄 | 위키독스 블로그 | 서울 기준 표준시와 실제 태양시 약 32분 차이 예시(23:20 출생 → 실제 22:48, 해시). **LLM에게 만세력 계산을 맡기면 안 된다**는 점을 다룸 | [wikidocs](https://wikidocs.net/blog/@openwiki/37239/) | 높음 (설계 원칙과 직결) |
| CM-L02 | 한국의 써머타임과 만세력 입절 표시는? | 위키독스 | 서머타임 기간의 만세력 절입 시각 표시 문제 | [wikidocs](https://wikidocs.net/249649) | 중간 |
| CM-L03 | 플러스 만세력, 사주 보는법 링크 | 브런치 | 출생 지역 경도·서머타임 보정 기능이 있는 만세력 소개. 보정 전후 비교 권장 | [brunch](https://brunch.co.kr/@beantlove/13) | 중간 |
| CM-L04 | 무료 사주팔자 만세력 해석 보는법 | 브런치 | 일반 사용자 관점의 만세력 사용법 | [brunch](https://brunch.co.kr/@homeplan/5) | 낮음 (사용자 관점 참고) |

---

## 데이터·원문 (D) — 백과사전·고전 원문

> T0.4(간지·오행 기초 테이블)에서 기초 값의 출처로 확인한 자료입니다 (2026-12-13 확인). 백과사전은 3차 자료이므로 논문 원문(SJ-P17·P18)과 교차 확인해 씁니다.

| ID | 자료 | 확인한 내용 | 링크 | 비고 |
| --- | --- | --- | --- | --- |
| CM-D01 | 위키백과 「천간」 | 천간 10개의 한글 읽기·음양·오행 (「각 요소와의 관련」 표), 간합 5조 | [ko.wikipedia](https://ko.wikipedia.org/wiki/%EC%B2%9C%EA%B0%84) | 최종 수정 2026-06-20 |
| CM-D02 | 위키백과 「지지 (역법)」 | 지지 12개의 한글 읽기·띠·음양·오행·시간대·음력월·방위 (「지지가 나타내는 의미」 표), 입춘에 다음 지지로 넘어감 | [ko.wikipedia](https://ko.wikipedia.org/wiki/%EC%A7%80%EC%A7%80_(%EC%97%AD%EB%B2%95)) | 최종 수정 2026-08-09 |
| CM-D03 | 위키백과 「간지」 (육십갑자) | 甲子~癸亥 60개 목록, 양간-양지·음간-음지 결합 규칙 | [ko.wikipedia](https://ko.wikipedia.org/wiki/%EA%B0%84%EC%A7%80) | 최종 수정 2026-11-14 |
| CM-D04 | 위키백과 「오행」 | 상생(목→화→토→금→수→목)·상극(목→토→수→화→금→목) | [ko.wikipedia](https://ko.wikipedia.org/wiki/%EC%98%A4%ED%96%89) | 최종 수정 2026-08-23 |
| CM-D05 | 위키백과 「절기」 | 24절기 이름·한자·태양황경·절/중기 구분, 《칠정산내편》 인용(12절과 1~12월 대응), 사주의 새해는 입춘 | [ko.wikipedia](https://ko.wikipedia.org/wiki/%EC%A0%88%EA%B8%B0) | 최종 수정 2026-10-30 |
| CM-D06 | 위키문헌 『五行大義』 卷二 | 蕭吉 원문 「論相生」(木生火…水生木)·「論相剋」(木剋土…金剋木) | [zh.wikisource](https://zh.wikisource.org/wiki/%E4%BA%94%E8%A1%8C%E5%A4%A7%E7%BE%A9/2) | 원문 교감 미완 표시. 번역본은 CM-B01 |
| CM-D07 | 위키백과 「사주명리학」 (「사주팔자」에서 넘어옴) | 십성 분류표(오행 관계 × 음양 일치), 일간별 십성 조견표(천간 10×10, 지지 10×12 — 지장간 본기 기준), 십성 묶음(비겁·식상·재성·관성·인성) | [ko.wikipedia](https://ko.wikipedia.org/wiki/%EC%82%AC%EC%A3%BC%ED%8C%94%EC%9E%90) | 최종 수정 2026-04-13. T0.5 대조표 |
| CM-D08 | 위키백과 「십이운성」 | 12단계 순서·한자·뜻풀이(「종류」 절), 천간별 조견표(10×12, 양간 순행·음간 역행), 戊·己를 화에 붙이는 '화토동법' | [ko.wikipedia](https://ko.wikipedia.org/wiki/%EC%8B%AD%EC%9D%B4%EC%9A%B4%EC%84%B1) | 최종 수정 2026-01-05. 건록을 乾祿으로 표기(다른 출처는 建祿·臨官). T0.7 대조표 |

---

## 핵심 쟁점 요약 (사주 계산 엔진 관련)

| 쟁점 | 선택지 | 근거 자료 | 비고 |
| --- | --- | --- | --- |
| 진태양시 보정 | 보정함 / 보정 안 함 | CM-P01, CM-P02, CM-P03, CM-L01 | 서울 기준 약 32분. 출생지 경도별로 다름 |
| 자시 처리 | 야자시·조자시 구분(자정에 일진 변경, 23~24시는 당일 일진) / 정자시(23시에 다음 날 일진으로 변경) | CM-P02, CM-P04 | 학술 논문은 정자시 쪽 주장이 우세 |
| 서머타임 | 시행 기간 출생자는 1시간 차감 | CM-P08, DV-D06~D09 | 1948~1988년 사이 12차례 |
| 표준시 변경 | 시기별 UTC+8:30 / UTC+9 | DV-D06 | 1954~1961년 등 구간 존재 |
| 절기 기준 | 정기법 (태양 황경 기준) | CM-P06 | 연주=입춘, 월주=12절 |
| 대운 시작 나이 | 보정치 적용 여부 | CM-P05 | 프로그램마다 결과가 다름 |
