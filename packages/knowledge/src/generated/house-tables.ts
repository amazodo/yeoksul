// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const HOUSE_TABLES: TableDocument[] = [
  {
    "kind": "table",
    "id": "house-directions",
    "variant": "default",
    "title": "집의 여덟 방향",
    "description": "후천팔괘의 방위를 쓴다. group은 동사택(east)과 서사택(west)이다. 줄은 아래에서 위로 1이 양, 0이 음이다. 점수와 문장은 자료를 보고 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "north",
        "korean": "북",
        "gua": "감",
        "hanja": "坎",
        "element": "water",
        "group": "east",
        "lines": [
          0,
          1,
          0
        ],
        "facingTitle": "북향이에요",
        "facingScore": 42,
        "facing": "볕이 바로 들지 않아 어둡고 서늘해지기 쉬워서, 예부터 덜 반긴 방향이에요. 대신 빛이 하루 내내 고르고 여름이 시원해요. 책을 보거나 집에서 작업하는 사람에게는 오히려 차분하게 집중되는 집이에요.",
        "facingTip": "노란빛 조명과 두꺼운 커튼으로 따뜻함을 채워 주세요. 밝은색 벽과 거울 하나가 빛을 멀리 보내 줘요.",
        "headScore": 45,
        "head": "북쪽은 우리 풍습에서 머리를 두지 않던 쪽이에요. 찬 기운이 도는 쪽이라 잠이 얕아지기 쉽다고 봐요.",
        "person": "물을 닮은 사람이에요. 흐르고 스며드는 힘이 있어, 막힌 곳을 돌아가는 재주가 있다고 봐요."
      },
      {
        "id": "northeast",
        "korean": "북동",
        "gua": "간",
        "hanja": "艮",
        "element": "earth",
        "group": "west",
        "lines": [
          0,
          0,
          1
        ],
        "facingTitle": "북동향이에요",
        "facingScore": 48,
        "facing": "아침에 잠깐 볕이 들고 낮에는 그늘이 지는 집이에요. 조용하고 변화가 적어서 쉬는 집으로는 나쁘지 않아요. 다만 겨울이 길게 느껴지고 습기가 차기 쉬워요.",
        "facingTip": "아침 볕이 드는 동안 창을 활짝 열어 주세요. 습한 구석에는 제습기를 두면 좋아요.",
        "headScore": 58,
        "head": "크게 좋다거나 나쁘다는 말이 적은 쪽이에요. 찬 바람만 막으면 무난해요.",
        "person": "산을 닮은 사람이에요. 멈춰 서서 지키는 힘이 있어, 한자리를 오래 지킨다고 봐요."
      },
      {
        "id": "east",
        "korean": "동",
        "gua": "진",
        "hanja": "震",
        "element": "wood",
        "group": "east",
        "lines": [
          1,
          0,
          0
        ],
        "facingTitle": "동향이에요",
        "facingScore": 80,
        "facing": "해가 떠오르는 쪽이라, 시작하는 기운이 드는 집으로 반겨 온 방향이에요. 아침이 하루 가운데 가장 밝아서 일찍 움직이는 사람이나 아이가 있는 집에 잘 맞아요. 여름 오후에는 해를 피해 시원하고, 겨울 저녁은 조금 일찍 어두워져요.",
        "facingTip": "아침 볕이 드는 자리에 식탁을 두면 하루의 시작이 달라져요. 저녁에 쓰는 자리에는 따뜻한 조명을 켜 두세요.",
        "headScore": 88,
        "head": "잘 때 머리를 두기 가장 좋다고 꼽는 쪽이에요. 해가 뜨는 기운을 받아 아침이 가뿐하다고 봐요.",
        "person": "천둥을 닮은 사람이에요. 먼저 움직이는 힘이 있어, 시작을 잘한다고 봐요."
      },
      {
        "id": "southeast",
        "korean": "남동",
        "gua": "손",
        "hanja": "巽",
        "element": "wood",
        "group": "east",
        "lines": [
          0,
          1,
          1
        ],
        "facingTitle": "남동향이에요",
        "facingScore": 88,
        "facing": "아침 볕이 일찍 들어 한낮까지 이어지는 집이에요. 남향 다음으로 꼽는 방향이고, 바람도 잘 드는 쪽으로 봐요. 하루를 활기차게 열면서 여름 오후의 더위는 비켜 가는 균형 잡힌 집이에요.",
        "facingTip": "오전에 창을 열어 바람길을 만들어 주세요. 푸른 화분이 유난히 잘 자라는 집이에요.",
        "headScore": 78,
        "head": "부드러운 바람이 드는 쪽이라 편안하게 잠들기 좋다고 봐요.",
        "person": "바람을 닮은 사람이에요. 부드럽게 스며드는 힘이 있어, 사람을 잘 이어 준다고 봐요."
      },
      {
        "id": "south",
        "korean": "남",
        "gua": "리",
        "hanja": "離",
        "element": "fire",
        "group": "east",
        "lines": [
          1,
          0,
          1
        ],
        "facingTitle": "남향이에요",
        "facingScore": 95,
        "facing": "하루 내내 볕이 고르게 들어 예부터 으뜸으로 꼽은 방향이에요. 여름에는 해가 높아 덜 덥고, 겨울에는 해가 낮아 방 안 깊숙이 들어와요. 집이 밝고 따뜻해 식구가 거실로 모이는 집이에요.",
        "facingTip": "볕이 강한 한낮에는 얇은 커튼으로 눈부심만 덜어 주세요. 낮에 가장 오래 쓰는 자리를 창 가까이 두면 좋아요.",
        "headScore": 80,
        "head": "햇볕의 기운이 넉넉한 쪽이에요. 몸이 찬 사람에게 특히 편한 방향으로 봐요.",
        "person": "불을 닮은 사람이에요. 밝히고 드러내는 힘이 있어, 사람들 눈에 잘 띈다고 봐요."
      },
      {
        "id": "southwest",
        "korean": "남서",
        "gua": "곤",
        "hanja": "坤",
        "element": "earth",
        "group": "west",
        "lines": [
          0,
          0,
          0
        ],
        "facingTitle": "남서향이에요",
        "facingScore": 66,
        "facing": "오후 볕이 길게 들어 저녁까지 밝은 집이에요. 겨울에 따뜻하고, 늦게 들어오는 식구가 많은 집에 잘 맞아요. 여름 오후에는 더워지기 쉬우니 그늘만 챙기면 좋은 점이 더 커요.",
        "facingTip": "여름 오후에는 블라인드를 미리 내려 두세요. 저녁 볕이 드는 자리를 식구가 모이는 자리로 써 보세요.",
        "headScore": 60,
        "head": "포근하게 품는 쪽이라 무난해요. 여름밤에는 더울 수 있어요.",
        "person": "땅을 닮은 사람이에요. 받아 주고 길러 주는 힘이 있어, 곁에 사람이 모인다고 봐요."
      },
      {
        "id": "west",
        "korean": "서",
        "gua": "태",
        "hanja": "兌",
        "element": "metal",
        "group": "west",
        "lines": [
          1,
          1,
          0
        ],
        "facingTitle": "서향이에요",
        "facingScore": 48,
        "facing": "지는 해가 깊숙이 들어온다고 해서 덜 반긴 방향이에요. 오후가 되면 눈이 부시고 여름에는 쉽게 더워져요. 대신 겨울 저녁이 따뜻하고 노을이 아름다워요. 볕만 잘 다스리면 아쉬움이 많이 줄어드는 집이에요.",
        "facingTip": "서쪽 창에 블라인드를 달고 창가에 키 큰 화분을 두어 보세요. 오후 볕이 닿는 곳에 오래 앉는 자리는 피하세요.",
        "headScore": 58,
        "head": "하루를 마무리하는 쪽이라 차분해요. 늦잠이 늘 수 있으니 아침 알람만 챙기세요.",
        "person": "연못을 닮은 사람이에요. 나누고 즐겁게 하는 힘이 있어, 말로 사람을 편하게 한다고 봐요."
      },
      {
        "id": "northwest",
        "korean": "북서",
        "gua": "건",
        "hanja": "乾",
        "element": "metal",
        "group": "west",
        "lines": [
          1,
          1,
          1
        ],
        "facingTitle": "북서향이에요",
        "facingScore": 48,
        "facing": "해가 늦게 잠깐 들고, 겨울이면 찬 바람을 마주하는 집이에요. 여름에 시원하고 차분하지만 쉽게 어둡고 서늘해져요. 바람을 막고 빛을 더하는 만큼 좋아지는 집이에요.",
        "facingTip": "창틈부터 막고, 저녁이 오기 전에 조명을 먼저 켜 두세요. 두꺼운 커튼이 큰 도움이 돼요.",
        "headScore": 56,
        "head": "겨울바람이 닿는 쪽이라 머리가 차지 않게만 챙기면 무난해요.",
        "person": "하늘을 닮은 사람이에요. 앞장서고 이끄는 힘이 있어, 큰 그림을 잘 그린다고 봐요."
      }
    ],
    "sources": [
      {
        "id": "DV-D73",
        "locator": "후천방위 · 동사택과 서사택 · 잠자리"
      },
      {
        "id": "DV-D76",
        "locator": "서향과 동향의 볕 · 배산임수"
      },
      {
        "id": "DV-D79",
        "locator": "방향마다의 장단점"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "house-kinds",
    "variant": "default",
    "title": "양의 집과 음의 집",
    "description": "전에 살던 집이 있는 쪽(from)으로 정한다. 巽·午·坤·酉에서 오면 양, 乾·子·艮·卯에서 오면 음으로 든다. 양의 집은 남동에서 서까지가 복덕, 북서에서 동까지가 형화이고 음의 집은 거꾸로다. 책의 죽음과 병, 가난 이야기는 옮기지 않았다. 문장은 이 서비스가 쓴 것이다.",
    "rows": [
      {
        "id": "yang",
        "korean": "양의 집",
        "hanja": "陽宅",
        "from": [
          "southeast",
          "south",
          "southwest",
          "west"
        ],
        "strong": "남동쪽에서 남쪽을 지나 서쪽까지",
        "title": "밝은 기운을 안고 들어온 집이에요",
        "text": "볕이 드는 쪽에 살다가 옮겨 와서 밝고 움직임이 많은 기운을 안고 들어온 집이에요."
      },
      {
        "id": "yin",
        "korean": "음의 집",
        "hanja": "陰宅",
        "from": [
          "northwest",
          "north",
          "northeast",
          "east"
        ],
        "strong": "북서쪽에서 북쪽을 지나 동쪽까지",
        "title": "차분한 기운을 안고 들어온 집이에요",
        "text": "그늘이 있는 쪽에 살다가 옮겨 와서 차분하고 안으로 모이는 기운을 안고 들어온 집이에요."
      }
    ],
    "sources": [
      {
        "id": "DV-D63",
        "locator": "『宅經』 卷上 入陰·入陽 · 福德之方 · 刑禍之方"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "house-mountains",
    "variant": "default",
    "title": "24방위",
    "description": "정북(子)부터 시계 방향으로 15도씩이다. dragon은 한 궁의 세 자리 가운데 지원(earth)·천원(sky)·인원(person), forward는 그 자리로 셈할 때 별이 나아가는지, substitute는 자리의 가운데 아홉 도를 벗어났을 때(체괘) 쓰는 별이다. spirit은 양의 집에서 그 자리의 이름이고, 음의 집은 반 바퀴 돌려 쓴다(네 귀퉁이의 문 이름은 그대로). 체괘의 별은 「靑囊奧語」에 열두 자리가 있고 나머지는 DV-D58을 따랐다. 이름은 옛 책의 것이라 화면에 내지 않는다.",
    "rows": [
      {
        "id": "子",
        "korean": "자",
        "direction": "north",
        "dragon": "sky",
        "forward": false,
        "substitute": 1,
        "spirit": "사상",
        "spiritHanja": "死喪"
      },
      {
        "id": "癸",
        "korean": "계",
        "direction": "north",
        "dragon": "person",
        "forward": false,
        "substitute": 1,
        "spirit": "벌옥",
        "spiritHanja": "罰獄"
      },
      {
        "id": "丑",
        "korean": "축",
        "direction": "northeast",
        "dragon": "earth",
        "forward": false,
        "substitute": 7,
        "spirit": "관옥",
        "spiritHanja": "官獄"
      },
      {
        "id": "艮",
        "korean": "간",
        "direction": "northeast",
        "dragon": "sky",
        "forward": true,
        "substitute": 7,
        "spirit": "귀문",
        "spiritHanja": "鬼門"
      },
      {
        "id": "寅",
        "korean": "인",
        "direction": "northeast",
        "dragon": "person",
        "forward": true,
        "substitute": 9,
        "spirit": "천형",
        "spiritHanja": "天刑"
      },
      {
        "id": "甲",
        "korean": "갑",
        "direction": "east",
        "dragon": "earth",
        "forward": true,
        "substitute": 1,
        "spirit": "택형",
        "spiritHanja": "宅刑"
      },
      {
        "id": "卯",
        "korean": "묘",
        "direction": "east",
        "dragon": "sky",
        "forward": false,
        "substitute": 2,
        "spirit": "형옥",
        "spiritHanja": "刑獄"
      },
      {
        "id": "乙",
        "korean": "을",
        "direction": "east",
        "dragon": "person",
        "forward": false,
        "substitute": 2,
        "spirit": "등사",
        "spiritHanja": "螣蛇"
      },
      {
        "id": "辰",
        "korean": "진",
        "direction": "southeast",
        "dragon": "earth",
        "forward": false,
        "substitute": 6,
        "spirit": "백호",
        "spiritHanja": "白虎"
      },
      {
        "id": "巽",
        "korean": "손",
        "direction": "southeast",
        "dragon": "sky",
        "forward": true,
        "substitute": 6,
        "spirit": "풍문",
        "spiritHanja": "風門"
      },
      {
        "id": "巳",
        "korean": "사",
        "direction": "southeast",
        "dragon": "person",
        "forward": true,
        "substitute": 6,
        "spirit": "천복",
        "spiritHanja": "天福"
      },
      {
        "id": "丙",
        "korean": "병",
        "direction": "south",
        "dragon": "earth",
        "forward": true,
        "substitute": 7,
        "spirit": "명당",
        "spiritHanja": "明堂"
      },
      {
        "id": "午",
        "korean": "오",
        "direction": "south",
        "dragon": "sky",
        "forward": false,
        "substitute": 9,
        "spirit": "길창",
        "spiritHanja": "吉昌"
      },
      {
        "id": "丁",
        "korean": "정",
        "direction": "south",
        "dragon": "person",
        "forward": false,
        "substitute": 9,
        "spirit": "천창",
        "spiritHanja": "天倉"
      },
      {
        "id": "未",
        "korean": "미",
        "direction": "southwest",
        "dragon": "earth",
        "forward": false,
        "substitute": 2,
        "spirit": "천부",
        "spiritHanja": "天府"
      },
      {
        "id": "坤",
        "korean": "곤",
        "direction": "southwest",
        "dragon": "sky",
        "forward": true,
        "substitute": 2,
        "spirit": "인문",
        "spiritHanja": "人門"
      },
      {
        "id": "申",
        "korean": "신",
        "direction": "southwest",
        "dragon": "person",
        "forward": true,
        "substitute": 1,
        "spirit": "옥당",
        "spiritHanja": "玉堂"
      },
      {
        "id": "庚",
        "korean": "경",
        "direction": "west",
        "dragon": "earth",
        "forward": true,
        "substitute": 9,
        "spirit": "택덕",
        "spiritHanja": "宅德"
      },
      {
        "id": "酉",
        "korean": "유",
        "direction": "west",
        "dragon": "sky",
        "forward": false,
        "substitute": 7,
        "spirit": "대덕",
        "spiritHanja": "大德"
      },
      {
        "id": "辛",
        "korean": "신",
        "direction": "west",
        "dragon": "person",
        "forward": false,
        "substitute": 7,
        "spirit": "금궤",
        "spiritHanja": "金匱"
      },
      {
        "id": "戌",
        "korean": "술",
        "direction": "northwest",
        "dragon": "earth",
        "forward": false,
        "substitute": 6,
        "spirit": "청룡",
        "spiritHanja": "靑龍"
      },
      {
        "id": "乾",
        "korean": "건",
        "direction": "northwest",
        "dragon": "sky",
        "forward": true,
        "substitute": 6,
        "spirit": "천문",
        "spiritHanja": "天門"
      },
      {
        "id": "亥",
        "korean": "해",
        "direction": "northwest",
        "dragon": "person",
        "forward": true,
        "substitute": 6,
        "spirit": "주작",
        "spiritHanja": "朱雀"
      },
      {
        "id": "壬",
        "korean": "임",
        "direction": "north",
        "dragon": "earth",
        "forward": true,
        "substitute": 2,
        "spirit": "대화",
        "spiritHanja": "大禍"
      }
    ],
    "sources": [
      {
        "id": "DV-D63",
        "locator": "『宅經』 卷下 두 그림의 스물네 자리"
      },
      {
        "id": "DV-D100",
        "locator": "2.2.3 24좌의 순역 · 2.2.4 하괘와 체괘"
      },
      {
        "id": "DV-D101",
        "locator": "「靑囊奧語」 첫 네 구"
      },
      {
        "id": "DV-D58",
        "locator": "替卦訣"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "house-sides",
    "variant": "default",
    "title": "여덟 쪽의 쓰임",
    "description": "yang과 yin은 집의 음양에 따라 그 쓰임이 놓이는 쪽이다. 스물네 자리를 세 자리씩 묶었다. 복덕 쪽은 넓고 두텁게, 형화 쪽은 낮고 비우고 조용하게, 風門은 비우고 트이게 하라는 말을 살림의 말로 옮겼다. 북서(양)와 남동(음)은 세 자리 가운데 하나가 복덕이라 두 기운이 만나는 자리로 묶었다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "open-gate",
        "yang": "southeast",
        "score": 78,
        "title": "바람이 드나드는 문의 자리",
        "text": "바람과 사람이 들어오는 길목이라 비워 둘수록 살아나요. 키 큰 장이나 짐으로 막지 않으면 집 전체가 가벼워져요."
      },
      {
        "id": "deep-gate",
        "yin": "northwest",
        "score": 86,
        "title": "집의 어른이 앉는 자리",
        "text": "깊고 든든할수록 좋은 자리예요. 묵직한 가구를 두고 오래 머물면 집의 중심이 잡혀요."
      },
      {
        "id": "bright",
        "yang": "south",
        "yin": "north",
        "score": 88,
        "title": "맑고 밝게 여는 자리",
        "text": "볕과 손님, 배움이 모이는 자리예요. 불을 환하게 켜고 자주 모이면 바깥일이 잘 풀려요."
      },
      {
        "id": "store",
        "yang": "southwest",
        "yin": "northeast",
        "score": 86,
        "title": "살림이 쌓이는 자리",
        "text": "들어온 것이 머무는 자리예요. 수납을 이쪽에 모으고 빈 벽을 채우면 살림이 든든해져요."
      },
      {
        "id": "virtue",
        "yang": "west",
        "yin": "east",
        "score": 88,
        "title": "사람과 이름이 자라는 자리",
        "text": "사람이 모이고 좋은 소식이 도는 자리예요. 깨끗하게 손보고 함께 웃을 일을 이쪽에서 벌이면 좋아요."
      },
      {
        "id": "border",
        "yang": "northwest",
        "yin": "southeast",
        "score": 62,
        "title": "두 기운이 만나는 자리",
        "text": "힘이 모이는 쪽과 쉬는 쪽이 만나는 곳이에요. 평평하고 깨끗하게 두면 탈 없이 무난해요."
      },
      {
        "id": "calm",
        "yang": "north",
        "yin": "south",
        "score": 48,
        "title": "조용히 가라앉히는 자리",
        "text": "움직임이 적을수록 좋은 자리예요. 시끄러운 물건이 적고 단정하면 마음이 잘 쉬어 가요.",
        "tip": "낮은 가구와 은은한 불로 차분하게 꾸미고, 못질이나 공사는 다른 쪽부터 하세요."
      },
      {
        "id": "empty",
        "yang": "northeast",
        "yin": "southwest",
        "score": 48,
        "title": "비워 둘수록 좋은 자리",
        "text": "무겁게 채우면 답답해지는 자리예요. 빈 곳이 있어야 숨을 쉬어요.",
        "tip": "쌓아 둔 짐부터 덜어 내고, 벽 한 면은 비워 두세요."
      },
      {
        "id": "low",
        "yang": "east",
        "yin": "west",
        "score": 48,
        "title": "낮고 작게 쓰는 자리",
        "text": "크게 벌이기보다 아담하게 쓸 때 편안한 자리예요.",
        "tip": "키 큰 장은 다른 벽으로 옮기고, 눈높이보다 낮은 가구로 맞추세요."
      }
    ],
    "sources": [
      {
        "id": "DV-D63",
        "locator": "『宅經』 卷下 두 그림의 스물네 자리"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "house-star-shapes",
    "variant": "default",
    "title": "집의 네 모양",
    "description": "지은 때의 운과 같은 별이 산성과 향성에서 앞뒤 어디에 놓이는지로 나눈다: 왕산왕향(fair), 쌍성회향(front), 쌍성회좌(back), 상산하수(turned). 경계에 걸쳐 앉은 집은 앞뒤에 없을 수 있어 spread로 둔다. front와 back은 그 모양에 맞는 앞뒤의 지세(open 낮고 트임, high 높고 든든함)다. 점수와 문장은 이 서비스가 정한 것이고, 차례는 논문이 말한 좋은 차례를 따랐다.",
    "rows": [
      {
        "id": "fair",
        "korean": "왕산왕향",
        "hanja": "旺山旺向",
        "front": "open",
        "back": "high",
        "score": 86,
        "title": "앞뒤가 제자리를 잡은 집이에요",
        "text": "지을 때의 가장 힘 있는 기운이 뒤에서는 사람을 받치고 앞에서는 재물을 맞이해요. 네 가지 모양 가운데 으뜸으로 쳐요.",
        "use": "쉬는 자리는 뒤쪽에, 드나들고 일하는 자리는 앞쪽에 두면 그 힘을 그대로 써요."
      },
      {
        "id": "front",
        "korean": "쌍성회향",
        "hanja": "雙星會向",
        "front": "open",
        "score": 76,
        "title": "두 기운이 앞으로 모인 집이에요",
        "text": "사람의 기운과 재물의 기운이 모두 앞쪽에 모여요. 바깥일과 드나드는 사람에게서 복이 들어오는 모양이에요.",
        "use": "거실과 현관처럼 앞쪽에 있는 자리를 밝고 넓게 쓰세요. 앞이 트이고 그 너머에 산이나 건물이 보이면 더 좋아요."
      },
      {
        "id": "back",
        "korean": "쌍성회좌",
        "hanja": "雙星會坐",
        "back": "open",
        "score": 70,
        "title": "두 기운이 뒤로 모인 집이에요",
        "text": "사람의 기운과 재물의 기운이 모두 뒤쪽에 모여요. 집 안에서 차분히 쌓고 식구끼리 뭉칠 때 복이 붙는 모양이에요.",
        "use": "뒤쪽 방을 비워 두지 말고 자주 쓰세요. 뒤쪽 창 너머가 조금 트였다가 높아지면 더 좋아요."
      },
      {
        "id": "turned",
        "korean": "상산하수",
        "hanja": "上山下水",
        "front": "high",
        "back": "open",
        "score": 48,
        "title": "앞뒤의 기운이 자리를 바꾼 집이에요",
        "text": "사람의 기운은 앞에, 재물의 기운은 뒤에 있어요. 남들과 똑같이 쓰기보다 쓰임을 바꾸면 편해지는 집이에요.",
        "use": "쉬는 자리는 앞쪽에, 일하고 모으는 자리는 뒤쪽에 두어 보세요."
      },
      {
        "id": "spread",
        "korean": "옆으로 나뉨",
        "hanja": "旁宮",
        "score": 62,
        "title": "기운이 옆으로 나뉜 집이에요",
        "text": "힘 있는 기운이 앞뒤가 아니라 옆쪽에 가 있어요. 집의 생김새보다 어느 방을 자주 쓰느냐가 더 크게 작용해요.",
        "use": "아래에서 한창인 쪽을 찾아 그쪽 방에 자주 머무세요."
      }
    ],
    "sources": [
      {
        "id": "DV-D100",
        "locator": "2.2.6.1 ~ 2.2.6.4"
      },
      {
        "id": "DV-D58",
        "locator": "九運下卦二十四山"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "house-star-times",
    "variant": "default",
    "title": "별이 맞은 때",
    "description": "스무 해마다 바뀌는 운의 수와 같은 별이 한창(旺), 다음 두 운의 별이 오는 중(生), 바로 앞 운의 별이 막 지남(退), 나머지가 쉬는 중(衰死)이다. offsets는 별에서 지금의 운을 뺀 수를 아홉으로 나눈 나머지다. 산성은 사람, 향성은 재물로 보고 잠자리에는 산성, 드나드는 문에는 향성을 댄다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "now",
        "korean": "한창",
        "offsets": [
          0
        ],
        "score": 90,
        "door": "현관에 지금 한창인 재물의 기운이 들어요",
        "doorText": "문을 여닫을 때마다 지금 가장 힘 있는 기운이 들어오는 모양이에요. 벌이와 일감에 활기가 도는 집으로 봐요.",
        "bedroom": "안방에 지금 한창인 사람의 기운이 머물러요",
        "bedroomText": "잠자리에 사람을 살리는 기운이 모여요. 푹 쉬고 식구 사이가 부드러워지는 방으로 봐요."
      },
      {
        "id": "coming",
        "korean": "오는 중",
        "offsets": [
          1,
          2
        ],
        "score": 80,
        "door": "현관에 앞으로 힘을 받을 재물의 기운이 들어요",
        "doorText": "지금보다 몇 해 뒤가 더 좋아지는 문이에요. 오늘 벌인 작은 일이 나중에 크게 돌아오는 흐름으로 봐요.",
        "bedroom": "안방에 앞으로 힘을 받을 사람의 기운이 머물러요",
        "bedroomText": "살수록 정이 드는 잠자리예요. 새 인연을 맺거나 아이를 키우는 때에 잘 맞는 방으로 봐요."
      },
      {
        "id": "past",
        "korean": "막 지남",
        "offsets": [
          8
        ],
        "score": 62,
        "door": "현관에 한창때를 막 지난 재물의 기운이 남아 있어요",
        "doorText": "지난 스무 해 동안 힘을 쓰던 기운의 온기가 아직 남아 있어요. 새로 벌이기보다 가진 것을 지키는 데 맞는 문이에요.",
        "bedroom": "안방에 한창때를 막 지난 사람의 기운이 남아 있어요",
        "bedroomText": "편안하지만 새바람은 적은 잠자리예요. 이불과 커튼처럼 몸에 닿는 것을 바꾸면 방의 분위기가 새로워져요."
      },
      {
        "id": "rest",
        "korean": "쉬는 중",
        "offsets": [
          3,
          4,
          5,
          6,
          7
        ],
        "score": 47,
        "door": "현관의 재물 기운은 지금 쉬고 있어요",
        "doorText": "문으로 들어오는 힘이 세지 않은 때예요. 크게 벌이기보다 새는 곳을 막고 살림을 가볍게 하는 편이 이득이에요.",
        "doorTip": "재물의 기운이 한창인 {side}의 창을 자주 열고, 현관은 밝고 조용하게 두세요.",
        "bedroom": "안방의 사람 기운은 지금 쉬고 있어요",
        "bedroomText": "깊이 가라앉은 잠자리예요. 잠은 이 방에서 자더라도 깨어 있는 시간은 다른 쪽에서 보내면 기운이 돌아요.",
        "bedroomTip": "식구가 모이는 자리나 책상을 사람의 기운이 한창인 {side}에 두세요."
      }
    ],
    "sources": [
      {
        "id": "DV-D58",
        "locator": "九運星曜旺衰"
      },
      {
        "id": "DV-D100",
        "locator": "2.2.6 4국"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "house-stars",
    "variant": "default",
    "title": "팔택의 여덟 가지 짝",
    "description": "두 괘의 줄을 아래부터 견줘 다른 줄을 1로 적은 것이 flips이다. 위 줄만 다르면 생기, 가운데와 위가 다르면 오귀, 셋 다 다르면 연년인 식이다. 자료의 여덟 괘 표와 모두 같다. 절명은 목숨을 말하지 않도록 뜻을 낮췄다. 점수와 문장은 이 서비스가 정한 것이다.",
    "rows": [
      {
        "id": "saenggi",
        "korean": "생기",
        "hanja": "生氣",
        "flips": [
          0,
          0,
          1
        ],
        "score": 95,
        "meaning": "뻗어 나가는 힘",
        "bedroom": "문으로 들어온 기운이 잠자는 방까지 힘차게 이어지는 배치예요. 여덟 가지 가운데 가장 좋게 치는 짝이고, 새로 시작하거나 자라나는 일에 힘을 받는 집으로 봐요.",
        "kitchen": "문에서 들어온 기운이 부엌의 불을 힘차게 살려 주는 짝이에요. 식구가 잘 먹고 살림이 불어나는 부엌으로 봐요.",
        "person": "나에게 가장 힘이 되는 쪽이에요. 드나들거나 머물수록 의욕이 살아나고, 새 일을 벌이기 좋다고 봐요.",
        "use": "책상이나 일하는 자리를 두기 좋아요"
      },
      {
        "id": "cheonui",
        "korean": "천의",
        "hanja": "天醫",
        "flips": [
          1,
          1,
          0
        ],
        "score": 90,
        "meaning": "돌보고 회복하는 힘",
        "bedroom": "쉬면서 회복하기 좋은 배치예요. 몸과 마음을 돌보는 짝이라, 잠자는 방으로 특히 반겨 왔어요. 푹 쉬고 일어나는 집으로 봐요.",
        "kitchen": "먹는 것으로 몸을 돌보는 부엌이에요. 식구의 건강을 챙기기에 좋은 짝으로 봐요.",
        "person": "나를 돌봐 주는 쪽이에요. 지친 날에 이쪽에서 쉬면 마음이 빨리 가라앉는다고 봐요.",
        "use": "머리를 두거나 쉬는 자리로 좋아요"
      },
      {
        "id": "yeonnyeon",
        "korean": "연년",
        "hanja": "延年",
        "flips": [
          1,
          1,
          1
        ],
        "score": 88,
        "meaning": "오래 가는 사이",
        "bedroom": "사람 사이가 오래가고 화목한 배치로 봐요. 부부나 식구가 함께 쓰는 방으로 잘 맞아요. 서로 기대며 오래 사는 집이라는 말도 있어요.",
        "kitchen": "식구가 둘러앉아 오래 함께 먹는 부엌이에요. 화목한 집의 짝으로 봐요.",
        "person": "사람과 오래 이어지는 쪽이에요. 가족이나 가까운 사람과 시간을 보내기 좋아요.",
        "use": "식구가 함께 앉는 자리로 좋아요"
      },
      {
        "id": "bogwi",
        "korean": "복위",
        "hanja": "伏位",
        "flips": [
          0,
          0,
          0
        ],
        "score": 75,
        "meaning": "제자리를 지키는 힘",
        "bedroom": "문과 방이 같은 쪽에 있어요. 크게 들뜨지 않고 차분히 제자리를 지키는 배치예요. 큰 변화보다 안정이 필요한 때에 잘 맞아요.",
        "kitchen": "문과 부엌이 같은 쪽이라 움직임이 단출해요. 넘치지도 모자라지도 않는 살림으로 봐요.",
        "person": "내 자리로 돌아오는 쪽이에요. 크게 들뜨지 않고 마음이 가라앉아요.",
        "use": "조용히 생각을 정리하는 자리로 좋아요"
      },
      {
        "id": "hwahae",
        "korean": "화해",
        "hanja": "禍害",
        "flips": [
          1,
          0,
          0
        ],
        "score": 45,
        "meaning": "자잘한 말썽",
        "bedroom": "자잘한 말다툼이나 신경 쓸 일이 생기기 쉬운 짝으로 봐요. 큰 걱정거리는 아니에요. 들어와서 방까지 가는 길이 편한지부터 살펴보면 좋아요.",
        "bedroomTip": "현관에서 방까지 가는 길에 놓인 물건을 치우고, 방문 앞에 밝은 등을 하나 두어 보세요.",
        "kitchen": "살림에 자잘하게 새는 곳이 생기기 쉬운 짝으로 봐요. 묵은 것을 비우는 것만으로 많이 나아져요.",
        "kitchenTip": "냉장고에서 오래된 것 세 가지만 골라 비워 보세요.",
        "person": "자잘하게 신경 쓰이는 쪽이에요. 오래 머물면 잔걱정이 늘기 쉽다고 봐요.",
        "use": "잠깐 쓰는 자리로 두세요"
      },
      {
        "id": "yuksal",
        "korean": "육살",
        "hanja": "六煞",
        "flips": [
          1,
          0,
          1
        ],
        "score": 40,
        "meaning": "어수선함",
        "bedroom": "마음이 어수선해지기 쉬운 짝으로 봐요. 이런저런 생각이 많아 잠들기까지 오래 걸릴 수 있어요. 방 안의 물건과 빛, 소리를 줄이면 한결 차분해져요.",
        "bedroomTip": "방 안의 물건을 셋만 줄이고, 잘 때 휴대전화는 방 밖에 두어 보세요.",
        "kitchen": "끼니가 들쭉날쭉해지기 쉬운 짝으로 봐요. 부엌을 단순하게 두면 훨씬 나아져요.",
        "kitchenTip": "조리대 위를 비우고 자주 쓰는 도구만 남겨 보세요.",
        "person": "마음이 이리저리 흔들리는 쪽이에요. 중요한 결정은 다른 자리에서 하는 편이 나아요.",
        "use": "물건을 넣어 두는 자리로 두세요"
      },
      {
        "id": "ogwi",
        "korean": "오귀",
        "hanja": "五鬼",
        "flips": [
          0,
          1,
          1
        ],
        "score": 32,
        "meaning": "들뜨고 부딪힘",
        "bedroom": "기운이 들뜨고 부딪히기 쉬운 짝으로 봐요. 불빛이 세거나 시끄러운 물건이 방에 있으면 더 쉬기 어려워요. 차분한 색으로 눌러 주면 좋아요.",
        "bedroomTip": "붉은색이나 번쩍이는 물건을 줄이고, 베이지색이나 흙빛 천으로 차분하게 덮어 보세요.",
        "kitchen": "불의 기운이 거칠어지기 쉬운 짝으로 봐요. 불 앞에서 서두르지 않는 것이 첫째예요.",
        "kitchenTip": "가스 밸브와 후드 필터를 이번 주에 한 번 살펴보세요.",
        "person": "쉽게 달아오르는 쪽이에요. 다투기 쉬운 이야기는 다른 자리에서 꺼내 보세요.",
        "use": "오래 앉는 자리는 피하세요"
      },
      {
        "id": "jeolmyeong",
        "korean": "절명",
        "hanja": "絶命",
        "flips": [
          0,
          1,
          0
        ],
        "score": 28,
        "meaning": "힘이 빠짐",
        "bedroom": "문에서 들어온 기운이 방까지 잘 이어지지 않는 짝으로 봐요. 여덟 가지 가운데 가장 아쉬워하는 배치예요. 이름은 무섭지만 목숨 이야기가 아니라, 쉬어도 덜 채워지는 자리라는 뜻으로 읽으면 돼요.",
        "bedroomTip": "방을 바꾸기 어려우면 침대 머리라도 나에게 맞는 방향으로 돌려 보세요. 방으로 가는 길에 푸른 화분을 하나 두는 것도 좋아요.",
        "kitchen": "문의 기운이 부엌까지 잘 닿지 않는 짝으로 봐요. 부엌이 식고 비기 쉬우니 자주 쓰는 것으로 채워 주세요.",
        "kitchenTip": "하루 한 끼는 집에서 불을 켜 보세요. 부엌에 노란빛 등을 하나 더해도 좋아요.",
        "person": "힘이 가장 덜 실리는 쪽이에요. 오래 머물기보다 잠깐 쓰는 자리로 두면 괜찮아요.",
        "use": "창고나 드물게 쓰는 자리로 두세요"
      }
    ],
    "sources": [
      {
        "id": "DV-D74",
        "locator": "離命 ~ 艮命 여덟 줄"
      },
      {
        "id": "DV-D75",
        "locator": "사길택과 사흉택 · 구성"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "house-year-stars",
    "variant": "default",
    "title": "해의 아홉 별",
    "description": "1984년(甲子)에 七赤이 가운데 들고 해마다 하나씩 줄어든다. 해는 입춘에 바뀐다. 흰 별 셋과 자주 별(紫白)을 반기고 五黃과 二黑을 꺼리는 것은 널리 쓰는 법이다. 태세·세파·삼살이 드는 쪽은 별이 좋아도 반기지 않는다. 문장은 이 서비스가 쓴 것이다.",
    "rows": [
      {
        "id": "star1",
        "star": 1,
        "korean": "일백",
        "hanja": "一白",
        "kind": "good",
        "text": "새 사람과 배움이 들어오는 쪽이에요. 책상이나 손님 자리로 쓰면 좋아요."
      },
      {
        "id": "star2",
        "star": 2,
        "korean": "이흑",
        "hanja": "二黑",
        "kind": "quiet",
        "text": "기운이 무거워지기 쉬운 쪽이에요. 습기와 먼지를 덜고 조용히 두세요."
      },
      {
        "id": "star3",
        "star": 3,
        "korean": "삼벽",
        "hanja": "三碧",
        "kind": "plain"
      },
      {
        "id": "star4",
        "star": 4,
        "korean": "사록",
        "hanja": "四綠",
        "kind": "plain"
      },
      {
        "id": "star5",
        "star": 5,
        "korean": "오황",
        "hanja": "五黃",
        "kind": "quiet",
        "text": "한 해 동안 가장 조용히 두는 쪽이에요. 못질과 공사는 다른 쪽부터 하세요."
      },
      {
        "id": "star6",
        "star": 6,
        "korean": "육백",
        "hanja": "六白",
        "kind": "good",
        "text": "윗사람의 도움과 일의 매듭이 좋은 쪽이에요. 서류와 일감을 이쪽에 두세요."
      },
      {
        "id": "star7",
        "star": 7,
        "korean": "칠적",
        "hanja": "七赤",
        "kind": "plain"
      },
      {
        "id": "star8",
        "star": 8,
        "korean": "팔백",
        "hanja": "八白",
        "kind": "good",
        "text": "살림이 차곡차곡 쌓이는 쪽이에요. 저금통이나 수납을 이쪽에 두면 든든해요."
      },
      {
        "id": "star9",
        "star": 9,
        "korean": "구자",
        "hanja": "九紫",
        "kind": "good",
        "text": "기쁜 소식과 잔치의 기운이 도는 쪽이에요. 사진이나 꽃을 두어 밝혀 주세요."
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷八 三元年九星入中宮 · 卷三十四 紫白"
      },
      {
        "id": "DV-D58",
        "locator": "流年紫白"
      }
    ],
    "references": []
  }
];
