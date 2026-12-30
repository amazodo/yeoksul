// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const DAYPICK_TABLES: TableDocument[] = [
  {
    "kind": "table",
    "id": "day-activities",
    "variant": "default",
    "title": "할 일별 날의 까닭",
    "description": "good은 宜, avoid는 忌에 적힌 것 가운데 표로 확인한 것이다. 天願·天喜·五富·王日은 책 안에서 말이 갈려 뺐다. 大耗는 月破와, 吉期는 除日과 같은 날이라 하나로 적는다. 출산은 날을 고르는 규칙이 책에 없어 자식을 바라는 일(求嗣)의 까닭을 빌려 쓰고, 遊禍는 표로 확인하지 못해 뺐다. hours는 그 일을 흔히 하는 시각의 테두리와 부르는 말이다(T13.6). careTip·sonless·weekend·hours의 말은 이 서비스가 썼다.",
    "rows": [
      {
        "id": "marriage",
        "korean": "혼인",
        "hanja": "嫁娶",
        "good": [
          "cheondeok",
          "woldeok",
          "cheondeokhap",
          "woldeokhap",
          "cheonsa",
          "samhap",
          "yukhap",
          "bujang"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolhae",
          "wolyeom",
          "yeomdae",
          "daesi",
          "cheolli",
          "sapye",
          "sagi",
          "sagung",
          "omyo",
          "wangmang",
          "paljeon",
          "haeil"
        ],
        "hours": {
          "from": "巳",
          "to": "酉",
          "label": "예식을 올리는 때"
        },
        "careTip": "꼭 이날이어야 한다면 예식 시간을 넉넉히 잡고, 양가가 할 일을 미리 나눠 두면 마음이 편해요.",
        "sonless": "마침 손 없는 날이기도 해서 어른들도 반기실 날이에요.",
        "weekend": "주말이라 손님들이 오기에도 편해요."
      },
      {
        "id": "moving",
        "korean": "이사",
        "hanja": "般移",
        "good": [
          "cheondeok",
          "woldeok",
          "cheondeokhap",
          "woldeokhap",
          "cheonsa",
          "woleun",
          "sasang",
          "sideok",
          "minil",
          "yeokma",
          "cheonma",
          "seong",
          "gae"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolyeom",
          "daesi",
          "cheolli",
          "sapye",
          "omyo",
          "gwigi",
          "wangmang"
        ],
        "hours": {
          "from": "卯",
          "to": "申",
          "label": "첫 짐을 들이는 때"
        },
        "careTip": "이날밖에 없다면 전날 밤에 살림 한두 가지를 먼저 들여놓고, 서류와 귀중품은 직접 챙기세요.",
        "sonless": "마침 손 없는 날이라 어느 방향으로 짐을 옮겨도 걸릴 것이 없다고 봐요. 업체가 붐비니 예약은 서두르세요.",
        "weekend": "주말이라 온 식구가 함께 움직이기 좋아요."
      },
      {
        "id": "opening",
        "korean": "개업",
        "hanja": "開市",
        "good": [
          "minil",
          "man",
          "seong",
          "gae"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolhae",
          "wolyeom",
          "daesi",
          "cheolli",
          "somo",
          "samo",
          "sapye",
          "sagung",
          "omyo",
          "gugong"
        ],
        "hours": {
          "from": "辰",
          "to": "申",
          "label": "문을 여는 때"
        },
        "careTip": "이미 정했다면 이날은 가까운 손님만 모시는 시범 영업으로 하고, 정식 인사는 더 좋은 날로 잡아도 좋아요.",
        "sonless": "마침 손 없는 날이라 간판을 어느 쪽에 걸어도 방해가 없다고 봐요."
      },
      {
        "id": "contract",
        "korean": "계약",
        "hanja": "立券交易",
        "good": [
          "minil",
          "samhap",
          "man",
          "yukhap",
          "ohap"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolhae",
          "wolyeom",
          "daesi",
          "cheolli",
          "somo",
          "samo",
          "sapye",
          "sagung",
          "omyo",
          "gugong",
          "ori"
        ],
        "hours": {
          "from": "巳",
          "to": "酉",
          "label": "도장을 찍는 때"
        },
        "careTip": "이날 도장을 찍어야 한다면 계약서를 소리 내어 한 번 더 읽고, 금액과 특약을 꼭 다시 확인하세요.",
        "weekend": "주말이라 은행과 관공서가 쉬니, 확인할 서류는 전날 챙겨 두세요."
      },
      {
        "id": "travel",
        "korean": "먼 길",
        "hanja": "出行",
        "good": [
          "cheondeok",
          "woldeok",
          "cheondeokhap",
          "woldeokhap",
          "cheonsa",
          "woleun",
          "sasang",
          "sideok",
          "yeokma",
          "cheonma",
          "geon",
          "je",
          "gae"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolyeom",
          "daesi",
          "cheolli",
          "cheonjeok",
          "sapye",
          "omyo",
          "wangmang",
          "sail"
        ],
        "hours": {
          "from": "卯",
          "to": "酉",
          "label": "길을 나서는 때"
        },
        "careTip": "이날 떠나야 한다면 출발을 조금 앞당기고, 예약과 신분증은 전날 확인해 두세요.",
        "weekend": "주말이라 길이 붐빌 수 있으니 일찍 나서면 좋아요."
      },
      {
        "id": "birth",
        "korean": "출산",
        "hanja": "求嗣",
        "good": [
          "cheondeok",
          "woldeok",
          "cheondeokhap",
          "woldeokhap",
          "ikhu",
          "sokse",
          "cheonsa",
          "woleun",
          "sasang",
          "sideok",
          "gae"
        ],
        "avoid": [
          "wolpa",
          "geon",
          "pyeong",
          "su",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolhae",
          "wolyeom",
          "daesi",
          "cheolli",
          "sapye"
        ],
        "careTip": "이날로 정해졌다면 날은 걱정하지 말고 마음 편히 맞이하세요. 아기와 산모에게 맞는 날이 가장 좋은 날이에요."
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷十一 「用事」 嫁娶 · 般移 · 開市 · 立券交易 · 行幸遣使 · 求嗣"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-directions",
    "variant": "default",
    "title": "해와 날의 방향",
    "description": "years는 해의 지지(子부터), lunarDays는 음력 날짜의 끝자리(1일부터 10일까지), stems는 날의 천간(甲부터)마다 그 이름이 머무는 방향이다. 해는 입춘에 바뀐다. 손은 1·2일 동, 3·4일 남, 5·6일 서, 7·8일 북으로 보는 풀이(DV-D67)에 여덟 방위로 적은 풀이(DV-D66)의 사이 방향을 더했다. text는 이름의 뜻을 바탕으로 이 서비스가 쓴 말이다.",
    "rows": [
      {
        "id": "yearFacing",
        "korean": "세파",
        "hanja": "歲破",
        "good": false,
        "years": [
          [
            "south"
          ],
          [
            "southwest"
          ],
          [
            "southwest"
          ],
          [
            "west"
          ],
          [
            "northwest"
          ],
          [
            "northwest"
          ],
          [
            "north"
          ],
          [
            "northeast"
          ],
          [
            "northeast"
          ],
          [
            "east"
          ],
          [
            "southeast"
          ],
          [
            "southeast"
          ]
        ],
        "text": "한 해의 기운과 마주 부딪치는 쪽이라 이사에서 가장 크게 꺼려요."
      },
      {
        "id": "yearSeat",
        "korean": "태세",
        "hanja": "太歲",
        "good": false,
        "years": [
          [
            "north"
          ],
          [
            "northeast"
          ],
          [
            "northeast"
          ],
          [
            "east"
          ],
          [
            "southeast"
          ],
          [
            "southeast"
          ],
          [
            "south"
          ],
          [
            "southwest"
          ],
          [
            "southwest"
          ],
          [
            "west"
          ],
          [
            "northwest"
          ],
          [
            "northwest"
          ]
        ],
        "text": "한 해의 기운이 앉아 있는 쪽이라 건드리지 않고 비워 두는 자리로 봐요."
      },
      {
        "id": "threeSal",
        "korean": "삼살",
        "hanja": "三煞",
        "good": false,
        "years": [
          [
            "south"
          ],
          [
            "east"
          ],
          [
            "north"
          ],
          [
            "west"
          ],
          [
            "south"
          ],
          [
            "east"
          ],
          [
            "north"
          ],
          [
            "west"
          ],
          [
            "south"
          ],
          [
            "east"
          ],
          [
            "north"
          ],
          [
            "west"
          ]
        ],
        "text": "거친 기운 셋이 모이는 쪽이라 집을 옮기거나 크게 고치는 일을 미루는 자리로 봐요."
      },
      {
        "id": "general",
        "korean": "대장군",
        "hanja": "大將軍",
        "good": false,
        "years": [
          [
            "west"
          ],
          [
            "west"
          ],
          [
            "north"
          ],
          [
            "north"
          ],
          [
            "north"
          ],
          [
            "east"
          ],
          [
            "east"
          ],
          [
            "east"
          ],
          [
            "south"
          ],
          [
            "south"
          ],
          [
            "south"
          ],
          [
            "west"
          ]
        ],
        "text": "세 해 동안 장군이 지키는 쪽이라 서두르면 부딪치기 쉽다고 봐요."
      },
      {
        "id": "guest",
        "korean": "손",
        "hanja": "太白",
        "good": false,
        "lunarDays": [
          [
            "east"
          ],
          [
            "east",
            "southeast"
          ],
          [
            "south"
          ],
          [
            "south",
            "southwest"
          ],
          [
            "west"
          ],
          [
            "west",
            "northwest"
          ],
          [
            "north"
          ],
          [
            "north",
            "northeast"
          ],
          [],
          []
        ],
        "text": "이날은 가시는 쪽에 손이 와 있어요. 다른 날로 옮기면 비켜 갈 수 있어요."
      },
      {
        "id": "joy",
        "korean": "희신방",
        "hanja": "喜神方",
        "good": true,
        "stems": [
          [
            "northeast"
          ],
          [
            "northwest"
          ],
          [
            "southwest"
          ],
          [
            "south"
          ],
          [
            "southeast"
          ],
          [
            "northeast"
          ],
          [
            "northwest"
          ],
          [
            "southwest"
          ],
          [
            "south"
          ],
          [
            "southeast"
          ]
        ],
        "text": "기쁜 기운이 머무는 쪽이에요."
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷三 太歲 · 歲破 · 大將軍 · 三煞 · 奏議 太白遊方 · 卷七 喜神"
      },
      {
        "id": "DV-D67",
        "locator": "손이 날마다 머무는 방향"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-gods",
    "variant": "default",
    "title": "황도와 흑도",
    "description": "청룡에서 시작해 날의 지지마다 하나씩 돈다. 청룡이 드는 지지는 寅·申월 子, 卯·酉월 寅, 辰·戌월 辰, 巳·亥월 午, 子·午월 申, 丑·未월 戌이다. bright가 참이면 황도, 거짓이면 흑도다. 시에는 같은 규칙을 날의 지지로 쓴다(T13.6). text와 hourText는 이름의 뜻을 바탕으로 이 서비스가 쓴 말이다.",
    "rows": [
      {
        "id": "cheongnyong",
        "korean": "청룡",
        "hanja": "靑龍",
        "bright": true,
        "text": "이날의 별은 푸른 용이라 새로 시작하는 일에 힘을 실어 줘요.",
        "hourText": "새로 시작하는 일에 힘이 실리는 때예요."
      },
      {
        "id": "myeongdang",
        "korean": "명당",
        "hanja": "明堂",
        "bright": true,
        "text": "이날의 별은 볕이 드는 명당이라 귀한 사람이 도와주는 자리로 봐요.",
        "hourText": "자리가 환하게 트이는 때예요."
      },
      {
        "id": "cheonhyeong",
        "korean": "천형",
        "hanja": "天刑",
        "bright": false,
        "text": "이날의 별은 따지기를 좋아해서, 말이 길어질 일은 줄이는 편이 좋아요."
      },
      {
        "id": "jujak",
        "korean": "주작",
        "hanja": "朱雀",
        "bright": false,
        "text": "이날의 별은 말이 많은 붉은 새예요. 오해가 없도록 중요한 말은 글로 남겨 두세요."
      },
      {
        "id": "geumgwe",
        "korean": "금궤",
        "hanja": "金匱",
        "bright": true,
        "text": "이날의 별은 황금 상자라 살림이 차곡차곡 모이는 복을 뜻해요.",
        "hourText": "살림이 불어나는 때예요."
      },
      {
        "id": "daedeok",
        "korean": "대덕",
        "hanja": "大德",
        "bright": true,
        "text": "이날의 별은 큰 덕이라 모난 일도 둥글게 풀린다고 봐요.",
        "hourText": "모난 일도 둥글게 풀리는 때예요."
      },
      {
        "id": "baekho",
        "korean": "백호",
        "hanja": "白虎",
        "bright": false,
        "text": "이날의 별은 성미 급한 흰 호랑이예요. 서두르지 말고 안전부터 챙기세요."
      },
      {
        "id": "okdang",
        "korean": "옥당",
        "hanja": "玉堂",
        "bright": true,
        "text": "이날의 별은 옥으로 지은 집이라 집안과 배움에 좋은 자리로 봐요.",
        "hourText": "집안과 배움에 좋은 때예요."
      },
      {
        "id": "cheonroe",
        "korean": "천뢰",
        "hanja": "天牢",
        "bright": false,
        "text": "이날의 별은 문이 잠긴 자리에 있어서 일이 조금 더디게 느껴질 수 있어요."
      },
      {
        "id": "hyeonmu",
        "korean": "현무",
        "hanja": "玄武",
        "bright": false,
        "text": "이날의 별은 그늘을 좋아해요. 귀중품과 약속을 한 번 더 확인하세요."
      },
      {
        "id": "samyeong",
        "korean": "사명",
        "hanja": "司命",
        "bright": true,
        "text": "이날의 별은 살림을 맡은 별이에요. 해가 떠 있는 동안 하는 일에 특히 좋다고 봐요.",
        "hourText": "살림의 기운이 넉넉한 때예요."
      },
      {
        "id": "gujin",
        "korean": "구진",
        "hanja": "勾陳",
        "bright": false,
        "text": "이날의 별은 제자리를 맴도는 별이라 바꾸기보다 지키는 일이 어울려요."
      }
    ],
    "sources": [
      {
        "id": "DV-D81",
        "locator": "2030년 12월의 날마다의 이름"
      },
      {
        "id": "DV-D80",
        "locator": "민간의 길일 — 황도일"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-hours",
    "variant": "default",
    "title": "시각의 까닭",
    "description": "stems는 날의 천간(甲부터), branches는 날의 지지(子부터), decades는 날이 든 열흘(甲子순부터)마다 그 까닭이 있는 시의 지지를 적은 것이다. only가 있으면 그 할 일에서만 본다. 시마다의 황도와 흑도는 day-gods 표를 날의 지지로 쓴다. text는 이름의 뜻을 바탕으로 이 서비스가 쓴 말이다.",
    "rows": [
      {
        "id": "cheoneul",
        "korean": "천을귀인",
        "hanja": "天乙貴人",
        "good": true,
        "stems": [
          "丑未",
          "子申",
          "亥酉",
          "亥酉",
          "丑未",
          "子申",
          "丑未",
          "寅午",
          "卯巳",
          "卯巳"
        ],
        "text": "귀한 사람이 손을 보태는 때예요."
      },
      {
        "id": "hourLok",
        "korean": "일록",
        "hanja": "日祿",
        "good": true,
        "stems": [
          "寅",
          "卯",
          "巳",
          "午",
          "巳",
          "午",
          "申",
          "酉",
          "亥",
          "子"
        ],
        "text": "들인 만큼 몫이 돌아오는 때예요."
      },
      {
        "id": "cheongwan",
        "korean": "천관귀인",
        "hanja": "天官貴人",
        "good": true,
        "stems": [
          "酉",
          "申",
          "子",
          "亥",
          "卯",
          "寅",
          "午",
          "巳",
          "丑未",
          "辰戌"
        ],
        "text": "윗사람과 관청 일이 수월한 때예요."
      },
      {
        "id": "bokseong",
        "korean": "복성귀인",
        "hanja": "福星貴人",
        "good": true,
        "stems": [
          "寅",
          "丑亥",
          "子戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯"
        ],
        "text": "작은 복이 따라붙는 때예요."
      },
      {
        "id": "huisin",
        "korean": "희신",
        "hanja": "喜神",
        "good": true,
        "stems": [
          "寅",
          "戌",
          "申",
          "午",
          "辰",
          "寅",
          "戌",
          "申",
          "午",
          "辰"
        ],
        "text": "기쁜 소식이 도는 때예요."
      },
      {
        "id": "dayUnion",
        "korean": "일합",
        "hanja": "日合",
        "good": true,
        "branches": [
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅"
        ],
        "text": "그날의 기운과 짝이 맞는 때예요."
      },
      {
        "id": "dayHorse",
        "korean": "일마",
        "hanja": "日馬",
        "good": true,
        "only": [
          "moving",
          "travel"
        ],
        "branches": [
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳"
        ],
        "text": "발걸음이 가벼운 때예요."
      },
      {
        "id": "dayClash",
        "korean": "일파",
        "hanja": "日破",
        "good": false,
        "branches": [
          "午",
          "未",
          "申",
          "酉",
          "戌",
          "亥",
          "子",
          "丑",
          "寅",
          "卯",
          "辰",
          "巳"
        ],
        "text": "그날과 정면으로 부딪치는 때예요."
      },
      {
        "id": "dayPunish",
        "korean": "일형",
        "hanja": "日刑",
        "good": false,
        "branches": [
          "卯",
          "戌",
          "巳",
          "子",
          "辰",
          "申",
          "午",
          "丑",
          "寅",
          "酉",
          "未",
          "亥"
        ],
        "text": "말에 가시가 돋기 쉬운 때예요."
      },
      {
        "id": "dayHarm",
        "korean": "일해",
        "hanja": "日害",
        "good": false,
        "branches": [
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申"
        ],
        "text": "손발이 엇갈리기 쉬운 때예요."
      },
      {
        "id": "misfit",
        "korean": "오불우",
        "hanja": "五不遇",
        "good": false,
        "stems": [
          "午",
          "巳",
          "辰",
          "卯",
          "寅",
          "丑亥",
          "子戌",
          "酉",
          "申",
          "未"
        ],
        "text": "뜻대로 풀리지 않기 쉬운 때예요."
      },
      {
        "id": "roadVoid",
        "korean": "노공",
        "hanja": "路空",
        "good": false,
        "only": [
          "moving",
          "travel"
        ],
        "stems": [
          "申酉",
          "午未",
          "辰巳",
          "寅卯",
          "子丑戌亥",
          "申酉",
          "午未",
          "辰巳",
          "寅卯",
          "子丑戌亥"
        ],
        "text": "가는 길이 막히기 쉬운 때예요."
      },
      {
        "id": "decadeVoid",
        "korean": "순공",
        "hanja": "旬空",
        "good": false,
        "only": [
          "moving",
          "travel"
        ],
        "decades": [
          "戌亥",
          "申酉",
          "午未",
          "辰巳",
          "寅卯",
          "子丑"
        ],
        "text": "헛걸음하기 쉬운 때예요."
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷七 時의 神煞 · 卷三十二 「六十日時辰定局」 · 卷三十四 「用時法」"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-officers",
    "variant": "default",
    "title": "건제십이신",
    "description": "그달의 지지(월건)와 같은 지지의 날이 建이고, 다음 날부터 除·滿·平·定·執·破·危·成·收·開·閉 차례로 돈다. text는 할 일의 까닭에 들지 않을 때 쓰는 말로, 이름의 뜻을 바탕으로 이 서비스가 썼다. 절이 드는 날은 새 달의 월건으로 세므로 앞날과 같은 이름이 한 번 더 온다(交節則疊兩值日).",
    "rows": [
      {
        "id": "geon",
        "korean": "건",
        "hanja": "建",
        "text": "기운이 막 일어서는 날이라 힘은 넘치는데 서두르기 쉬워요. 일정을 조금 느슨하게 잡으면 좋아요."
      },
      {
        "id": "je",
        "korean": "제",
        "hanja": "除",
        "text": "묵은 것을 털어 내는 날이에요. 미뤄 둔 정리를 함께 끝내면 한결 홀가분해요."
      },
      {
        "id": "man",
        "korean": "만",
        "hanja": "滿",
        "text": "가득 차는 날이라 분위기가 넉넉해요. 욕심만 조금 덜면 딱 좋아요."
      },
      {
        "id": "pyeong",
        "korean": "평",
        "hanja": "平",
        "text": "판판하게 고르는 날이에요. 큰일보다 소소한 일을 하기에 좋아요."
      },
      {
        "id": "jeong",
        "korean": "정",
        "hanja": "定",
        "text": "자리가 잡히는 날이에요. 마음을 정하고 약속을 굳히기에 차분해요."
      },
      {
        "id": "jip",
        "korean": "집",
        "hanja": "執",
        "text": "꽉 붙잡는 날이에요. 새로 벌이기보다 쥐고 있던 일을 야무지게 마무리하는 쪽이 어울려요."
      },
      {
        "id": "pa",
        "korean": "파",
        "hanja": "破",
        "text": "부딪쳐 깨지는 자리라, 낡은 것을 치우는 일에나 어울려요."
      },
      {
        "id": "wi",
        "korean": "위",
        "hanja": "危",
        "text": "높은 곳에 선 듯 조심스러운 날이에요. 서두르지 말고 하나씩 확인하며 움직이면 좋아요."
      },
      {
        "id": "seong",
        "korean": "성",
        "hanja": "成",
        "text": "하던 일이 이루어지는 날이에요. 시작한 일에 매듭을 짓기 좋아요."
      },
      {
        "id": "su",
        "korean": "수",
        "hanja": "收",
        "text": "거두어들이는 날이에요. 벌이기보다 모으고 정리하는 쪽이 어울려요."
      },
      {
        "id": "gae",
        "korean": "개",
        "hanja": "開",
        "text": "문이 활짝 열리는 날이에요. 사람을 만나고 소식을 알리기 좋아요."
      },
      {
        "id": "pye",
        "korean": "폐",
        "hanja": "閉",
        "text": "문을 닫고 안을 다지는 날이에요. 조용히 준비하기에 좋아요."
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷四 「建除十二神」 正月建寅則寅為建"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-stars",
    "variant": "default",
    "title": "날의 신살",
    "description": "칸마다 그달에 해당하는 천간(stems), 지지(branches), 간지(ganji)를 이어 적는다. 빈 칸은 그달에 없다는 뜻이다. 천간과 지지를 함께 적은 것은 둘 다 맞아야 한다. 『協紀辨方書』 안에서 말이 갈리는 天願·天喜·五富·王日은 넣지 않는다.",
    "rows": [
      {
        "id": "cheondeok",
        "korean": "천덕",
        "hanja": "天德",
        "stems": [
          "丁",
          "",
          "壬",
          "辛",
          "",
          "甲",
          "癸",
          "",
          "丙",
          "乙",
          "",
          "庚"
        ]
      },
      {
        "id": "woldeok",
        "korean": "월덕",
        "hanja": "月德",
        "stems": [
          "丙",
          "甲",
          "壬",
          "庚",
          "丙",
          "甲",
          "壬",
          "庚",
          "丙",
          "甲",
          "壬",
          "庚"
        ]
      },
      {
        "id": "cheondeokhap",
        "korean": "천덕합",
        "hanja": "天德合",
        "stems": [
          "壬",
          "",
          "丁",
          "丙",
          "",
          "己",
          "戊",
          "",
          "辛",
          "庚",
          "",
          "乙"
        ]
      },
      {
        "id": "woldeokhap",
        "korean": "월덕합",
        "hanja": "月德合",
        "stems": [
          "辛",
          "己",
          "丁",
          "乙",
          "辛",
          "己",
          "丁",
          "乙",
          "辛",
          "己",
          "丁",
          "乙"
        ]
      },
      {
        "id": "cheonsa",
        "korean": "천사",
        "hanja": "天赦",
        "ganji": [
          "戊寅",
          "戊寅",
          "戊寅",
          "甲午",
          "甲午",
          "甲午",
          "戊申",
          "戊申",
          "戊申",
          "甲子",
          "甲子",
          "甲子"
        ]
      },
      {
        "id": "woleun",
        "korean": "월은",
        "hanja": "月恩",
        "stems": [
          "丙",
          "丁",
          "庚",
          "己",
          "戊",
          "辛",
          "壬",
          "癸",
          "庚",
          "乙",
          "甲",
          "辛"
        ]
      },
      {
        "id": "sasang",
        "korean": "사상",
        "hanja": "四相",
        "stems": [
          "丙丁",
          "丙丁",
          "丙丁",
          "戊己",
          "戊己",
          "戊己",
          "壬癸",
          "壬癸",
          "壬癸",
          "甲乙",
          "甲乙",
          "甲乙"
        ]
      },
      {
        "id": "sideok",
        "korean": "시덕",
        "hanja": "時德",
        "branches": [
          "午",
          "午",
          "午",
          "辰",
          "辰",
          "辰",
          "子",
          "子",
          "子",
          "寅",
          "寅",
          "寅"
        ]
      },
      {
        "id": "minil",
        "korean": "민일",
        "hanja": "民日",
        "branches": [
          "午",
          "午",
          "午",
          "酉",
          "酉",
          "酉",
          "子",
          "子",
          "子",
          "卯",
          "卯",
          "卯"
        ]
      },
      {
        "id": "yeokma",
        "korean": "역마",
        "hanja": "驛馬",
        "branches": [
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥"
        ]
      },
      {
        "id": "cheonma",
        "korean": "천마",
        "hanja": "天馬",
        "branches": [
          "午",
          "申",
          "戌",
          "子",
          "寅",
          "辰",
          "午",
          "申",
          "戌",
          "子",
          "寅",
          "辰"
        ]
      },
      {
        "id": "samhap",
        "korean": "삼합",
        "hanja": "三合",
        "branches": [
          "午戌",
          "亥未",
          "申子",
          "酉丑",
          "寅戌",
          "亥卯",
          "子辰",
          "巳丑",
          "寅午",
          "卯未",
          "申辰",
          "巳酉"
        ]
      },
      {
        "id": "yukhap",
        "korean": "육합",
        "hanja": "六合",
        "branches": [
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子"
        ]
      },
      {
        "id": "ohap",
        "korean": "오합",
        "hanja": "五合",
        "branches": [
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯"
        ]
      },
      {
        "id": "bujang",
        "korean": "음양부장",
        "hanja": "陰陽不將",
        "stems": [
          "丙丁己庚辛",
          "乙丙丁己庚",
          "甲乙丙丁己",
          "甲乙丙丁戊",
          "甲乙丙戊癸",
          "甲乙戊壬癸",
          "甲乙戊壬癸",
          "甲戊辛壬癸",
          "戊庚辛壬癸",
          "己庚辛壬癸",
          "丁己庚辛壬",
          "丙丁己庚辛"
        ],
        "branches": [
          "亥子丑寅卯",
          "戌亥子丑寅",
          "酉戌亥子丑",
          "申酉戌亥子",
          "未申酉戌亥",
          "午未申酉戌",
          "巳午未申酉",
          "辰巳午未申",
          "卯辰巳午未",
          "寅卯辰巳午",
          "丑寅卯辰巳",
          "子丑寅卯辰"
        ]
      },
      {
        "id": "wolpa",
        "korean": "월파",
        "hanja": "月破",
        "branches": [
          "申",
          "酉",
          "戌",
          "亥",
          "子",
          "丑",
          "寅",
          "卯",
          "辰",
          "巳",
          "午",
          "未"
        ]
      },
      {
        "id": "geopsal",
        "korean": "겁살",
        "hanja": "劫煞",
        "branches": [
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅"
        ]
      },
      {
        "id": "jaesal",
        "korean": "재살",
        "hanja": "災煞",
        "branches": [
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯"
        ]
      },
      {
        "id": "wolsal",
        "korean": "월살",
        "hanja": "月煞",
        "branches": [
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未",
          "辰"
        ]
      },
      {
        "id": "wolhyeong",
        "korean": "월형",
        "hanja": "月刑",
        "branches": [
          "巳",
          "子",
          "辰",
          "申",
          "午",
          "丑",
          "寅",
          "酉",
          "未",
          "亥",
          "卯",
          "戌"
        ]
      },
      {
        "id": "wolhae",
        "korean": "월해",
        "hanja": "月害",
        "branches": [
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午"
        ]
      },
      {
        "id": "wolyeom",
        "korean": "월염",
        "hanja": "月厭",
        "branches": [
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子",
          "亥"
        ]
      },
      {
        "id": "yeomdae",
        "korean": "염대",
        "hanja": "厭對",
        "branches": [
          "辰",
          "卯",
          "寅",
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳"
        ]
      },
      {
        "id": "daesi",
        "korean": "대시",
        "hanja": "大時",
        "branches": [
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午"
        ]
      },
      {
        "id": "cheolli",
        "korean": "천리",
        "hanja": "天吏",
        "branches": [
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子"
        ]
      },
      {
        "id": "somo",
        "korean": "소모",
        "hanja": "小耗",
        "branches": [
          "未",
          "申",
          "酉",
          "戌",
          "亥",
          "子",
          "丑",
          "寅",
          "卯",
          "辰",
          "巳",
          "午"
        ]
      },
      {
        "id": "samo",
        "korean": "사모",
        "hanja": "四耗",
        "ganji": [
          "壬子",
          "壬子",
          "壬子",
          "乙卯",
          "乙卯",
          "乙卯",
          "戊午",
          "戊午",
          "戊午",
          "辛酉",
          "辛酉",
          "辛酉"
        ]
      },
      {
        "id": "sapye",
        "korean": "사폐",
        "hanja": "四廢",
        "ganji": [
          "庚申辛酉",
          "庚申辛酉",
          "庚申辛酉",
          "壬子癸亥",
          "壬子癸亥",
          "壬子癸亥",
          "甲寅乙卯",
          "甲寅乙卯",
          "甲寅乙卯",
          "丙午丁巳",
          "丙午丁巳",
          "丙午丁巳"
        ]
      },
      {
        "id": "sagi",
        "korean": "사기",
        "hanja": "四忌",
        "ganji": [
          "甲子",
          "甲子",
          "甲子",
          "丙子",
          "丙子",
          "丙子",
          "庚子",
          "庚子",
          "庚子",
          "壬子",
          "壬子",
          "壬子"
        ]
      },
      {
        "id": "sagung",
        "korean": "사궁",
        "hanja": "四窮",
        "ganji": [
          "乙亥",
          "乙亥",
          "乙亥",
          "丁亥",
          "丁亥",
          "丁亥",
          "辛亥",
          "辛亥",
          "辛亥",
          "癸亥",
          "癸亥",
          "癸亥"
        ]
      },
      {
        "id": "omyo",
        "korean": "오묘",
        "hanja": "五墓",
        "ganji": [
          "乙未",
          "乙未",
          "戊辰",
          "丙戌",
          "丙戌",
          "戊辰",
          "辛丑",
          "辛丑",
          "戊辰",
          "壬辰",
          "壬辰",
          "戊辰"
        ]
      },
      {
        "id": "ori",
        "korean": "오리",
        "hanja": "五離",
        "branches": [
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉"
        ]
      },
      {
        "id": "paljeon",
        "korean": "팔전",
        "hanja": "八專",
        "ganji": [
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑"
        ]
      },
      {
        "id": "gugong",
        "korean": "구공",
        "hanja": "九空",
        "branches": [
          "辰",
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未"
        ]
      },
      {
        "id": "cheonjeok",
        "korean": "천적",
        "hanja": "天賊",
        "branches": [
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅"
        ]
      },
      {
        "id": "wangmang",
        "korean": "왕망",
        "hanja": "往亡",
        "branches": [
          "寅",
          "巳",
          "申",
          "亥",
          "卯",
          "午",
          "酉",
          "子",
          "辰",
          "未",
          "戌",
          "丑"
        ]
      },
      {
        "id": "gwigi",
        "korean": "귀기",
        "hanja": "歸忌",
        "branches": [
          "丑",
          "寅",
          "子",
          "丑",
          "寅",
          "子",
          "丑",
          "寅",
          "子",
          "丑",
          "寅",
          "子"
        ]
      },
      {
        "id": "haeil",
        "korean": "돼지날",
        "hanja": "亥日",
        "branches": [
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥"
        ]
      },
      {
        "id": "sail",
        "korean": "뱀날",
        "hanja": "巳日",
        "branches": [
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳"
        ]
      },
      {
        "id": "ikhu",
        "korean": "익후",
        "hanja": "益後",
        "branches": [
          "子",
          "午",
          "丑",
          "未",
          "寅",
          "申",
          "卯",
          "酉",
          "辰",
          "戌",
          "巳",
          "亥"
        ]
      },
      {
        "id": "sokse",
        "korean": "속세",
        "hanja": "續世",
        "branches": [
          "丑",
          "未",
          "寅",
          "申",
          "卯",
          "酉",
          "辰",
          "戌",
          "巳",
          "亥",
          "午",
          "子"
        ]
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷三~卷六 義例, 卷十一 用事"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-wishes",
    "variant": "default",
    "title": "할 일마다 좋은 까닭",
    "description": "할 일마다 day-activities의 good에 든 까닭을 하나씩 풀어 썼다. 어느 까닭이 어느 일에 좋은지는 책을 따르고, 말은 이름의 뜻을 바탕으로 이 서비스가 썼다.",
    "rows": [
      {
        "activity": "marriage",
        "item": "cheondeok",
        "text": "하늘의 덕이 내려와 머무는 날이에요. 새로 시작하는 두 사람을 위에서 감싸 준다고 봐서 예부터 혼삿날로 첫손에 꼽았어요."
      },
      {
        "activity": "marriage",
        "item": "woldeok",
        "text": "그달의 덕이 환하게 비추는 날이에요. 양가가 조금씩 양보하며 좋은 얼굴로 만나기에 알맞아요."
      },
      {
        "activity": "marriage",
        "item": "cheondeokhap",
        "text": "하늘의 덕과 손을 맞잡은 날이에요. 둘이 하나로 맺어지는 혼인의 모습과 꼭 닮았어요."
      },
      {
        "activity": "marriage",
        "item": "woldeokhap",
        "text": "달의 덕과 짝을 이룬 날이라 분위기가 부드러워요. 두 집안이 한 식구가 되는 자리에 잘 어울려요."
      },
      {
        "activity": "marriage",
        "item": "cheonsa",
        "text": "묵은 허물을 털어 주는 날이에요. 그동안 서운했던 일을 내려놓고 새 마음으로 시작하기 좋아요."
      },
      {
        "activity": "marriage",
        "item": "samhap",
        "text": "달과 날이 한편이 되어 뜻을 모으는 날이에요. 신랑 신부와 양가, 손님까지 한마음으로 어울리기 좋아요."
      },
      {
        "activity": "marriage",
        "item": "yukhap",
        "text": "달과 날이 서로 짝이 되는 날이에요. 짝을 맺는 일에 이보다 알맞은 모양이 드물어요."
      },
      {
        "activity": "marriage",
        "item": "bujang",
        "text": "음과 양이 어느 쪽으로도 기울지 않는 날이에요. 혼삿날을 잡을 때만 따로 챙겨 보던, 부부의 균형을 뜻하는 날이에요."
      },
      {
        "activity": "moving",
        "item": "cheondeok",
        "text": "하늘의 덕이 머무는 날이라 새집에 첫발을 들이는 식구를 지켜 준다고 봐요."
      },
      {
        "activity": "moving",
        "item": "woldeok",
        "text": "달의 덕이 비추는 날이에요. 집을 옮기며 어수선해진 마음도 순하게 가라앉혀 준다고 봐요."
      },
      {
        "activity": "moving",
        "item": "cheondeokhap",
        "text": "하늘의 덕과 짝을 이룬 날이라 새집과 식구가 금세 정이 든다고 봐요."
      },
      {
        "activity": "moving",
        "item": "woldeokhap",
        "text": "달의 덕과 어우러진 날이에요. 새 이웃과 인사를 나누기에도 좋아요."
      },
      {
        "activity": "moving",
        "item": "cheonsa",
        "text": "묵은 것을 풀어 주는 날이에요. 옛집의 아쉬움은 두고 가벼운 마음으로 옮기기 좋아요."
      },
      {
        "activity": "moving",
        "item": "woleun",
        "text": "달이 은혜를 베푸는 날이라 도와주는 손길이 많다고 봐요."
      },
      {
        "activity": "moving",
        "item": "sasang",
        "text": "철의 기운이 새로 난 것을 길러 주는 날이에요. 새집에 뿌리를 내리기에 알맞아요."
      },
      {
        "activity": "moving",
        "item": "sideok",
        "text": "철의 덕이 실린 날이라 집 안에 온기가 빨리 돈다고 봐요."
      },
      {
        "activity": "moving",
        "item": "minil",
        "text": "사람이 모이고 어울리는 날이에요. 식구가 함께 짐을 풀고 밥 한 끼 먹기 좋아요."
      },
      {
        "activity": "moving",
        "item": "yeokma",
        "text": "말을 타고 달리는 날이에요. 옮기고 움직이는 일에 딱 맞아서 이삿날로 반겼어요."
      },
      {
        "activity": "moving",
        "item": "cheonma",
        "text": "하늘의 말을 탄 듯 발이 가벼운 날이에요. 짐이 많아도 일이 시원시원하게 풀린다고 봐요."
      },
      {
        "activity": "moving",
        "item": "seong",
        "text": "하던 일이 이루어지는 날이에요. 짐 정리까지 깔끔하게 매듭짓기 좋아요."
      },
      {
        "activity": "moving",
        "item": "gae",
        "text": "문이 활짝 열리는 날이에요. 새집의 문을 처음 여는 일과 잘 어울려요."
      },
      {
        "activity": "opening",
        "item": "minil",
        "text": "사람이 모이는 날이에요. 손님이 드나들어야 하는 가게에는 이보다 반가운 날이 드물어요."
      },
      {
        "activity": "opening",
        "item": "man",
        "text": "가득 차는 날이에요. 진열대도 손님 자리도 꽉 차라는 바람을 담아 문을 열기 좋아요."
      },
      {
        "activity": "opening",
        "item": "seong",
        "text": "일이 이루어지는 날이에요. 오래 준비한 일을 세상에 내놓기에 알맞아요."
      },
      {
        "activity": "opening",
        "item": "gae",
        "text": "문이 활짝 열리는 날이에요. 가게 문을 처음 여는 날로 이름부터 잘 맞아요."
      },
      {
        "activity": "contract",
        "item": "minil",
        "text": "사람과 사람이 어울리는 날이라 서로 웃으며 조건을 맞추기 좋아요."
      },
      {
        "activity": "contract",
        "item": "samhap",
        "text": "달과 날이 한편이 되는 날이에요. 여러 사람이 얽힌 계약도 뜻을 모으기 쉽다고 봐요."
      },
      {
        "activity": "contract",
        "item": "man",
        "text": "가득 차는 날이에요. 빠진 조건 없이 꽉 채워 도장을 찍으라는 뜻으로 골랐어요."
      },
      {
        "activity": "contract",
        "item": "yukhap",
        "text": "달과 날이 짝이 되는 날이에요. 두 사람이 손을 맞잡는 계약과 모양이 같아요."
      },
      {
        "activity": "contract",
        "item": "ohap",
        "text": "짝이 딱 맞는 날이에요. 서로의 몫이 맞아떨어지기를 바라며 약속을 맺던 날이에요."
      },
      {
        "activity": "travel",
        "item": "cheondeok",
        "text": "하늘의 덕이 함께 가 주는 날이에요. 먼 길에도 마음이 든든하다고 봤어요."
      },
      {
        "activity": "travel",
        "item": "woldeok",
        "text": "달의 덕이 길을 비춰 주는 날이에요. 낯선 곳에서도 좋은 사람을 만난다고 봐요."
      },
      {
        "activity": "travel",
        "item": "cheondeokhap",
        "text": "하늘의 덕과 짝을 이룬 날이라 함께 가는 사람과 뜻이 잘 맞는다고 봐요."
      },
      {
        "activity": "travel",
        "item": "woldeokhap",
        "text": "달의 덕과 어우러진 날이에요. 가는 길도 돌아오는 길도 순하다고 봐요."
      },
      {
        "activity": "travel",
        "item": "cheonsa",
        "text": "묵은 것을 풀어 주는 날이에요. 답답했던 마음을 털고 떠나기 좋아요."
      },
      {
        "activity": "travel",
        "item": "woleun",
        "text": "달이 은혜를 베푸는 날이라 길에서 도와주는 손길을 만나기 쉽다고 봐요."
      },
      {
        "activity": "travel",
        "item": "sasang",
        "text": "철의 기운이 든든히 받쳐 주는 날이에요. 긴 일정을 시작할 힘이 난다고 봐요."
      },
      {
        "activity": "travel",
        "item": "sideok",
        "text": "철의 덕이 실린 날이라 날씨도 걸음도 순하기를 바라며 골랐어요."
      },
      {
        "activity": "travel",
        "item": "yeokma",
        "text": "말이 달리기 시작하는 날이에요. 길 떠나는 일이라면 이날을 가장 먼저 찾았어요."
      },
      {
        "activity": "travel",
        "item": "cheonma",
        "text": "하늘의 말을 타고 나서는 날이에요. 멀리 갈수록 힘이 붙는다고 봐요."
      },
      {
        "activity": "travel",
        "item": "geon",
        "text": "기운이 막 일어서는 날이에요. 첫걸음을 떼는 힘이 좋아서 출발하는 날로 꼽았어요."
      },
      {
        "activity": "travel",
        "item": "je",
        "text": "묵은 것을 덜어 내는 날이에요. 짐도 마음도 가볍게 하고 떠나기 좋아요."
      },
      {
        "activity": "travel",
        "item": "gae",
        "text": "길이 열리는 날이에요. 막힘없이 나아가라는 뜻으로 골랐어요."
      },
      {
        "activity": "birth",
        "item": "cheondeok",
        "text": "하늘의 덕이 내려와 머무는 날이에요. 새로 오는 아기를 위에서 보살펴 준다는 뜻이 담겨 있어요."
      },
      {
        "activity": "birth",
        "item": "woldeok",
        "text": "달의 덕이 환하게 비추는 날이에요. 마음이 따뜻한 아이이기를 바라는 뜻과 잘 어울려요."
      },
      {
        "activity": "birth",
        "item": "cheondeokhap",
        "text": "하늘의 덕과 손을 맞잡은 날이에요. 주변의 도움을 듬뿍 받기를 바라며 고르는 날이에요."
      },
      {
        "activity": "birth",
        "item": "woldeokhap",
        "text": "달의 덕과 짝을 이룬 날이에요. 온 식구가 둥글게 모여 맞이하는 모습과 닮았어요."
      },
      {
        "activity": "birth",
        "item": "ikhu",
        "text": "뒤를 이을 사람을 이롭게 한다는 이름의 날이에요. 자식을 바랄 때 따로 챙겨 보던 날이에요."
      },
      {
        "activity": "birth",
        "item": "sokse",
        "text": "대를 잇는다는 이름의 날이에요. 집안에 새 식구가 오는 일을 반기던 날이에요."
      },
      {
        "activity": "birth",
        "item": "cheonsa",
        "text": "모든 것을 너그럽게 풀어 주는 날이에요. 거리낌 없이 밝게 자라기를 바라는 마음을 담아요."
      },
      {
        "activity": "birth",
        "item": "woleun",
        "text": "달이 은혜를 베푸는 날이에요. 고마운 인연이 많기를 바라며 골랐어요."
      },
      {
        "activity": "birth",
        "item": "sasang",
        "text": "철의 기운이 새 생명을 길러 주는 날이에요. 새로 태어나는 일과 뜻이 꼭 맞아요."
      },
      {
        "activity": "birth",
        "item": "sideok",
        "text": "철의 덕이 실린 날이에요. 제철을 만난 새싹 같기를 바라는 날이에요."
      },
      {
        "activity": "birth",
        "item": "gae",
        "text": "문이 활짝 열리는 날이에요. 세상으로 나오는 첫 문과 잘 어울려요."
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷十一 「用事」 嫁娶 · 般移 · 開市 · 立券交易 · 行幸遣使 · 求嗣"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-words",
    "variant": "default",
    "title": "까닭을 부르는 말",
    "description": "headline은 그 까닭이 가장 앞설 때 하루의 제목, caution은 꺼리는 까닭일 때의 말이다. 이름과 날짜 규칙은 day-stars·day-officers 표를 따르고, 말은 이름의 뜻을 바탕으로 이 서비스가 썼다.",
    "rows": [
      {
        "item": "cheondeok",
        "headline": "하늘의 덕이 감싸는 날"
      },
      {
        "item": "woldeok",
        "headline": "달의 덕이 비추는 날"
      },
      {
        "item": "cheondeokhap",
        "headline": "하늘의 덕과 손잡은 날"
      },
      {
        "item": "woldeokhap",
        "headline": "달의 덕과 어우러진 날"
      },
      {
        "item": "cheonsa",
        "headline": "허물을 풀어 주는 날"
      },
      {
        "item": "woleun",
        "headline": "달이 은혜를 베푸는 날"
      },
      {
        "item": "sasang",
        "headline": "철의 기운이 길러 주는 날"
      },
      {
        "item": "sideok",
        "headline": "철의 덕이 실린 날"
      },
      {
        "item": "minil",
        "headline": "사람이 모이는 날"
      },
      {
        "item": "yeokma",
        "headline": "발이 가벼운 날"
      },
      {
        "item": "cheonma",
        "headline": "하늘의 말을 타는 날"
      },
      {
        "item": "samhap",
        "headline": "모두가 한편이 되는 날"
      },
      {
        "item": "yukhap",
        "headline": "둘이 짝을 이루는 날"
      },
      {
        "item": "ohap",
        "headline": "짝이 딱 맞는 날"
      },
      {
        "item": "bujang",
        "headline": "두 기운이 고르게 맞는 날"
      },
      {
        "item": "wolpa",
        "headline": "달과 정면으로 부딪치는 날",
        "caution": "달의 기운과 날의 기운이 정면으로 부딪쳐요. 날을 잡을 때 가장 먼저 피하던 날이에요."
      },
      {
        "item": "geopsal",
        "headline": "기운이 거스르는 날",
        "caution": "달의 기운을 거슬러 올라가는 날이라, 애쓴 만큼 남지 않는다고 봐서 피해 왔어요."
      },
      {
        "item": "jaesal",
        "headline": "맞바람이 부는 날",
        "caution": "맞바람을 안고 걷는 모양이라, 뜻밖의 일로 계획이 꼬이기 쉽다고 봤어요."
      },
      {
        "item": "wolsal",
        "headline": "기운이 메마른 날",
        "caution": "달의 기운이 메말라 있는 자리라, 잔치나 새 출발에는 쓰지 않던 날이에요."
      },
      {
        "item": "wolhyeong",
        "headline": "달과 서로 깎는 날",
        "caution": "달과 날이 서로를 깎는 사이예요. 별것 아닌 말도 날카롭게 들리기 쉽다고 봐요."
      },
      {
        "item": "wolhae",
        "headline": "달과 어긋나는 날",
        "caution": "달과 날이 슬그머니 어긋나는 사이라, 약속이나 전달이 엇갈리기 쉽다고 봐요."
      },
      {
        "item": "wolyeom",
        "headline": "그늘이 드리운 날",
        "caution": "달의 그늘이 드리운 날로 봐서 큰일은 비켜 잡았어요."
      },
      {
        "item": "yeomdae",
        "headline": "그늘과 마주 보는 날",
        "caution": "그늘진 자리를 마주 보고 있어서 혼삿날로는 잘 쓰지 않았어요."
      },
      {
        "item": "daesi",
        "headline": "기운이 푹 꺼지는 날",
        "caution": "달의 기운이 푹 꺼지는 자리라, 힘을 많이 쓰는 일은 버겁다고 봤어요."
      },
      {
        "item": "cheolli",
        "headline": "기운이 막다른 날",
        "caution": "기운이 막다른 골목에 닿은 모양이라, 일이 더디게 풀리기 쉽다고 봐요."
      },
      {
        "item": "somo",
        "headline": "조금씩 새는 날",
        "caution": "주머니가 조금씩 새는 날로 봤어요. 자잘한 비용을 한 번 더 살펴보세요."
      },
      {
        "item": "samo",
        "headline": "철의 기운이 닳은 날",
        "caution": "철의 기운이 닳아 없어지는 날이라, 돈이 오가는 일은 미뤄 두곤 했어요."
      },
      {
        "item": "sapye",
        "headline": "철이 힘을 못 쓰는 날",
        "caution": "그 철에 힘을 못 쓰는 기운만 모인 날이에요. 시작해도 탄력이 잘 붙지 않는다고 봤어요."
      },
      {
        "item": "sagi",
        "headline": "철마다 조심하던 날",
        "caution": "철마다 하나씩 조심하던 날이라 혼삿날로는 비켜 잡았어요."
      },
      {
        "item": "sagung",
        "headline": "철의 끝에 닿은 날",
        "caution": "철의 기운이 끝에 닿은 날이라, 살림이나 거래를 새로 여는 데는 쓰지 않았어요."
      },
      {
        "item": "omyo",
        "headline": "기운이 잠든 날",
        "caution": "기운이 창고에 들어가 잠든 날이라, 움직이는 일이 굼뜨다고 봤어요."
      },
      {
        "item": "ori",
        "headline": "흩어지는 날",
        "caution": "모였던 것이 흩어지는 날로 봐서, 약속을 맺는 일은 다른 날로 잡곤 했어요."
      },
      {
        "item": "paljeon",
        "headline": "한쪽으로 쏠린 날",
        "caution": "같은 기운끼리만 모여 한쪽으로 쏠린 날이에요. 둘이 맞춰 가는 혼사에는 잘 쓰지 않았어요."
      },
      {
        "item": "gugong",
        "headline": "비어 있는 날",
        "caution": "곳간이 비어 있는 모양이라, 들어와야 하는 일에는 쓰지 않던 날이에요."
      },
      {
        "item": "cheonjeok",
        "headline": "짐을 잘 챙겨야 하는 날",
        "caution": "물건을 잃기 쉽다고 봐서 먼 길을 삼가던 날이에요. 가방을 한 번 더 살펴보세요."
      },
      {
        "item": "wangmang",
        "headline": "나서면 멈칫하는 날",
        "caution": "나섰다가 발이 묶이기 쉽다고 봐서, 집을 떠나는 일을 삼가던 날이에요."
      },
      {
        "item": "gwigi",
        "headline": "돌아드는 걸음이 무거운 날",
        "caution": "돌아오고 들어가는 걸음이 무겁다고 봐서, 새집에 드는 날로는 피했어요."
      },
      {
        "item": "haeil",
        "headline": "혼사를 쉬던 돼지날",
        "caution": "돼지날에는 혼사를 치르지 않는다는 오랜 말이 있어요."
      },
      {
        "item": "sail",
        "headline": "먼 길을 쉬던 뱀날",
        "caution": "뱀날에는 먼 길을 나서지 않는다는 오랜 말이 있어요."
      },
      {
        "item": "ikhu",
        "headline": "뒤를 이을 사람을 반기는 날"
      },
      {
        "item": "sokse",
        "headline": "대를 잇는 날"
      },
      {
        "item": "geon",
        "headline": "기운이 일어서는 날",
        "caution": "기운이 곧추서는 날이라, 부드럽게 맞이하는 일에는 조금 세다고 봤어요."
      },
      {
        "item": "je",
        "headline": "묵은 것을 털어 내는 날"
      },
      {
        "item": "man",
        "headline": "가득 차는 날"
      },
      {
        "item": "pyeong",
        "headline": "고르게 다지는 날",
        "caution": "기운이 판판하게 눌린 날이라, 치고 나가야 하는 일에는 힘이 부친다고 봤어요."
      },
      {
        "item": "jeong",
        "headline": "자리가 잡히는 날"
      },
      {
        "item": "jip",
        "headline": "꽉 붙잡는 날"
      },
      {
        "item": "pa",
        "headline": "부딪쳐 깨지는 날"
      },
      {
        "item": "wi",
        "headline": "조심조심 걷는 날"
      },
      {
        "item": "seong",
        "headline": "일이 이루어지는 날"
      },
      {
        "item": "su",
        "headline": "거두어들이는 날",
        "caution": "안으로 거두어들이는 날이에요. 모으고 갈무리하기에는 좋지만 새로 펼치는 일과는 방향이 반대예요."
      },
      {
        "item": "gae",
        "headline": "문이 열리는 날"
      },
      {
        "item": "pye",
        "headline": "문을 닫고 다지는 날",
        "caution": "문이 닫히는 날이에요. 안을 다지기에는 좋지만 새로 시작하기에는 답답하다고 봤어요."
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷三~卷六의 이름 풀이 · 卷十一 「用事」"
      }
    ],
    "references": []
  }
];
