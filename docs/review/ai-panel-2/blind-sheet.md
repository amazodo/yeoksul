# 용신 판정지 2차 (블라인드)

명조 20개의 강약·격국·용신·희신·기신을 판단해 주십시오. 이 판정지에는 프로그램이 낸 결과가 없습니다.

## 안내

- 명조는 네 기둥만 드립니다. 실제 사람의 생년월일과 무관하게 만든 명조입니다.
  - 성별과 출생 일시는 없으므로 대운·세운은 보지 않습니다.
  - 절입 뒤 며칠째인지도 없습니다. 사령을 보시는 분은 월지 본기로 보시고, 다르게 보셨으면 메모에 적어 주십시오.
- 정하기 어려우면 '보류'(`undecided`)라고 적어 주십시오. 보류도 중요한 답입니다.
- 다른 판정자와 의논하지 말고 혼자 판정해 주십시오.

## 1. 명조

| 번호 | 연주 | 월주 | 일주 | 시주 |
| --- | --- | --- | --- | --- |
| B2-01 | 壬申 | 壬寅 | 辛丑 | 癸巳 |
| B2-02 | 己卯 | 丙子 | 庚申 | 丙子 |
| B2-03 | 甲午 | 壬申 | 庚子 | 丁丑 |
| B2-04 | 庚戌 | 壬午 | 辛未 | 壬辰 |
| B2-05 | 戊辰 | 戊午 | 丁酉 | 丁未 |
| B2-06 | 壬戌 | 辛亥 | 乙丑 | 丙戌 |
| B2-07 | 乙巳 | 壬午 | 丙午 | 戊子 |
| B2-08 | 壬寅 | 辛亥 | 辛丑 | 戊戌 |
| B2-09 | 辛未 | 戊戌 | 戊子 | 戊午 |
| B2-10 | 癸未 | 乙卯 | 戊申 | 丙辰 |
| B2-11 | 辛卯 | 戊戌 | 丁巳 | 癸卯 |
| B2-12 | 癸丑 | 辛酉 | 庚午 | 丙子 |
| B2-13 | 己未 | 己巳 | 丙辰 | 丙申 |
| B2-14 | 戊申 | 丁巳 | 甲寅 | 甲子 |
| B2-15 | 甲申 | 辛未 | 己酉 | 壬申 |
| B2-16 | 戊辰 | 甲子 | 戊申 | 乙卯 |
| B2-17 | 壬戌 | 甲辰 | 丙寅 | 丁酉 |
| B2-18 | 辛巳 | 丙申 | 壬戌 | 庚戌 |
| B2-19 | 乙未 | 庚辰 | 己酉 | 庚午 |
| B2-20 | 丙寅 | 甲午 | 己酉 | 癸酉 |

## 2. 답 적는 법

CSV 한 줄에 판단 하나를 적습니다. 머리줄은 `caseId,item,value,method,confidence,note` 입니다. 명조 하나에 다섯 줄(strength, gyeokguk, yongsin, huisin, gisin)입니다.

| 칸 | 쓰는 값 |
| --- | --- |
| item | `strength`(강약) / `gyeokguk`(격국) / `yongsin`(용신) / `huisin`(희신) / `gisin`(기신) |
| value: 강약 | `extreme-strong`(극강) / `strong`(강) / `balanced`(중화) / `weak`(약) / `extreme-weak`(극약) / `undecided` |
| value: 격국 정격 | `siksin` `sanggwan` `pyeonjae` `jeongjae` `pyeongwan`(칠살) `jeonggwan` `pyeonin` `jeongin` `geollok` `yangin`(월겁 포함). 묶음으로 부르려면 `siksang` `jaeseong` `gwanseong` `inseong` |
| value: 격국 종격 등 | `jongwang` `jonggang` `jonga` `jongjae` `jongsal` `jongse`, 전왕 `jeonwang.<wood/fire/earth/metal/water>`, 화기 `hwagi.<오행>`, 보류 `undecided` |
| value: 용신·희신·기신 | 천간 한 글자(예: 丙) 또는 오행 `wood` `fire` `earth` `metal` `water`, 보류 `undecided` |
| method (용신 줄만) | `eokbu`(억부) / `johu`(조후) / `tonggwan`(통관) / `byeongyak`(병약) / `sunse`(종격·전왕 순세) / `other` |
| confidence | `1` 자신 없음 / `2` 보통 / `3` 확실 |
| note | 판단 근거 한두 줄. 쉼표는 쓰지 말고 공백이나 '·'를 쓴다. 고전 구절은 15자 이내로만 |

- 용신 후보가 둘이면 앞세우는 하나를 value에, 다른 하나는 note에 적습니다.
- 기신은 '용신을 해치는 오행'으로 보시는 대로 적고, 보시는 정의(용신을 극하는 오행인지 등)를 첫 명조 note에 한 번 적어 주십시오.
