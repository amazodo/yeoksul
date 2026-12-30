// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const QIMEN_TABLES: TableDocument[] = [
  {
    "kind": "table",
    "id": "qimen-doors",
    "variant": "default",
    "title": "여덟 문",
    "description": "palace는 본디 자리(낙서의 수), good은 세 길문(開·休·生)인지다. 문마다 맞는 일은 책의 「八門所主」를 따랐고 죽음과 형벌, 싸움의 말은 살림의 말로 바꾸거나 옮기지 않았다. plain은 이 서비스가 붙인 쉬운 이름이다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "rest",
        "korean": "휴문",
        "hanja": "休門",
        "palace": 1,
        "element": "water",
        "plain": "쉬는 문",
        "good": true,
        "score": 80,
        "text": "사람 사이가 부드러워지는 쪽이에요. 인사와 부탁이 편하게 풀려요."
      },
      {
        "id": "life",
        "korean": "생문",
        "hanja": "生門",
        "palace": 8,
        "element": "earth",
        "plain": "살리는 문",
        "good": true,
        "score": 80,
        "text": "무엇이든 자라나는 쪽이에요. 들인 힘이 눈에 보이게 돌아와요."
      },
      {
        "id": "harm",
        "korean": "상문",
        "hanja": "傷門",
        "palace": 3,
        "element": "wood",
        "plain": "맞붙는 문",
        "good": false,
        "score": 42,
        "text": "서로 세게 맞붙는 쪽이에요. 말이 거칠어지기 쉬우니 꼭 가야 한다면 용건만 짧게 전하세요."
      },
      {
        "id": "block",
        "korean": "두문",
        "hanja": "杜門",
        "palace": 4,
        "element": "wood",
        "plain": "가리는 문",
        "good": false,
        "score": 52,
        "text": "조용히 가려지는 쪽이에요. 드러내야 하는 일에는 답답하고, 눈에 띄지 않는 일에는 편해요."
      },
      {
        "id": "light",
        "korean": "경문",
        "hanja": "景門",
        "palace": 9,
        "element": "fire",
        "plain": "빛나는 문",
        "good": false,
        "score": 64,
        "text": "환하게 드러나는 쪽이에요. 글과 말에는 좋고, 실속을 챙기는 일에는 들뜨기 쉬워요."
      },
      {
        "id": "still",
        "korean": "사문",
        "hanja": "死門",
        "palace": 2,
        "element": "earth",
        "plain": "멈춘 문",
        "good": false,
        "score": 28,
        "text": "움직임이 멎는 쪽이에요. 마무리하고 정리하는 일이 아니면 다른 쪽이 나아요."
      },
      {
        "id": "fright",
        "korean": "경문",
        "hanja": "驚門",
        "palace": 7,
        "element": "metal",
        "plain": "놀라는 문",
        "good": false,
        "score": 36,
        "text": "뜻밖의 말에 놀라기 쉬운 쪽이에요. 약속과 서류를 한 번 더 확인하고 나서세요."
      },
      {
        "id": "open",
        "korean": "개문",
        "hanja": "開門",
        "palace": 6,
        "element": "metal",
        "plain": "열린 문",
        "good": true,
        "score": 82,
        "text": "길이 시원하게 열리는 쪽이에요. 새로 시작하고 멀리 나가는 일에 힘을 받아요."
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『奇門遁甲統宗』 八門所主 · 『遁甲演義』 卷一 「烟波釣叟賦」 八門若遇開休生"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "qimen-hours",
    "variant": "default",
    "title": "때 전체에 걸리는 것",
    "description": "伏吟은 별이나 문이 모두 본디 자리에, 反吟은 모두 맞은편에 있는 때다. 五不遇時는 시의 천간이 날의 천간을 같은 음양으로 이기는 때, 時干入墓는 책이 꼽은 다섯 시(戊戌·壬辰·丙戌·癸未·丁丑)다. 여덟 쪽의 점수에서 함께 뺀다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "still",
        "korean": "복음",
        "hanja": "伏吟",
        "score": -12,
        "title": "제자리에 멈춘 때예요",
        "text": "판이 움직이지 않는 때라 새로 나서기보다 하던 일을 마저 하는 편이 좋아요."
      },
      {
        "id": "turned",
        "korean": "반음",
        "hanja": "反吟",
        "score": -12,
        "title": "되돌아오기 쉬운 때예요",
        "text": "정한 일이 뒤집히기 쉬우니 약속을 한 번 더 확인하고 나서세요."
      },
      {
        "id": "clash",
        "korean": "오불우시",
        "hanja": "五不遇時",
        "score": -10,
        "title": "때와 날이 부딪쳐요",
        "text": "손발이 어긋나기 쉬우니 중요한 일은 앞뒤의 다른 때로 옮기세요."
      },
      {
        "id": "tomb",
        "korean": "시간입묘",
        "hanja": "時干入墓",
        "score": -6,
        "title": "힘이 안으로 들어가는 때예요",
        "text": "크게 벌이지 말고 가볍게 다녀오는 정도가 좋아요."
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『遁甲演義』 卷一 「烟波釣叟賦」 伏吟·反吟·時干入墓 · 卷二 五不遇"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "qimen-pairs",
    "variant": "default",
    "title": "겹친 천간의 모양",
    "description": "sky는 하늘 판의 천간, ground는 땅 판의 천간이다. 甲은 甲子를 숨긴 戊로 보았다. 좋은 모양 둘과 막히는 모양 여덟을 골랐고, 병과 죽음의 말은 옮기지 않았다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "return",
        "sky": "戊",
        "ground": [
          "丙"
        ],
        "korean": "청룡반수",
        "hanja": "靑龍返首",
        "score": 10,
        "text": "하는 말이 밝게 통해서 부탁과 제안이 잘 받아들여져요."
      },
      {
        "id": "nest",
        "sky": "丙",
        "ground": [
          "戊"
        ],
        "korean": "비조질혈",
        "hanja": "飛鳥跌穴",
        "score": 10,
        "text": "애쓴 것보다 쉽게 이루어지고, 바라던 답이 저절로 찾아와요."
      },
      {
        "id": "flee",
        "sky": "乙",
        "ground": [
          "辛"
        ],
        "korean": "청룡도주",
        "hanja": "靑龍逃走",
        "score": -8,
        "text": "공들인 것이 빠져나가기 쉬우니 돈과 계약은 다음으로 미루세요."
      },
      {
        "id": "wild",
        "sky": "辛",
        "ground": [
          "乙"
        ],
        "korean": "백호창광",
        "hanja": "白虎猖狂",
        "score": -8,
        "text": "서두르다 돈과 물건을 잃기 쉬우니 큰 지출은 참으세요."
      },
      {
        "id": "twist",
        "sky": "癸",
        "ground": [
          "丁"
        ],
        "korean": "등사요교",
        "hanja": "螣蛇夭矯",
        "score": -6,
        "text": "일이 꼬이고 답이 늦어지기 쉬우니 넉넉히 기다리세요."
      },
      {
        "id": "sink",
        "sky": "丁",
        "ground": [
          "癸"
        ],
        "korean": "주작투강",
        "hanja": "朱雀投江",
        "score": -6,
        "text": "보낸 글과 연락이 닿지 않기 쉬우니 받았는지 꼭 확인하세요."
      },
      {
        "id": "wall",
        "sky": "庚",
        "ground": [
          "癸"
        ],
        "korean": "대격",
        "hanja": "大格",
        "score": -8,
        "text": "큰 벽을 만난 듯 막히기 쉬우니 다른 길을 하나 더 준비하세요."
      },
      {
        "id": "scold",
        "sky": "庚",
        "ground": [
          "己"
        ],
        "korean": "형격",
        "hanja": "刑格",
        "score": -8,
        "text": "맞서면 다치기 쉬우니 따지는 말은 접어 두세요."
      },
      {
        "id": "narrow",
        "sky": "庚",
        "ground": [
          "壬"
        ],
        "korean": "소격",
        "hanja": "小格",
        "score": -6,
        "text": "잔걸림이 이어지기 쉬우니 시간을 넉넉히 잡으세요."
      },
      {
        "id": "press",
        "sky": "庚",
        "ground": [
          "乙",
          "丙",
          "丁"
        ],
        "korean": "경가삼기",
        "hanja": "庚加三奇",
        "score": -6,
        "text": "도와주려던 손길이 막히기 쉬우니 남의 말만 믿고 움직이지 마세요."
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『奇門遁甲統宗』 卷一 「奇門秘訣總賦」 甲加丙·丙加甲·乙遇辛·辛遇乙·癸見丁·丁見癸 · 庚加癸兮為大格 · 六庚愼勿加三奇"
      },
      {
        "id": "DV-D103",
        "locator": "朱雀投江·白虎猖狂·庚加癸 풀이"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "qimen-purposes",
    "variant": "default",
    "title": "할 일마다 찾는 문",
    "description": "노래의 짝을 따랐다: 재물은 生, 먼 길은 開, 사람을 뵙는 일은 休, 숨는 일은 杜, 빚을 받는 일은 傷, 술자리는 景이고, 「八門所主」는 글을 올리고 어진 이를 부르는 일을 景, 벼슬과 응시를 開에 둔다. 死와 驚에 맞는 일은 묻지 않는다. 문장은 이 서비스가 쓴 것이다.",
    "rows": [
      {
        "id": "work",
        "label": "일·면접",
        "door": "open",
        "text": "일과 자리를 얻으러 가기에 가장 좋은 쪽이에요. 앞길이 열려 있어서 준비한 것이 그대로 보여요.",
        "tip": "약속보다 십 분 먼저 닿게 나서고, 꼭 전할 한 문장을 가는 길에 되뇌어 보세요."
      },
      {
        "id": "meet",
        "label": "만남·부탁",
        "door": "rest",
        "text": "사람을 만나기에 가장 좋은 쪽이에요. 어려운 말도 부드럽게 오가요.",
        "tip": "만날 곳을 이쪽으로 잡고, 부탁보다 안부를 먼저 꺼내 보세요."
      },
      {
        "id": "money",
        "label": "장사·살림",
        "door": "life",
        "text": "재물을 구하러 가기에 가장 좋은 쪽이에요. 들인 힘만큼 남는 것이 생겨요.",
        "tip": "그 자리에서 바로 정하지 말고 숫자를 적어 와서 하루 뒤에 답하세요."
      },
      {
        "id": "show",
        "label": "시험·발표",
        "door": "light",
        "text": "실력을 드러내기에 가장 좋은 쪽이에요. 글과 말이 또렷하게 빛나요.",
        "tip": "첫 문장을 소리 내어 세 번 읽고 나서세요."
      },
      {
        "id": "travel",
        "label": "먼 길",
        "door": "open",
        "text": "멀리 나서기에 가장 좋은 쪽이에요. 가는 길이 막히지 않고 시원해요.",
        "tip": "첫 쉼터를 이쪽으로 잡고, 짐은 전날 밤에 싸 두세요."
      },
      {
        "id": "collect",
        "label": "받을 것 받기",
        "door": "harm",
        "text": "받을 것을 받으러 가기에 맞는 쪽이에요. 밀어붙이는 힘이 실리니 숫자와 날짜를 또렷하게 말하세요.",
        "tip": "받을 금액과 날짜를 종이 한 장에 적어 가서 그것만 이야기하세요."
      },
      {
        "id": "retreat",
        "label": "혼자 쉬기",
        "door": "block",
        "text": "방해받지 않고 쉬기에 가장 좋은 쪽이에요. 연락을 잠시 꺼 두면 더 좋아요.",
        "tip": "이쪽에 있는 공원이나 찻집에서 한 시간만 전화를 꺼 두세요."
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『奇門遁甲統宗』 論八門執事歌 · 八門所主"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "qimen-spirits",
    "variant": "default",
    "title": "여덟 신",
    "description": "차례는 直符에서 시작해 양둔은 시계 방향, 음둔은 거꾸로 돈다. 군사의 말(적을 치고 숨는 법)은 오늘의 말로 바꾸었다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "chief",
        "korean": "직부",
        "hanja": "直符",
        "score": 6,
        "text": "가장 높은 기운이 지켜 주는 쪽이라 급한 일에도 든든해요."
      },
      {
        "id": "snake",
        "korean": "등사",
        "hanja": "螣蛇",
        "score": -4,
        "text": "말이 부풀거나 엇갈리기 쉬우니 들은 말은 한 번 더 확인하세요."
      },
      {
        "id": "moon",
        "korean": "태음",
        "hanja": "太陰",
        "score": 4,
        "text": "조용히 도와주는 사람이 있어요. 속마음은 작은 목소리로 꺼내세요."
      },
      {
        "id": "union",
        "korean": "육합",
        "hanja": "六合",
        "score": 4,
        "text": "사람을 이어 주는 기운이 있어서 소개와 약속에 힘을 받아요."
      },
      {
        "id": "tiger",
        "korean": "백호",
        "hanja": "白虎",
        "score": -6,
        "text": "서두르다 부딪히기 쉬우니 걸음과 말을 한 박자 늦추세요."
      },
      {
        "id": "dark",
        "korean": "현무",
        "hanja": "玄武",
        "score": -5,
        "text": "놓치거나 잃어버리는 것이 생기기 쉬우니 지갑과 서류를 챙기세요."
      },
      {
        "id": "ground",
        "korean": "구지",
        "hanja": "九地",
        "score": 3,
        "text": "서두르지 않고 천천히 다지는 일에 힘이 붙어요."
      },
      {
        "id": "sky",
        "korean": "구천",
        "hanja": "九天",
        "score": 4,
        "text": "크게 알리고 먼저 나서는 일에 힘이 붙어요."
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『遁甲演義』 卷三 天乙直符吉凶神說 · 卷二 陽遁一局과 陰遁九局의 丙寅時"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "qimen-stars",
    "variant": "default",
    "title": "아홉 별",
    "description": "palace는 본디 자리다. 輔·禽·心을 대길, 沖·任을 소길, 蓬·芮를 대흉, 英·柱를 소흉이라 한 차례를 더하고 빼는 점수로 옮겼다. 가운데의 天禽은 언제나 天芮와 함께 움직인다. 점수의 크기는 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "bong",
        "korean": "천봉",
        "hanja": "天蓬",
        "palace": 1,
        "score": -4
      },
      {
        "id": "ye",
        "korean": "천예",
        "hanja": "天芮",
        "palace": 2,
        "score": -4
      },
      {
        "id": "chung",
        "korean": "천충",
        "hanja": "天沖",
        "palace": 3,
        "score": 2
      },
      {
        "id": "bo",
        "korean": "천보",
        "hanja": "天輔",
        "palace": 4,
        "score": 4
      },
      {
        "id": "geum",
        "korean": "천금",
        "hanja": "天禽",
        "palace": 5,
        "score": 4
      },
      {
        "id": "sim",
        "korean": "천심",
        "hanja": "天心",
        "palace": 6,
        "score": 4
      },
      {
        "id": "ju",
        "korean": "천주",
        "hanja": "天柱",
        "palace": 7,
        "score": -2
      },
      {
        "id": "im",
        "korean": "천임",
        "hanja": "天任",
        "palace": 8,
        "score": 2
      },
      {
        "id": "yeong",
        "korean": "천영",
        "hanja": "天英",
        "palace": 9,
        "score": -2
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『奇門遁甲統宗』 輔禽心星為大吉 · 『遁甲演義』 卷一 「烟波釣叟賦」"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "qimen-terms",
    "variant": "default",
    "title": "절기마다의 국수",
    "description": "forward는 양둔(동지~망종)인지, upper·middle·lower는 상원·중원·하원의 국수다. 두 책의 표가 스물네 절기 모두 같다. 원은 다섯 날마다 바뀌고, 甲이나 己로 시작하는 첫날의 지지가 子午卯酉면 상원, 寅申巳亥면 중원, 辰戌丑未면 하원이다.",
    "rows": [
      {
        "id": "ipchun",
        "korean": "입춘",
        "forward": true,
        "upper": 8,
        "middle": 5,
        "lower": 2
      },
      {
        "id": "usu",
        "korean": "우수",
        "forward": true,
        "upper": 9,
        "middle": 6,
        "lower": 3
      },
      {
        "id": "gyeongchip",
        "korean": "경칩",
        "forward": true,
        "upper": 1,
        "middle": 7,
        "lower": 4
      },
      {
        "id": "chunbun",
        "korean": "춘분",
        "forward": true,
        "upper": 3,
        "middle": 9,
        "lower": 6
      },
      {
        "id": "cheongmyeong",
        "korean": "청명",
        "forward": true,
        "upper": 4,
        "middle": 1,
        "lower": 7
      },
      {
        "id": "gogu",
        "korean": "곡우",
        "forward": true,
        "upper": 5,
        "middle": 2,
        "lower": 8
      },
      {
        "id": "ipha",
        "korean": "입하",
        "forward": true,
        "upper": 4,
        "middle": 1,
        "lower": 7
      },
      {
        "id": "soman",
        "korean": "소만",
        "forward": true,
        "upper": 5,
        "middle": 2,
        "lower": 8
      },
      {
        "id": "mangjong",
        "korean": "망종",
        "forward": true,
        "upper": 6,
        "middle": 3,
        "lower": 9
      },
      {
        "id": "haji",
        "korean": "하지",
        "forward": false,
        "upper": 9,
        "middle": 3,
        "lower": 6
      },
      {
        "id": "soseo",
        "korean": "소서",
        "forward": false,
        "upper": 8,
        "middle": 2,
        "lower": 5
      },
      {
        "id": "daeseo",
        "korean": "대서",
        "forward": false,
        "upper": 7,
        "middle": 1,
        "lower": 4
      },
      {
        "id": "ipchu",
        "korean": "입추",
        "forward": false,
        "upper": 2,
        "middle": 5,
        "lower": 8
      },
      {
        "id": "cheoseo",
        "korean": "처서",
        "forward": false,
        "upper": 1,
        "middle": 4,
        "lower": 7
      },
      {
        "id": "baengno",
        "korean": "백로",
        "forward": false,
        "upper": 9,
        "middle": 3,
        "lower": 6
      },
      {
        "id": "chubun",
        "korean": "추분",
        "forward": false,
        "upper": 7,
        "middle": 1,
        "lower": 4
      },
      {
        "id": "hallo",
        "korean": "한로",
        "forward": false,
        "upper": 6,
        "middle": 9,
        "lower": 3
      },
      {
        "id": "sanggang",
        "korean": "상강",
        "forward": false,
        "upper": 5,
        "middle": 8,
        "lower": 2
      },
      {
        "id": "ipdong",
        "korean": "입동",
        "forward": false,
        "upper": 6,
        "middle": 9,
        "lower": 3
      },
      {
        "id": "soseol",
        "korean": "소설",
        "forward": false,
        "upper": 5,
        "middle": 8,
        "lower": 2
      },
      {
        "id": "daeseol",
        "korean": "대설",
        "forward": false,
        "upper": 4,
        "middle": 7,
        "lower": 1
      },
      {
        "id": "dongji",
        "korean": "동지",
        "forward": true,
        "upper": 1,
        "middle": 7,
        "lower": 4
      },
      {
        "id": "sohan",
        "korean": "소한",
        "forward": true,
        "upper": 2,
        "middle": 8,
        "lower": 5
      },
      {
        "id": "daehan",
        "korean": "대한",
        "forward": true,
        "upper": 3,
        "middle": 9,
        "lower": 6
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『奇門遁甲統宗』 陰陽二遁順逆起例"
      },
      {
        "id": "DV-D103",
        "locator": "절기마다의 국수"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "qimen-wonders",
    "variant": "default",
    "title": "세 기(三奇)",
    "description": "하늘 판에서 이 천간이 놓인 쪽에 힘이 실린다. tombs는 힘을 쓰지 못하는 자리(三奇入墓)다. 乙은 책에 따라 坤이라고도 하고 乾이라고도 해서 둘 다 넣었다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "sun",
        "stem": "乙",
        "korean": "일기",
        "hanja": "日奇",
        "tombs": [
          2,
          6
        ],
        "score": 8,
        "text": "볕이 따라와 하는 일이 환하게 보여요."
      },
      {
        "id": "moon",
        "stem": "丙",
        "korean": "월기",
        "hanja": "月奇",
        "tombs": [
          6
        ],
        "score": 8,
        "text": "달빛이 따라와 어려운 고비를 수월하게 넘겨요."
      },
      {
        "id": "star",
        "stem": "丁",
        "korean": "성기",
        "hanja": "星奇",
        "tombs": [
          8
        ],
        "score": 8,
        "text": "별빛이 따라와 뜻밖의 도움이 생겨요."
      }
    ],
    "sources": [
      {
        "id": "DV-D60",
        "locator": "『遁甲演義』 卷一 三奇倘合開休生 · 卷二 三奇入墓"
      }
    ],
    "references": []
  }
];
