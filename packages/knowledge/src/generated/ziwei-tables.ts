// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const ZIWEI_TABLES: TableDocument[] = [
  {
    "kind": "table",
    "id": "nayin",
    "variant": "default",
    "title": "납음오행",
    "description": "甲子부터 두 간지씩 같은 납음을 쓴다. 자미두수의 오행국을 정할 때만 쓴다. 원문 입력본의 甲戊乙亥는 甲戌乙亥를, 桑拓木은 桑柘木을 잘못 적은 것으로 보고 고쳤다.",
    "rows": [
      {
        "pair": [
          "甲子",
          "乙丑"
        ],
        "hanja": "海中金",
        "element": "metal"
      },
      {
        "pair": [
          "丙寅",
          "丁卯"
        ],
        "hanja": "爐中火",
        "element": "fire"
      },
      {
        "pair": [
          "戊辰",
          "己巳"
        ],
        "hanja": "大林木",
        "element": "wood"
      },
      {
        "pair": [
          "庚午",
          "辛未"
        ],
        "hanja": "路旁土",
        "element": "earth"
      },
      {
        "pair": [
          "壬申",
          "癸酉"
        ],
        "hanja": "劍鋒金",
        "element": "metal"
      },
      {
        "pair": [
          "甲戌",
          "乙亥"
        ],
        "hanja": "山頭火",
        "element": "fire"
      },
      {
        "pair": [
          "丙子",
          "丁丑"
        ],
        "hanja": "澗下水",
        "element": "water"
      },
      {
        "pair": [
          "戊寅",
          "己卯"
        ],
        "hanja": "城頭土",
        "element": "earth"
      },
      {
        "pair": [
          "庚辰",
          "辛巳"
        ],
        "hanja": "白蠟金",
        "element": "metal"
      },
      {
        "pair": [
          "壬午",
          "癸未"
        ],
        "hanja": "楊柳木",
        "element": "wood"
      },
      {
        "pair": [
          "甲申",
          "乙酉"
        ],
        "hanja": "泉中水",
        "element": "water"
      },
      {
        "pair": [
          "丙戌",
          "丁亥"
        ],
        "hanja": "屋上土",
        "element": "earth"
      },
      {
        "pair": [
          "戊子",
          "己丑"
        ],
        "hanja": "霹靂火",
        "element": "fire"
      },
      {
        "pair": [
          "庚寅",
          "辛卯"
        ],
        "hanja": "松柏木",
        "element": "wood"
      },
      {
        "pair": [
          "壬辰",
          "癸巳"
        ],
        "hanja": "長流水",
        "element": "water"
      },
      {
        "pair": [
          "甲午",
          "乙未"
        ],
        "hanja": "沙中金",
        "element": "metal"
      },
      {
        "pair": [
          "丙申",
          "丁酉"
        ],
        "hanja": "山下火",
        "element": "fire"
      },
      {
        "pair": [
          "戊戌",
          "己亥"
        ],
        "hanja": "平地木",
        "element": "wood"
      },
      {
        "pair": [
          "庚子",
          "辛丑"
        ],
        "hanja": "壁上土",
        "element": "earth"
      },
      {
        "pair": [
          "壬寅",
          "癸卯"
        ],
        "hanja": "金箔金",
        "element": "metal"
      },
      {
        "pair": [
          "甲辰",
          "乙巳"
        ],
        "hanja": "覆燈火",
        "element": "fire"
      },
      {
        "pair": [
          "丙午",
          "丁未"
        ],
        "hanja": "天河水",
        "element": "water"
      },
      {
        "pair": [
          "戊申",
          "己酉"
        ],
        "hanja": "大驛土",
        "element": "earth"
      },
      {
        "pair": [
          "庚戌",
          "辛亥"
        ],
        "hanja": "釵釧金",
        "element": "metal"
      },
      {
        "pair": [
          "壬子",
          "癸丑"
        ],
        "hanja": "桑柘木",
        "element": "wood"
      },
      {
        "pair": [
          "甲寅",
          "乙卯"
        ],
        "hanja": "大溪水",
        "element": "water"
      },
      {
        "pair": [
          "丙辰",
          "丁巳"
        ],
        "hanja": "沙中土",
        "element": "earth"
      },
      {
        "pair": [
          "戊午",
          "己未"
        ],
        "hanja": "天上火",
        "element": "fire"
      },
      {
        "pair": [
          "庚申",
          "辛酉"
        ],
        "hanja": "石榴木",
        "element": "wood"
      },
      {
        "pair": [
          "壬戌",
          "癸亥"
        ],
        "hanja": "大海水",
        "element": "water"
      }
    ],
    "sources": [
      {
        "id": "DV-D59",
        "locator": "卷二 「六十花甲子納音歌」"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "ziwei-lights",
    "variant": "default",
    "title": "자미두수 큰 별의 밝기",
    "description": "grades는 子부터 亥까지의 밝기다: 묘(廟)·왕(旺)은 밝은 자리, 득(得地)·이(利益)·평(平和)은 보통, 불(不得地)·함(陷地)은 그늘진 자리다. 책의 별마다의 글과 iztro의 값을 견주어 정했다. half는 열 해 가운데 더 또렷한 쪽으로, 북두의 별은 앞 다섯 해(first), 남두의 별은 뒤 다섯 해(second)다. 문장은 책의 「入限吉凶訣」의 뜻을 바탕으로 이 서비스가 썼다.",
    "rows": [
      {
        "id": "jami",
        "grades": "평묘왕왕득왕묘묘왕왕득왕",
        "bright": "밝은 자리에 놓여서 앞에 서는 힘이 또렷해요. 사람들이 먼저 의견을 물어 와요.",
        "decade": "맡는 자리가 커지고 사람들이 내 판단을 기다려요."
      },
      {
        "id": "cheongi",
        "grades": "묘함득왕이평묘함득왕이평",
        "half": "second",
        "bright": "밝은 자리에 놓여서 빠른 생각이 바로 쓸모로 이어져요.",
        "dim": "그늘진 자리에 놓여서 생각이 많아 시작이 늦어질 수 있어요. 둘 가운데 하나부터 해 보세요.",
        "decade": "바꾸고 고치는 일이 잦고, 머리를 쓴 만큼 얻어요."
      },
      {
        "id": "taeyang",
        "grades": "함불왕묘왕왕왕득득평불함",
        "bright": "해가 높이 뜬 자리라 나누고 베푸는 만큼 이름이 알려져요.",
        "dim": "해가 진 자리라 애쓴 것이 바로 보이지 않을 수 있어요. 한 일을 글로 남겨 두세요.",
        "decade": "밖으로 드러나는 일이 늘고 베푼 것이 돌아와요."
      },
      {
        "id": "mugok",
        "grades": "왕묘득이묘평왕묘득이묘평",
        "half": "first",
        "bright": "밝은 자리에 놓여서 한번 정한 일을 끝까지 해내요.",
        "decade": "셈이 분명해지고 밀어붙인 일이 결과로 남아요."
      },
      {
        "id": "cheondong",
        "grades": "왕불이평평묘함불왕평평묘",
        "half": "second",
        "bright": "밝은 자리에 놓여서 어디서나 편안한 사람으로 통해요.",
        "dim": "그늘진 자리에 놓여서 편한 쪽으로 미루기 쉬워요. 마감을 남과 함께 정하세요.",
        "decade": "서두르지 않아도 살림과 마음이 조금씩 넉넉해져요."
      },
      {
        "id": "yeomjeong",
        "grades": "평이묘평이함평이묘평이함",
        "half": "first",
        "bright": "밝은 자리에 놓여서 좋고 싫음이 분명하고 일에 빈틈이 없어요.",
        "dim": "그늘진 자리에 놓여서 마음이 뜨거워지기 쉬워요. 화가 난 날에는 답을 미루세요.",
        "decade": "원칙을 세우고 지키는 일에서 인정을 받아요."
      },
      {
        "id": "cheonbu",
        "grades": "묘묘묘득묘득왕묘득왕묘득",
        "half": "second",
        "bright": "밝은 자리에 놓여서 모으고 지키는 솜씨가 살아나요.",
        "decade": "곳간을 채우듯 차근차근 쌓이는 때예요."
      },
      {
        "id": "taeeum",
        "grades": "묘묘왕함함함불불이왕왕묘",
        "bright": "달이 밝은 자리라 세심하게 챙기는 힘이 살림으로 이어져요.",
        "dim": "달이 가려진 자리라 속마음을 혼자 삭이기 쉬워요. 가까운 사람에게 먼저 말해 보세요.",
        "decade": "조용히 모으고 돌본 것이 집안의 힘이 돼요."
      },
      {
        "id": "tamrang",
        "grades": "왕묘평이묘함왕묘평이묘함",
        "half": "first",
        "bright": "밝은 자리에 놓여서 재주가 많고 사람을 끌어요.",
        "dim": "그늘진 자리에 놓여서 하고 싶은 것이 너무 많아져요. 한 철에 하나만 고르세요.",
        "decade": "하고 싶은 일이 늘고 사람을 많이 만나요."
      },
      {
        "id": "geomun",
        "grades": "왕불묘묘함왕왕불묘묘함왕",
        "half": "first",
        "bright": "밝은 자리에 놓여서 따지고 설명하는 말이 재산이 돼요.",
        "dim": "그늘진 자리에 놓여서 말이 오해를 부르기 쉬워요. 중요한 말은 글로 한 번 더 전하세요.",
        "decade": "말과 글로 하는 일이 많아지고 따져 본 만큼 얻어요."
      },
      {
        "id": "cheonsang",
        "grades": "묘묘묘함득득묘득묘함득득",
        "half": "second",
        "bright": "밝은 자리에 놓여서 사이를 고르게 맞추는 일에 믿음을 얻어요.",
        "dim": "그늘진 자리에 놓여서 남의 일을 대신 떠안기 쉬워요. 내 몫의 끝을 먼저 정하세요.",
        "decade": "서류를 다루고 사람 사이를 잇는 일이 늘어요."
      },
      {
        "id": "cheonryang",
        "grades": "묘왕묘묘묘함묘왕함득묘함",
        "half": "second",
        "bright": "밝은 자리에 놓여서 어려운 일도 어른스럽게 넘겨요.",
        "dim": "그늘진 자리에 놓여서 챙기는 말이 참견으로 들리기 쉬워요. 물어 올 때만 조언해 보세요.",
        "decade": "어려울 때 도와주는 손이 있고 남을 돌보는 일이 늘어요."
      },
      {
        "id": "chilsal",
        "grades": "왕묘묘왕묘평왕묘묘왕묘평",
        "half": "second",
        "bright": "밝은 자리에 놓여서 남이 망설이는 일을 먼저 시작해요.",
        "decade": "혼자 결정하고 새로 여는 일이 많아 바쁘게 움직여요."
      },
      {
        "id": "pagun",
        "grades": "묘왕득함왕평묘왕득함왕평",
        "half": "first",
        "bright": "밝은 자리에 놓여서 낡은 것을 고쳐 새로 만드는 힘이 커요.",
        "dim": "그늘진 자리에 놓여서 시작은 빠른데 마무리가 아쉬울 수 있어요. 끝낼 날부터 정하세요.",
        "decade": "낡은 것을 걷어 내고 판을 새로 짜는 때예요."
      }
    ],
    "sources": [
      {
        "id": "DV-D59",
        "locator": "卷二 별마다의 入廟·陷地와 「入限吉凶訣」 · 「論諸星分屬南北斗」 · 卷三 「論行限分南北斗」"
      },
      {
        "id": "DV-D54",
        "locator": "ziwei-doushu 명반 120개의 밝기"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "ziwei-limits",
    "variant": "default",
    "title": "자미두수 때의 운",
    "description": "대한(열 해)과 유년(한 해)이 머무는 궁마다의 말이다. good은 그 자리의 별이 좋을 때, care는 거친 별이 많을 때 해 볼 일이다. 궁의 뜻을 바탕으로 이 서비스가 썼다.",
    "rows": [
      {
        "palace": "ming",
        "title": "바탕이 잡히는 열 해",
        "text": "타고난 성격과 버릇이 자리를 잡는 때예요. 이때 좋아한 것이 오래가는 힘이 돼요.",
        "good": "좋아하는 것을 마음껏 해 보게 두면 스스로 자라요.",
        "care": "서두르지 말고 잠과 밥의 때를 먼저 맞춰 주세요.",
        "year": "나 자신이 한가운데에 서는 해예요. 미뤄 둔 나의 일을 앞으로 당기세요."
      },
      {
        "palace": "brothers",
        "title": "곁의 사람과 함께 크는 열 해",
        "text": "형제나 친구, 동료처럼 나란히 선 사람들이 자주 등장해요. 함께 벌이는 일과 나누는 일이 많아져요.",
        "good": "믿는 사람과 역할을 나누면 혼자 할 때보다 멀리 가요.",
        "care": "가까울수록 돈과 몫은 글로 적어 두세요.",
        "year": "형제와 동료의 일이 내 일처럼 다가오는 해예요. 먼저 안부를 물으면 일이 풀려요."
      },
      {
        "palace": "spouse",
        "title": "가까운 한 사람과 맞춰 가는 열 해",
        "text": "함께 사는 사람이나 마음을 준 사람과의 사이가 생활의 중심이 돼요. 둘의 박자를 맞추는 일이 곧 내 일이 되는 때예요.",
        "good": "함께 세운 계획이 잘 굴러가요. 둘만의 약속을 하나 정해 보세요.",
        "care": "서운한 말은 쌓아 두지 말고 그날 안에 부드럽게 꺼내세요.",
        "year": "둘 사이를 돌보는 일이 앞에 오는 해예요. 같이 보내는 시간을 먼저 달력에 적어 두세요."
      },
      {
        "palace": "children",
        "title": "키우고 가르치는 열 해",
        "text": "아이나 후배, 새로 만든 일처럼 내가 돌봐야 자라는 것이 생겨요. 결과보다 기르는 재미가 큰 때예요.",
        "good": "직접 만들고 가르치는 일에서 보람이 커요.",
        "care": "마음이 앞서 다그치기 쉬우니 한 걸음 뒤에서 기다려 주세요.",
        "year": "새로 키우는 것이 생기는 해예요. 작게 시작해 꾸준히 물을 주세요."
      },
      {
        "palace": "wealth",
        "title": "살림을 키우는 열 해",
        "text": "버는 일과 쓰는 일이 생활의 한가운데로 와요. 돈의 흐름을 스스로 잡아 보는 때예요.",
        "good": "들어온 것을 지키는 통로를 하나 더 만들어 두면 오래가요.",
        "care": "큰돈이 오가는 일은 나눠서 하고 빌려주는 일은 한 번 더 생각하세요.",
        "year": "벌고 쓰는 일이 눈에 들어오는 해예요. 달마다 한 번씩 살림을 적어 보세요."
      },
      {
        "palace": "health",
        "title": "몸의 박자를 다시 맞추는 열 해",
        "text": "바쁘게 달려온 생활을 고쳐 앉히는 때예요. 잠과 밥, 움직임의 순서가 하는 일의 결과까지 바꿔요.",
        "good": "좋은 버릇 하나가 열 해 내내 밑천이 돼요.",
        "care": "무리가 쌓이기 쉬우니 쉬는 날을 일정에 먼저 넣으세요.",
        "year": "생활의 박자를 고르는 해예요. 자고 일어나는 시각부터 맞춰 보세요."
      },
      {
        "palace": "travel",
        "title": "밖에서 길을 찾는 열 해",
        "text": "옮기고 만나고 떠나는 일이 잦아져요. 익숙한 자리보다 낯선 곳에서 기회가 보여요.",
        "good": "부르는 곳이 있으면 한번 나가 보세요. 새 사람이 길을 열어 줘요.",
        "care": "서둘러 옮기기보다 며칠 지내 보고 정하는 편이 좋아요.",
        "year": "바깥에서 부르는 일이 많은 해예요. 가 본 적 없는 곳을 하나 골라 두세요."
      },
      {
        "palace": "friends",
        "title": "사람을 넓히는 열 해",
        "text": "함께 일하는 사람과 따르는 사람이 늘어나요. 누구와 어울리느냐가 하는 일을 크게 바꿔요.",
        "good": "도움을 주고받는 모임 하나를 오래 이어 가세요.",
        "care": "모두에게 좋은 사람이 되려다 지치기 쉬우니 거절할 말을 하나 준비해 두세요.",
        "year": "새로 아는 사람이 느는 해예요. 부탁은 분명하게, 약속은 적게 하세요."
      },
      {
        "palace": "career",
        "title": "일로 이름을 얻는 열 해",
        "text": "맡은 일과 자리가 나를 설명하는 때예요. 하는 일의 크기와 책임이 함께 커져요.",
        "good": "지금까지 해 온 일을 한 줄로 정리해 두면 더 큰 자리로 이어져요.",
        "care": "일이 몰리기 쉬우니 처음부터 나눌 몫을 정해 두세요.",
        "year": "맡은 일이 앞으로 나서는 해예요. 맺고 끊는 날짜를 먼저 정하세요."
      },
      {
        "palace": "property",
        "title": "터전을 다지는 열 해",
        "text": "집과 머무는 곳, 가족의 살림이 이야기의 중심이 돼요. 벌이기보다 뿌리를 내리는 때예요.",
        "good": "집을 손보거나 자리를 정하는 일이 마음까지 든든하게 해 줘요.",
        "care": "집에 관한 일은 서류를 천천히 여러 번 읽으세요.",
        "year": "집과 머무는 자리를 돌보는 해예요. 오래 미룬 정리를 하나 끝내 보세요."
      },
      {
        "palace": "fortune",
        "title": "마음을 채우는 열 해",
        "text": "무엇을 이루느냐보다 어떻게 즐기느냐가 중요해져요. 취미와 공부, 혼자 있는 시간이 힘이 돼요.",
        "good": "좋아하는 것을 깊게 파 보세요. 뜻밖의 일로 이어지기도 해요.",
        "care": "생각이 많아 잠을 놓치기 쉬우니 하루를 닫는 버릇을 하나 만드세요.",
        "year": "마음의 여유를 먼저 챙기는 해예요. 아무것도 안 하는 반나절을 만들어 두세요."
      },
      {
        "palace": "parents",
        "title": "윗사람에게 배우는 열 해",
        "text": "부모와 스승, 윗사람과의 일이 잦아져요. 배우고 물려받은 것이 내 밑천이 되는 때예요.",
        "good": "오래된 사람에게 묻고 배우면 지름길이 보여요.",
        "care": "뜻이 달라도 바로 맞서기보다 먼저 듣고 답은 나중에 하세요.",
        "year": "윗사람과 문서의 일이 들어오는 해예요. 어른의 말은 적어 두었다가 다시 보세요."
      }
    ],
    "sources": [
      {
        "id": "DV-D59",
        "locator": "卷二 「安大限訣」 · 十二宮의 뜻 · 卷三 「論大限十年禍福何如」 · 「論二限太歲吉凶」"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "ziwei-palaces",
    "variant": "default",
    "title": "자미두수 12궁",
    "description": "명궁 다음 궁은 지지를 거꾸로 하나씩 간다(男女俱從逆轉). 원문은 셋째 궁을 妻妾이라 적는다. theme은 쉬운 말로 옮긴 것이다.",
    "rows": [
      {
        "id": "ming",
        "korean": "명궁",
        "hanja": "命宮",
        "theme": "나"
      },
      {
        "id": "brothers",
        "korean": "형제궁",
        "hanja": "兄弟宮",
        "theme": "형제와 동료"
      },
      {
        "id": "spouse",
        "korean": "부처궁",
        "hanja": "夫妻宮",
        "theme": "배우자"
      },
      {
        "id": "children",
        "korean": "자녀궁",
        "hanja": "子女宮",
        "theme": "자녀"
      },
      {
        "id": "wealth",
        "korean": "재백궁",
        "hanja": "財帛宮",
        "theme": "재물"
      },
      {
        "id": "health",
        "korean": "질액궁",
        "hanja": "疾厄宮",
        "theme": "몸"
      },
      {
        "id": "travel",
        "korean": "천이궁",
        "hanja": "遷移宮",
        "theme": "바깥 활동"
      },
      {
        "id": "friends",
        "korean": "노복궁",
        "hanja": "奴僕宮",
        "theme": "함께 일하는 사람"
      },
      {
        "id": "career",
        "korean": "관록궁",
        "hanja": "官祿宮",
        "theme": "일과 자리"
      },
      {
        "id": "property",
        "korean": "전택궁",
        "hanja": "田宅宮",
        "theme": "집과 땅"
      },
      {
        "id": "fortune",
        "korean": "복덕궁",
        "hanja": "福德宮",
        "theme": "마음의 여유"
      },
      {
        "id": "parents",
        "korean": "부모궁",
        "hanja": "父母宮",
        "theme": "부모와 윗사람"
      }
    ],
    "sources": [
      {
        "id": "DV-D59",
        "locator": "卷二 「安十二宮例」"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "ziwei-stars",
    "variant": "default",
    "title": "자미두수의 별",
    "description": "plain은 쉬운 모드에서 별 이름 대신 부르는 말로, 이 서비스가 keyword를 줄여 붙였다. base에서 offset만큼 옮긴 지지에 놓는다. base가 hour(생시)나 month(생월)이면 start 지지를 子시나 정월로 삼아 offset 방향으로 센다. 천괴·천월의 자리는 ziwei-year-stems 표, 화성·영성이 子시에 시작하는 자리는 ziwei-year-branches 표에 있고, 화성·영성은 거기서 태어난 시만큼 나아간다(T14.6).",
    "rows": [
      {
        "id": "jami",
        "korean": "자미",
        "hanja": "紫微",
        "kind": "major",
        "base": "jami",
        "offset": 0,
        "plain": "으뜸",
        "keyword": "가운데에서 이끎"
      },
      {
        "id": "cheongi",
        "korean": "천기",
        "hanja": "天機",
        "kind": "major",
        "base": "jami",
        "offset": -1,
        "plain": "재치",
        "keyword": "빠른 생각과 변통"
      },
      {
        "id": "taeyang",
        "korean": "태양",
        "hanja": "太陽",
        "kind": "major",
        "base": "jami",
        "offset": -3,
        "plain": "햇빛",
        "keyword": "앞에서 비춤"
      },
      {
        "id": "mugok",
        "korean": "무곡",
        "hanja": "武曲",
        "kind": "major",
        "base": "jami",
        "offset": -4,
        "plain": "결단",
        "keyword": "굳센 결단과 재물"
      },
      {
        "id": "cheondong",
        "korean": "천동",
        "hanja": "天同",
        "kind": "major",
        "base": "jami",
        "offset": -5,
        "plain": "평온",
        "keyword": "온화함과 편안함"
      },
      {
        "id": "yeomjeong",
        "korean": "염정",
        "hanja": "廉貞",
        "kind": "major",
        "base": "jami",
        "offset": -8,
        "plain": "열정",
        "keyword": "거침없는 기세"
      },
      {
        "id": "cheonbu",
        "korean": "천부",
        "hanja": "天府",
        "kind": "major",
        "base": "cheonbu",
        "offset": 0,
        "plain": "살림",
        "keyword": "넉넉함과 살림"
      },
      {
        "id": "taeeum",
        "korean": "태음",
        "hanja": "太陰",
        "kind": "major",
        "base": "cheonbu",
        "offset": 1,
        "plain": "달빛",
        "keyword": "고움과 살뜰함"
      },
      {
        "id": "tamrang",
        "korean": "탐랑",
        "hanja": "貪狼",
        "kind": "major",
        "base": "cheonbu",
        "offset": 2,
        "plain": "호기심",
        "keyword": "많은 관심과 욕심"
      },
      {
        "id": "geomun",
        "korean": "거문",
        "hanja": "巨門",
        "kind": "major",
        "base": "cheonbu",
        "offset": 3,
        "plain": "말솜씨",
        "keyword": "말과 따지는 힘"
      },
      {
        "id": "cheonsang",
        "korean": "천상",
        "hanja": "天相",
        "kind": "major",
        "base": "cheonbu",
        "offset": 4,
        "plain": "정직",
        "keyword": "정직함과 도움"
      },
      {
        "id": "cheonryang",
        "korean": "천량",
        "hanja": "天梁",
        "kind": "major",
        "base": "cheonbu",
        "offset": 5,
        "plain": "보살핌",
        "keyword": "곧음과 감싸 줌"
      },
      {
        "id": "chilsal",
        "korean": "칠살",
        "hanja": "七殺",
        "kind": "major",
        "base": "cheonbu",
        "offset": 6,
        "plain": "용기",
        "keyword": "앞장서는 기운"
      },
      {
        "id": "pagun",
        "korean": "파군",
        "hanja": "破軍",
        "kind": "major",
        "base": "cheonbu",
        "offset": 10,
        "plain": "돌파",
        "keyword": "세게 밀고 나감"
      },
      {
        "id": "munchang",
        "korean": "문창",
        "hanja": "文昌",
        "kind": "minor",
        "base": "hour",
        "start": "戌",
        "offset": -1,
        "plain": "배움",
        "keyword": "배움"
      },
      {
        "id": "mungok",
        "korean": "문곡",
        "hanja": "文曲",
        "kind": "minor",
        "base": "hour",
        "start": "辰",
        "offset": 1,
        "plain": "글재주",
        "keyword": "글재주"
      },
      {
        "id": "jwabo",
        "korean": "좌보",
        "hanja": "左輔",
        "kind": "minor",
        "base": "month",
        "start": "辰",
        "offset": 1,
        "plain": "도움",
        "keyword": "너그러운 도움"
      },
      {
        "id": "ubil",
        "korean": "우필",
        "hanja": "右弼",
        "kind": "minor",
        "base": "month",
        "start": "戌",
        "offset": -1,
        "plain": "뒷바라지",
        "keyword": "글을 아끼는 도움"
      },
      {
        "id": "nokjon",
        "korean": "녹존",
        "hanja": "祿存",
        "kind": "minor",
        "base": "nokjon",
        "offset": 0,
        "plain": "곳간",
        "keyword": "재물과 보살핌"
      },
      {
        "id": "gyeongyang",
        "korean": "경양",
        "hanja": "擎羊",
        "kind": "minor",
        "base": "nokjon",
        "offset": 1,
        "plain": "부딪침",
        "keyword": "굳세고 거침"
      },
      {
        "id": "tara",
        "korean": "타라",
        "hanja": "陀羅",
        "kind": "minor",
        "base": "nokjon",
        "offset": -1,
        "plain": "속앓이",
        "keyword": "속으로 앓음"
      },
      {
        "id": "cheonma",
        "korean": "천마",
        "hanja": "天馬",
        "kind": "minor",
        "base": "yeokma",
        "offset": 0,
        "plain": "발걸음",
        "keyword": "옮겨 다님"
      },
      {
        "id": "jigeop",
        "korean": "지겁",
        "hanja": "地劫",
        "kind": "minor",
        "base": "hour",
        "start": "亥",
        "offset": 1,
        "plain": "빈틈",
        "keyword": "새어 나감"
      },
      {
        "id": "cheongong",
        "korean": "천공",
        "hanja": "天空",
        "kind": "minor",
        "base": "hour",
        "start": "亥",
        "offset": -1,
        "plain": "뜬구름",
        "keyword": "비어 있음"
      },
      {
        "id": "cheongoe",
        "korean": "천괴",
        "hanja": "天魁",
        "kind": "minor",
        "base": "goe",
        "offset": 0,
        "plain": "길잡이",
        "keyword": "앞에서 끌어 주는 사람"
      },
      {
        "id": "cheonwol",
        "korean": "천월",
        "hanja": "天鉞",
        "kind": "minor",
        "base": "wol",
        "offset": 0,
        "plain": "뒷받침",
        "keyword": "뒤에서 밀어 주는 사람"
      },
      {
        "id": "hwaseong",
        "korean": "화성",
        "hanja": "火星",
        "kind": "minor",
        "base": "fire",
        "offset": 0,
        "plain": "불꽃",
        "keyword": "불같이 급함"
      },
      {
        "id": "yeongseong",
        "korean": "영성",
        "hanja": "鈴星",
        "kind": "minor",
        "base": "bell",
        "offset": 0,
        "plain": "불씨",
        "keyword": "속에서 타는 불"
      }
    ],
    "sources": [
      {
        "id": "DV-D59",
        "locator": "卷二 「安南北斗諸星訣」 · 「安祿存星訣」 · 「安文昌文曲星訣」 · 「安左輔右弼星訣」 · 「安天空地劫訣」 · 「安天魁天鉞訣」 · 「安火鈴二星訣」"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "ziwei-year-branches",
    "variant": "default",
    "title": "자미두수 연지",
    "description": "fire와 bell은 子시에 화성과 영성이 드는 자리다. 태어난 시만큼 나아간다. minor는 한 살의 소한이 머무는 자리다. 남자는 나아가고 여자는 물러난다.",
    "rows": [
      {
        "branch": "子",
        "fire": "寅",
        "bell": "戌",
        "minor": "戌"
      },
      {
        "branch": "丑",
        "fire": "卯",
        "bell": "戌",
        "minor": "未"
      },
      {
        "branch": "寅",
        "fire": "丑",
        "bell": "卯",
        "minor": "辰"
      },
      {
        "branch": "卯",
        "fire": "酉",
        "bell": "戌",
        "minor": "丑"
      },
      {
        "branch": "辰",
        "fire": "寅",
        "bell": "戌",
        "minor": "戌"
      },
      {
        "branch": "巳",
        "fire": "卯",
        "bell": "戌",
        "minor": "未"
      },
      {
        "branch": "午",
        "fire": "丑",
        "bell": "卯",
        "minor": "辰"
      },
      {
        "branch": "未",
        "fire": "酉",
        "bell": "戌",
        "minor": "丑"
      },
      {
        "branch": "申",
        "fire": "寅",
        "bell": "戌",
        "minor": "戌"
      },
      {
        "branch": "酉",
        "fire": "卯",
        "bell": "戌",
        "minor": "未"
      },
      {
        "branch": "戌",
        "fire": "丑",
        "bell": "卯",
        "minor": "辰"
      },
      {
        "branch": "亥",
        "fire": "酉",
        "bell": "戌",
        "minor": "丑"
      }
    ],
    "sources": [
      {
        "id": "DV-D59",
        "locator": "卷二 「安火鈴二星訣」 · 「安小限訣」"
      },
      {
        "id": "DV-D54",
        "locator": "ziwei-doushu 명반 120개의 火星·鈴星"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "ziwei-year-stems",
    "variant": "default",
    "title": "자미두수 연간",
    "description": "사화는 화록·화권·화과·화기 차례다. 원문은 甲만 이름을 붙여 적고 나머지는 노래의 차례를 따른다. 戊·庚·壬은 책마다 다르며 여기서는 이 책을 따른다. goe와 wol은 천괴와 천월의 자리다. 이 책의 丙丁 줄은 「狗」(戌)로 적혔으나, 같은 노래를 적은 다른 책(DV-D66)과 다른 프로그램(DV-D54)이 모두 酉라서 酉로 고쳐 쓴다(T14.6).",
    "rows": [
      {
        "stem": "甲",
        "nokjon": "寅",
        "goe": "丑",
        "wol": "未",
        "transforms": [
          "yeomjeong",
          "pagun",
          "mugok",
          "taeyang"
        ]
      },
      {
        "stem": "乙",
        "nokjon": "卯",
        "goe": "子",
        "wol": "申",
        "transforms": [
          "cheongi",
          "cheonryang",
          "jami",
          "taeeum"
        ]
      },
      {
        "stem": "丙",
        "nokjon": "巳",
        "goe": "亥",
        "wol": "酉",
        "transforms": [
          "cheondong",
          "cheongi",
          "munchang",
          "yeomjeong"
        ]
      },
      {
        "stem": "丁",
        "nokjon": "午",
        "goe": "亥",
        "wol": "酉",
        "transforms": [
          "taeeum",
          "cheondong",
          "cheongi",
          "geomun"
        ]
      },
      {
        "stem": "戊",
        "nokjon": "巳",
        "goe": "丑",
        "wol": "未",
        "transforms": [
          "tamrang",
          "taeeum",
          "ubil",
          "cheongi"
        ]
      },
      {
        "stem": "己",
        "nokjon": "午",
        "goe": "子",
        "wol": "申",
        "transforms": [
          "mugok",
          "tamrang",
          "cheonryang",
          "mungok"
        ]
      },
      {
        "stem": "庚",
        "nokjon": "申",
        "goe": "丑",
        "wol": "未",
        "transforms": [
          "taeyang",
          "mugok",
          "taeeum",
          "cheondong"
        ]
      },
      {
        "stem": "辛",
        "nokjon": "酉",
        "goe": "午",
        "wol": "寅",
        "transforms": [
          "geomun",
          "taeyang",
          "mungok",
          "munchang"
        ]
      },
      {
        "stem": "壬",
        "nokjon": "亥",
        "goe": "卯",
        "wol": "巳",
        "transforms": [
          "cheonryang",
          "jami",
          "cheonbu",
          "mugok"
        ]
      },
      {
        "stem": "癸",
        "nokjon": "子",
        "goe": "卯",
        "wol": "巳",
        "transforms": [
          "pagun",
          "geomun",
          "taeeum",
          "tamrang"
        ]
      }
    ],
    "sources": [
      {
        "id": "DV-D59",
        "locator": "卷二 「安祿存星訣」 · 「安祿權科忌四星變化訣」 · 「安天魁天鉞訣」"
      },
      {
        "id": "DV-D66",
        "locator": "卷七 天乙貴人"
      },
      {
        "id": "DV-D54",
        "locator": "ziwei-doushu 명반 120개의 天魁·天鉞"
      }
    ],
    "references": []
  }
];
