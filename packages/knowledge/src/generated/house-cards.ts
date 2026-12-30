// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { RuleCardDocument } from '../schema';

export const HOUSE_CARDS: RuleCardDocument[] = [
  {
    "kind": "ruleCards",
    "id": "house",
    "title": "집 살펴보기 규칙",
    "cards": [
      {
        "id": "house-view-wall",
        "title": "벽이나 중문이 먼저 보여요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "view-wall"
        },
        "then": {
          "statement": "현관과 안쪽이 바로 이어지지 않게 시선을 끊는 배치를 권한다.",
          "easy": "들어서는 기운이 벽이나 중문에서 한 번 쉬었다가 집 안으로 퍼지는 구조예요. 바깥 일과 집 안의 쉼이 잘 나뉘는 집이에요.",
          "remedy": "눈길이 닿는 벽에 좋아하는 그림이나 가족사진을 하나 걸어 보세요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D78",
            "locator": "피하라는 집 구조 세 가지"
          }
        ],
        "references": []
      },
      {
        "id": "house-view-mirror",
        "title": "문을 열면 큰 거울이 보여요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "view-mirror"
        },
        "then": {
          "statement": "현관문을 열었을 때 정면으로 보이는 거울은 들어오는 기운을 돌려보낸다고 본다. 옆벽의 거울은 괜찮다고 한다.",
          "easy": "들어오려던 좋은 기운이 거울에 부딪혀 도로 나간다고 보는 자리예요. 들어설 때마다 내 모습에 깜짝 놀라기도 쉬워요.",
          "remedy": "거울을 현관 옆벽으로 옮겨 보세요. 떼기 어려우면 화분이나 그림으로 절반쯤 가려도 좋아요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D77",
            "locator": "거울 · 부엌 풍수 기사"
          }
        ],
        "references": []
      },
      {
        "id": "house-view-window",
        "title": "문에서 거실 창까지 한눈에 보여요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "view-window"
        },
        "then": {
          "statement": "현관과 거실 창이 일직선이면 기운이 모이지 않고 빠져나간다고 본다.",
          "easy": "들어온 기운이 머물지 못하고 창으로 곧장 빠져나간다고 보는 구조예요. 집이 시원해 보이는 대신 어딘가 붕 뜬 느낌이 들 수 있어요.",
          "remedy": "현관과 창 사이에 낮은 수납장이나 키 큰 화분을 하나 두어 눈길을 한 번 꺾어 주세요. 다니는 길은 막지 마세요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D78",
            "locator": "피하라는 집 구조 세 가지"
          }
        ],
        "references": []
      },
      {
        "id": "house-view-toilet",
        "title": "문을 열면 화장실 문이 보여요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "view-toilet"
        },
        "then": {
          "statement": "대문이 변소와 마주하면 좋지 않다고 했다. 요즘 풍수도 현관 정면의 화장실을 꺼린다.",
          "easy": "집의 첫인상이 화장실이 되는 구조예요. 풍수에서는 맑은 기운이 들어서자마자 습한 기운과 섞인다고 해서 꺼려 왔어요.",
          "remedy": "화장실 문을 늘 닫아 두고, 문 앞에 밝은 매트나 작은 가림막을 두어 보세요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          },
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          }
        ],
        "references": []
      },
      {
        "id": "house-view-stove",
        "title": "문을 열면 부엌의 불 자리가 보여요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "view-stove"
        },
        "then": {
          "statement": "부엌 아궁이가 대문과 맞트이면 안 된다고 했다.",
          "easy": "부엌은 집안의 살림과 건강을 맡는 자리인데, 문에서 훤히 보이면 그 기운이 밖으로 새기 쉽다고 봐요.",
          "remedy": "가스레인지 옆에 낮은 가림판을 세우거나 주방 발을 달아 문에서 바로 보이지 않게 해 보세요. 불 가까이에는 타는 물건을 두지 마세요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          },
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          }
        ],
        "references": []
      },
      {
        "id": "house-entry-clear",
        "title": "현관이 밝고 깨끗해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "entry-clear"
        },
        "then": {
          "statement": "현관은 기운이 드나드는 입구라 늘 깨끗하고 밝게 두라고 한다.",
          "easy": "좋은 기운이 드나드는 길이 활짝 열려 있어요. 집에서 가장 먼저 챙길 곳을 이미 잘 챙기고 있네요.",
          "remedy": "지금처럼 신발은 신는 것만 꺼내 두면 충분해요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-entry-piled",
        "title": "신발과 짐이 쌓여 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "entry-piled"
        },
        "then": {
          "statement": "현관은 늘 깨끗하게 관리하라고 한다.",
          "easy": "기운이 들어오는 입구가 좁아져 있어요. 들어올 때마다 발밑이 걸리면 마음도 덩달아 답답해져요.",
          "remedy": "오늘 신지 않는 신발부터 신발장에 넣어 보세요. 우산과 택배 상자만 치워도 확 달라져요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-entry-dark",
        "title": "현관이 어두워요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "entry-dark"
        },
        "then": {
          "statement": "현관은 밝게 두라고 한다. 『양택삼요』가 문을 집의 첫째 요소로 꼽은 데서 나온 생각이다.",
          "easy": "어두운 현관은 사람도 기운도 머뭇거리게 만든다고 봐요. 하루의 시작과 끝이 이 자리를 지나니 밝기부터 챙기면 좋아요.",
          "remedy": "센서등을 더 밝은 전구로 바꾸고, 밝은색 매트를 깔아 보세요.",
          "tags": [
            "house",
            "item",
            "entrance",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          },
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          }
        ],
        "references": []
      },
      {
        "id": "house-bed-diagonal",
        "title": "누워서 방문이 비스듬히 보여요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "bed-diagonal"
        },
        "then": {
          "statement": "침대는 문과 일직선을 피하고 문이 보이는 곳에 두라고 한다.",
          "easy": "문이 보이면서도 정면은 아닌, 풍수에서 가장 편하게 보는 침대 자리예요. 누가 들어오는지 알 수 있어 몸이 마음 놓고 쉬어요.",
          "remedy": "침대 옆에 다닐 길을 한쪽이라도 넉넉히 남겨 두세요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D78",
            "locator": "피하라는 집 구조 세 가지"
          },
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          }
        ],
        "references": []
      },
      {
        "id": "house-bed-line",
        "title": "발이나 머리가 방문과 일직선이에요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "bed-line"
        },
        "then": {
          "statement": "침대와 방문이 마주 놓이거나 발끝이 문을 가리키는 배치를 피하라고 한다.",
          "easy": "문으로 드나드는 기운을 자는 동안 그대로 받는 자리로 봐요. 실제로도 문이 여닫힐 때마다 빛과 소리가 바로 닿아 깊이 쉬기 어려워요.",
          "remedy": "침대를 옆으로 조금만 옮겨 보세요. 옮길 자리가 없으면 발치에 낮은 수납장을 두어도 좋아요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D78",
            "locator": "피하라는 집 구조 세 가지"
          },
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          }
        ],
        "references": []
      },
      {
        "id": "house-bed-hidden",
        "title": "누우면 방문이 보이지 않아요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "bed-hidden"
        },
        "then": {
          "statement": "문이 보이는 자리를 좋게 보는 원칙에서 나온 것이다.",
          "easy": "등 뒤에서 문이 열리는 느낌이라 은근히 긴장이 남는 자리예요. 나쁜 자리는 아니지만 마음이 놓이는 쪽으로 조금 바꿔 볼 만해요.",
          "remedy": "문 쪽에서 들어오는 사람이 보이게 침대 방향을 돌리거나, 작은 거울로 문이 보이게 해 보세요. 거울에 내 자는 모습은 비치지 않게 하세요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          }
        ],
        "references": []
      },
      {
        "id": "house-head-wall",
        "title": "머리맡이 단단한 벽이에요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "head-wall"
        },
        "then": {
          "statement": "침대 머리는 벽 쪽에 두라고 한다. 머리맡에 장롱을 두지 말라고도 했다.",
          "easy": "머리 뒤가 든든하게 받쳐진 자리예요. 산을 등지고 앉는 배산임수를 침대에 옮긴 모양이라 풍수에서 반겨요.",
          "remedy": "머리맡에는 무거운 선반이나 높은 장을 두지 마세요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          },
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          }
        ],
        "references": []
      },
      {
        "id": "house-head-window",
        "title": "머리맡이 창문이에요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "head-window"
        },
        "then": {
          "statement": "머리맡이 창문 아래인 배치를 피하라고 한다.",
          "easy": "창은 기운이 드나드는 길이라, 머리를 두면 쉬는 동안에도 흔들린다고 봐요. 찬 공기와 새벽빛이 바로 닿는 자리이기도 해요.",
          "remedy": "침대를 벽 쪽으로 돌려 보세요. 어려우면 두꺼운 커튼과 높은 머리판으로 막아 주세요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          }
        ],
        "references": []
      },
      {
        "id": "house-head-toilet",
        "title": "머리맡 벽 너머가 화장실이에요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "head-toilet"
        },
        "then": {
          "statement": "화장실은 물의 기운이 강해 잠자는 방과 떼어 놓으라고 한다.",
          "easy": "물 내리는 소리와 습기가 머리 가까이에 닿는 자리예요. 풍수에서도 화장실 쪽으로 머리를 두지 않는 편이 좋다고 해요.",
          "remedy": "머리를 반대쪽으로 두거나 침대를 벽에서 한 뼘 떨어뜨려 보세요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D83",
            "locator": "피해야 할 구조"
          }
        ],
        "references": []
      },
      {
        "id": "house-mirror-hidden",
        "title": "누운 모습이 거울에 비치지 않아요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "mirror-hidden"
        },
        "then": {
          "statement": "침실의 거울은 침대를 비추지 않는 곳에 두라고 한다.",
          "easy": "눈과 마음이 쉬는 방이에요. 잠자리가 비치지 않는 것만으로 방이 한결 차분해져요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D86",
            "locator": "침실의 거울"
          }
        ],
        "references": []
      },
      {
        "id": "house-mirror-shown",
        "title": "누운 모습이 거울에 비쳐요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "mirror-shown"
        },
        "then": {
          "statement": "침실의 거울은 침대를 비추지 않는 곳에 두라고 한다.",
          "easy": "자는 동안에도 기운이 거울에 부딪혀 돌아온다고 보는 배치예요. 새벽에 움직이는 모습이 비쳐 놀라기도 쉬워요.",
          "remedy": "거울 방향을 돌리거나 잘 때 천을 덮어 보세요.",
          "tags": [
            "house",
            "item",
            "bedroom",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D86",
            "locator": "침실의 거울"
          }
        ],
        "references": []
      },
      {
        "id": "house-stove-apart",
        "title": "불 쓰는 곳과 물 쓰는 곳이 떨어져 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "stove-apart"
        },
        "then": {
          "statement": "물과 불이 부딪히지 않게 조리대와 개수대 사이를 띄우라고 한다.",
          "easy": "물과 불이 서로 다투지 않는 부엌이에요. 식구의 건강과 살림이 편안한 배치로 봐요. 조리하기도 안전해요.",
          "remedy": "불 옆 조리대에는 양념통만 남기고 비워 두세요.",
          "tags": [
            "house",
            "item",
            "water",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D77",
            "locator": "거울 · 부엌 풍수 기사"
          }
        ],
        "references": []
      },
      {
        "id": "house-stove-touch",
        "title": "불 쓰는 곳과 물 쓰는 곳이 바로 붙어 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "stove-touch"
        },
        "then": {
          "statement": "물과 불의 기운이 부딪히지 않게 하라고 한다. 관엽식물이 둘 사이를 풀어 준다고도 한다.",
          "easy": "물과 불이 맞부딪히는 배치라, 식구 사이에 사소한 말다툼이 늘기 쉽다고 봐요. 물이 튀면 조리할 때도 위험해요.",
          "remedy": "둘 사이에 나무 도마나 작은 화분을 놓아 보세요. 나무는 물과 불을 이어 준다고 봐요. 불꽃이 닿지 않게만 두세요.",
          "tags": [
            "house",
            "item",
            "water",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D77",
            "locator": "거울 · 부엌 풍수 기사"
          },
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-hearth-empty",
        "title": "부엌이 쓰기 불편해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "hearth-empty"
        },
        "then": {
          "statement": "오허(五虛)의 넷째 「井灶不處」를 옮긴 것이다. 處를 자리 잡다로 읽었고, 글자의 뜻이 분명하지 않다.",
          "easy": "옛 풍수 책도 우물과 부뚜막이 제자리에 있지 않은 집을 아쉬워했어요. 부엌이 불편하면 밥을 거르게 되고 집안의 기운도 처져요.",
          "remedy": "자주 부딪히거나 걸리는 물건 하나를 옮겨 보세요. 가스와 전기는 손대지 말고 전문가에게 맡기세요.",
          "tags": [
            "house",
            "item",
            "water",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-hearth-full",
        "title": "부엌이 정돈되고 쓰기 편해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "hearth-full"
        },
        "then": {
          "statement": "『양택삼요』는 문과 안방, 부엌을 집의 세 요소로 꼽는다.",
          "easy": "부엌은 문, 안방과 함께 집에서 가장 중요하게 꼽는 세 자리예요. 이곳이 편하면 식구가 모이고 살림이 안정된다고 봐요.",
          "remedy": "냉장고도 한 달에 한 번은 비우며 숨 쉴 자리를 남겨 두세요.",
          "tags": [
            "house",
            "item",
            "water",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          },
          {
            "id": "DV-D77",
            "locator": "거울 · 부엌 풍수 기사"
          }
        ],
        "references": []
      },
      {
        "id": "house-bath-center",
        "title": "화장실이 집 한가운데 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "bath-center"
        },
        "then": {
          "statement": "집 한가운데의 화장실은 기운을 흔든다고 본다. 고치기보다 환기와 습기를 챙기라고 한다.",
          "easy": "집의 중심에 습한 기운이 자리해 전체 균형이 흔들리기 쉽다고 봐요. 구조를 바꿀 필요는 없고 늘 보송하게 지키는 것이 답이에요.",
          "remedy": "환풍기를 오래 돌리고, 문과 변기 뚜껑을 닫아 두세요.",
          "tags": [
            "house",
            "item",
            "water",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D78",
            "locator": "피하라는 집 구조 세 가지"
          }
        ],
        "references": []
      },
      {
        "id": "house-bath-side",
        "title": "화장실이 집 가장자리에 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "bath-side"
        },
        "then": {
          "statement": "집의 중심은 비워 두고 화장실은 바깥쪽에 두는 편을 좋게 본다.",
          "easy": "습한 기운이 집 한가운데로 번지지 않는 배치예요. 집의 중심이 맑게 남아 있어요.",
          "remedy": "문은 닫아 두는 습관을 들이면 더 좋아요.",
          "tags": [
            "house",
            "item",
            "water",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D78",
            "locator": "피하라는 집 구조 세 가지"
          }
        ],
        "references": []
      },
      {
        "id": "house-bath-dry",
        "title": "화장실이 잘 말라요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "bath-dry"
        },
        "then": {
          "statement": "욕실의 냄새와 습기를 꺼린다.",
          "easy": "물기가 고이지 않아 집 전체의 공기가 맑아요. 화장실에서 가장 중요한 것을 이미 지키고 있어요.",
          "tags": [
            "house",
            "item",
            "water",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-bath-damp",
        "title": "화장실이 습하고 냄새가 나요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "bath-damp"
        },
        "then": {
          "statement": "욕실에서 냄새가 나면 재물과 건강의 기운에 좋지 않다고 한다.",
          "easy": "습기와 냄새는 집의 기운을 무겁게 만든다고 봐요. 풍수에서 건강과 살림을 이야기할 때 빠지지 않는 자리예요.",
          "remedy": "씻은 뒤 물기를 밀어 내고 환풍기를 삼십 분 더 돌려 보세요. 배수구 청소도 함께 해 주세요.",
          "tags": [
            "house",
            "item",
            "water",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-light-bright",
        "title": "낮에 햇볕이 잘 들어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "light-bright"
        },
        "then": {
          "statement": "거실은 햇볕이 잘 들고 바람이 통해야 한다고 한다.",
          "easy": "양의 기운이 넉넉한 집이에요. 볕이 드는 거실에는 사람이 모이고, 식구의 기분도 함께 밝아져요.",
          "remedy": "볕이 가장 오래 드는 자리에 의자를 하나 두고 하루 십 분 앉아 보세요.",
          "tags": [
            "house",
            "item",
            "living",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          },
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          }
        ],
        "references": []
      },
      {
        "id": "house-light-dim",
        "title": "낮에도 어두워요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "light-dim"
        },
        "then": {
          "statement": "어두운 방위는 밝고 따뜻한 분위기로 채우라고 한다.",
          "easy": "음의 기운이 짙어 가라앉기 쉬운 집으로 봐요. 어두움은 조명으로 꽤 많이 바꿀 수 있어요.",
          "remedy": "창을 가린 가구를 옮기고, 구석에 노란빛 스탠드를 하나 켜 두세요. 벽과 천은 밝은색이 좋아요.",
          "tags": [
            "house",
            "item",
            "living",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-air-through",
        "title": "바람이 잘 통해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "air-through"
        },
        "then": {
          "statement": "거실은 바람이 잘 통하게 하고 창을 가구로 가리지 말라고 한다.",
          "easy": "묵은 기운이 나가고 새 기운이 들어오는 길이 있어요. 집이 숨을 쉬니 머리도 맑아져요.",
          "remedy": "아침저녁으로 십 분씩 맞바람을 들여 보세요.",
          "tags": [
            "house",
            "item",
            "living",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-air-stuffy",
        "title": "공기가 잘 통하지 않아요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "air-stuffy"
        },
        "then": {
          "statement": "바람이 통하지 않으면 기운이 고인다고 본다.",
          "easy": "기운이 고여 있는 집으로 봐요. 까닭 없이 몸이 무겁고 졸린 날이 많다면 공기부터 바꿔 보세요.",
          "remedy": "창을 연 뒤 선풍기를 바깥쪽으로 틀어 보세요. 요리한 뒤에는 꼭 환기하세요.",
          "tags": [
            "house",
            "item",
            "living",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-sofa-wall",
        "title": "소파가 벽을 등지고 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "sofa-wall"
        },
        "then": {
          "statement": "산을 등지고 물을 앞에 두는 배산임수의 생각을 거실에 옮긴 것이다.",
          "easy": "뒤가 든든하고 앞이 트인, 거실의 배산임수예요. 앉으면 마음이 놓이는 자리라 이야기가 길어져요.",
          "tags": [
            "house",
            "item",
            "living",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          }
        ],
        "references": []
      },
      {
        "id": "house-sofa-open",
        "title": "소파 뒤가 창이나 통로예요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "sofa-open"
        },
        "then": {
          "statement": "배산임수의 생각을 거실에 옮긴 것이다.",
          "easy": "등 뒤로 사람이나 바람이 지나가면 편히 기대기 어려워요. 기운을 받쳐 줄 뒷산이 없는 모양으로 봐요.",
          "remedy": "소파를 벽 쪽으로 돌리거나, 뒤에 낮은 책장을 두어 기댈 곳을 만들어 보세요.",
          "tags": [
            "house",
            "item",
            "living",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          }
        ],
        "references": []
      },
      {
        "id": "house-room-space",
        "title": "빈자리가 넉넉해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "room-space"
        },
        "then": {
          "statement": "쓰지 않는 물건을 치워 빛과 공기가 다닐 길을 내라고 한다.",
          "easy": "기운이 막힘없이 도는 거실이에요. 비어 있는 자리가 있어야 새로운 일이 들어온다고 봐요.",
          "tags": [
            "house",
            "item",
            "living",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D77",
            "locator": "거울 · 부엌 풍수 기사"
          }
        ],
        "references": []
      },
      {
        "id": "house-room-full",
        "title": "물건이 가득해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "room-full"
        },
        "then": {
          "statement": "쓰지 않는 물건을 치워 빛과 공기가 다닐 길을 내라고 한다.",
          "easy": "기운이 다닐 길이 좁아져 새 기운이 들어올 자리가 없어요. 물건이 많을수록 해야 할 일도 많아 보여요.",
          "remedy": "한 달 동안 손대지 않은 물건을 한 상자만 골라 정리해 보세요.",
          "tags": [
            "house",
            "item",
            "living",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D77",
            "locator": "거울 · 부엌 풍수 기사"
          }
        ],
        "references": []
      },
      {
        "id": "house-front-open",
        "title": "앞이 시원하게 트여 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "front-open"
        },
        "then": {
          "statement": "집 앞이 트이고 물이나 들이 보이는 것을 좋게 본다.",
          "easy": "기운이 모이는 앞마당, 곧 명당이 넓은 집이에요. 멀리 내다보이는 만큼 생각도 넓어진다고 봐요.",
          "tags": [
            "house",
            "item",
            "around",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D85",
            "locator": "충살 · 양택사신사"
          }
        ],
        "references": []
      },
      {
        "id": "house-front-blocked",
        "title": "앞 건물에 막혀 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "front-blocked"
        },
        "then": {
          "statement": "집 앞이 트인 것을 좋게 본다.",
          "easy": "앞이 답답해 기운이 모일 자리가 좁은 집으로 봐요. 밖을 바꾸기 어려우니 창가를 가꾸는 것으로 채워요.",
          "remedy": "창가에 푸른 화분을 두어 가까운 풍경을 만들어 보세요. 바깥이 비치도록 창을 자주 닦는 것도 좋아요.",
          "tags": [
            "house",
            "item",
            "around",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D85",
            "locator": "충살 · 양택사신사"
          }
        ],
        "references": []
      },
      {
        "id": "house-front-corner",
        "title": "앞 건물 모서리가 똑바로 보여요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "front-corner"
        },
        "then": {
          "statement": "앞이나 옆 건물의 모서리가 바로 보이는 것을 각살(角殺)이라고 한다.",
          "easy": "뾰족한 모서리가 집을 겨누는 모양이라 날카로운 기운을 받는다고 봐요. 풍수에서 각살이라고 불러요.",
          "remedy": "그 창에 커튼을 달거나 잎이 둥근 화분을 두어 모서리가 바로 보이지 않게 해 보세요.",
          "tags": [
            "house",
            "item",
            "around",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          },
          {
            "id": "DV-D85",
            "locator": "충살 · 양택사신사"
          }
        ],
        "references": []
      },
      {
        "id": "house-back-firm",
        "title": "뒤에 산이나 건물이 받쳐 줘요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "back-firm"
        },
        "then": {
          "statement": "산을 등지면 뒤에서 오는 찬 바람이 약해진다고 한다.",
          "easy": "등 뒤가 든든한 배산의 모양이에요. 찬 바람을 막아 주고, 오래 살수록 자리가 잡히는 집으로 봐요.",
          "tags": [
            "house",
            "item",
            "around",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          }
        ],
        "references": []
      },
      {
        "id": "house-back-empty",
        "title": "뒤가 휑하게 비어 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "back-empty"
        },
        "then": {
          "statement": "산을 등지는 것을 좋게 본다.",
          "easy": "기댈 산이 없는 모양이라 마음 붙일 곳이 약하다고 봐요. 겨울바람이 바로 닿는 집이기도 해요.",
          "remedy": "집 뒤쪽 방에 책장이나 장롱처럼 묵직한 가구를 두어 등을 만들어 보세요.",
          "tags": [
            "house",
            "item",
            "around",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          }
        ],
        "references": []
      },
      {
        "id": "house-road-wrap",
        "title": "길이 집을 감싸고 돌아요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "road-wrap"
        },
        "then": {
          "statement": "길을 물에 견주어 감싸 도는 것을 좋게 본다. 양택에서는 길도 집을 둘러싼 네 요소에 넣는다.",
          "easy": "길은 물처럼 봐요. 물이 집을 안고 돌면 기운이 머무는 좋은 자리로 쳐요.",
          "tags": [
            "house",
            "item",
            "around",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D85",
            "locator": "충살 · 양택사신사"
          }
        ],
        "references": []
      },
      {
        "id": "house-road-straight",
        "title": "길이 집을 향해 곧장 와요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "road-straight"
        },
        "then": {
          "statement": "『양택십서』는 길이 집을 찌르는 어귀에 살지 말라고 한다.",
          "easy": "기운이 너무 세게 밀려드는 자리로 봐요. 밤에는 차 불빛과 소리도 바로 들어와요.",
          "remedy": "길 쪽 창에 두꺼운 커튼을 달고, 화분이나 울타리로 한 겹 가려 보세요.",
          "tags": [
            "house",
            "item",
            "around",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D85",
            "locator": "충살 · 양택사신사"
          }
        ],
        "references": []
      },
      {
        "id": "house-road-noisy",
        "title": "큰길 옆이라 시끄러워요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "road-noisy"
        },
        "then": {
          "statement": "큰길과 가까우면 소음과 먼지를 받는다고 해서 도로살이라고 한다.",
          "easy": "쉬지 않고 흐르는 기운 옆에 앉은 셈이라 몸이 쉬 지친다고 봐요. 소음과 먼지를 줄이는 것이 먼저예요.",
          "remedy": "잠자는 방을 길 반대쪽으로 두고, 창 틈에 문풍지를 붙여 보세요.",
          "tags": [
            "house",
            "item",
            "around",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          }
        ],
        "references": []
      },
      {
        "id": "house-size-empty",
        "title": "사람에 견줘 집이 넓어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "size-empty"
        },
        "then": {
          "statement": "오허(五虛)의 첫째 「宅大人少」이다.",
          "easy": "손길이 닿지 않는 빈자리가 생겨 기운이 흩어지기 쉬운 집이에요. 옛 풍수 책도 첫째로 꼽은 아쉬움이에요.",
          "remedy": "거의 쓰지 않는 방을 하나 골라 쓸 일을 정하고, 하루 한 번 불을 켜 주세요.",
          "tags": [
            "house",
            "item",
            "shape",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-size-full",
        "title": "집이 아담하고 사람이 넉넉해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "size-full"
        },
        "then": {
          "statement": "오실(五實)의 첫째 「宅小人多」이다.",
          "easy": "사람의 온기가 집을 채우는 모양이에요. 옛 풍수 책이 첫째로 꼽은 좋은 점이에요.",
          "remedy": "좁아서 불편하면 물건부터 줄여 보세요. 불편을 참는 것까지 좋다는 말은 아니에요.",
          "tags": [
            "house",
            "item",
            "shape",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-gate-empty",
        "title": "안에 견줘 현관이 커요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "gate-empty"
        },
        "then": {
          "statement": "오허(五虛)의 둘째 「宅門大內小」이다.",
          "easy": "들어오는 기운에 견줘 담을 그릇이 작은 모양이에요. 겉으로 나가는 일이 많고 안이 비기 쉽다고 봐요.",
          "remedy": "현관에 중문이나 긴 수납장을 두어 안쪽과 한 번 나눠 보세요.",
          "tags": [
            "house",
            "item",
            "shape",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-gate-full",
        "title": "집에 견줘 현관이 아담해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "gate-full"
        },
        "then": {
          "statement": "오실(五實)의 둘째 「宅大門小」이다.",
          "easy": "들어온 기운을 안에서 넉넉히 품는 모양이에요. 겉보다 속이 알찬 집으로 봐요.",
          "tags": [
            "house",
            "item",
            "shape",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-wall-empty",
        "title": "벽이나 창틀에 손볼 곳이 있어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "wall-empty"
        },
        "then": {
          "statement": "오허(五虛)의 셋째 「牆院不完」이다.",
          "easy": "집을 감싸는 껍질이 새는 모양이라 기운도 온기도 함께 빠져나가요. 작은 틈부터 막으면 효과가 바로 느껴져요.",
          "remedy": "금이 가거나 물이 새는 곳을 하나 찾아 고칠 날을 정해 보세요. 위험해 보이면 전문가에게 먼저 보여 주세요.",
          "tags": [
            "house",
            "item",
            "shape",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-wall-full",
        "title": "벽과 창틀이 온전해요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "wall-full"
        },
        "then": {
          "statement": "오실(五實)의 셋째 「牆院完全」이다.",
          "easy": "집을 감싸는 껍질이 튼튼해 기운이 새지 않아요. 잘 손보며 지내는 집이에요.",
          "tags": [
            "house",
            "item",
            "shape",
            "good"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-yard-empty",
        "title": "집채보다 마당이 훨씬 넓어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "yard-empty"
        },
        "then": {
          "statement": "오허(五虛)의 다섯째 「宅地多屋少」이다.",
          "easy": "사람 사는 자리보다 빈 땅이 커서 돌보는 힘이 흩어진다고 봐요.",
          "remedy": "마당 한쪽을 정해 화단이나 의자를 두고, 나머지는 손이 덜 가게 정리해 보세요.",
          "tags": [
            "house",
            "item",
            "shape",
            "care"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-facing",
        "title": "집의 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "facing"
        },
        "then": {
          "statement": "집이 바라보는 쪽(향)은 거실의 큰 창이 난 쪽으로 정한다. 등진 쪽은 좌(坐)라고 한다. 방향마다의 풀이는 볕이 드는 시간과 옛 풍수의 말을 함께 살폈다.",
          "easy": "거실의 큰 창이 난 쪽을 집의 방향으로 봤어요. 볕이 드는 시간과 풍수에서 하는 말을 함께 살폈어요.",
          "tags": [
            "house",
            "note",
            "note-facing"
          ]
        },
        "sources": [
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          },
          {
            "id": "DV-D76",
            "locator": "「생활 속의 풍수지리」"
          },
          {
            "id": "DV-D79",
            "locator": "방향마다의 장단점"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-three-parts",
        "title": "문과 안방, 부엌의 짝",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "three-parts"
        },
        "then": {
          "statement": "『양택삼요』는 문(門), 안방(主), 부엌(竈)을 집의 세 요소로 꼽는다. 여덟 방위를 북·동·남동·남의 동사택과 북서·남서·북동·서의 서사택으로 나누고, 세 요소가 같은 무리에 있으면 좋게 본다. 문이 있는 쪽의 괘와 방이 있는 쪽의 괘를 견주면 생기·천의·연년·복위와 화해·육살·오귀·절명 여덟 가지가 나온다.",
          "easy": "집 한가운데에서 볼 때 현관과 안방, 부엌이 놓인 쪽을 괘로 바꾸고, 현관의 괘와 방의 괘를 견줘 여덟 가지로 나눴어요.",
          "tags": [
            "house",
            "note",
            "note-three-parts"
          ]
        },
        "sources": [
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          },
          {
            "id": "DV-D74",
            "locator": "「八星」與「八方」的風水 · 宅命相配"
          },
          {
            "id": "DV-D75",
            "locator": "팔택론의 이론적 배경"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-birth-gua",
        "title": "태어난 해로 보는 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "birth-gua"
        },
        "then": {
          "statement": "태어난 해와 성별로 본명괘를 정하고, 그 괘에서 여덟 방위를 견준다. 1924~1983년은 중원, 1984년부터는 하원이다. 한 해는 입춘에 바뀌는 것으로 셈했다. 음력 설에 바뀐다고 보는 곳도 있다.",
          "easy": "태어난 해와 성별로 나의 괘를 정하고, 그 괘에서 여덟 방향을 견줬어요. 해는 입춘에 바뀌는 것으로 셈했어요.",
          "tags": [
            "house",
            "note",
            "note-birth-gua"
          ]
        },
        "sources": [
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          },
          {
            "id": "DV-D74",
            "locator": "「八星」與「八方」的風水 · 宅命相配"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-head",
        "title": "머리 두는 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "head"
        },
        "then": {
          "statement": "양택에서는 잘 때 동쪽으로 머리를 두라고 한다. 북쪽을 꺼리는 것은 널리 전해지는 풍습이고 따로 확인한 글은 없다. 침대 머리의 방향은 말하는 곳마다 달라서, 태어난 해를 넣으면 나의 괘로 본 방향을 먼저 따른다.",
          "easy": "머리 두는 방향은 말하는 곳마다 달라요. 태어난 해를 넣으면 나에게 맞는 방향을 먼저 따랐어요.",
          "tags": [
            "house",
            "note",
            "note-head"
          ]
        },
        "sources": [
          {
            "id": "DV-D73",
            "locator": "대문 · 안방 · 부엌"
          },
          {
            "id": "DV-D84",
            "locator": "현관 · 거실 · 침실 · 주방 · 욕실"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-objection",
        "title": "옛 책의 다른 말",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "objection"
        },
        "then": {
          "statement": "『宅經』에는 팔택이 옛 경전과 어긋난다는 말이 있다. 팔택은 오늘날 가장 널리 쓰이는 방위법이라 넣었다. 팔택을 쓰는 곳 가운데는 부엌의 불 자리를 나쁜 방위에 두라고 해서 『양택삼요』와 반대로 말하는 곳도 있다. 여기서는 『양택삼요』를 따랐다.",
          "easy": "태어난 해로 방향을 정하는 법은 가장 널리 쓰이지만, 옛 책끼리도 말이 달라요. 부엌 자리를 거꾸로 보는 책도 있어요. 여기서는 『양택삼요』 쪽을 따랐어요.",
          "tags": [
            "house",
            "note",
            "note-objection"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          },
          {
            "id": "DV-D74",
            "locator": "「八星」與「八方」的風水 · 宅命相配"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-repair",
        "title": "고치며 사는 집",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "repair"
        },
        "then": {
          "statement": "원문은 집이 좋더라도 고치고 옮겨야 번창한다고 한다(修移乃昌).",
          "easy": "집은 고치며 살수록 좋아진다고 했어요. 한 번에 다 바꾸지 않아도 돼요.",
          "tags": [
            "house",
            "note",
            "note-repair"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-person",
        "title": "사람과 집",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "person"
        },
        "then": {
          "statement": "원문은 사람은 집에 의지해 서고 집은 사람으로 산다고 한다(人因宅而立).",
          "easy": "사람은 집에 기대어 서고, 집은 사람 덕에 산다고 했어요. 방향보다 지내는 사람이 먼저예요.",
          "tags": [
            "house",
            "note",
            "note-person"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 五虛五實"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-moved",
        "title": "이사 온 쪽으로 보는 법",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "moved"
        },
        "then": {
          "statement": "『宅經』은 집의 모양이나 문이 아니라 옮겨 온 길로 집의 음양을 정한다. 양의 집은 남동에서 서까지를 넓고 두텁게, 나머지를 낮고 조용하게 쓰고, 음의 집은 거꾸로 쓴다. 두 그림의 스물네 자리는 꼭 반 바퀴 돌아 있다. 책에 적힌 죽음과 병, 가난의 말은 옮기지 않았다.",
          "easy": "옛 책은 집의 생김새보다 어느 쪽에서 옮겨 왔는지를 먼저 봤어요. 마지막 이사만 보고 셈했어요.",
          "tags": [
            "house",
            "note",
            "note-moved"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 入陰·入陽 · 卷下 스물네 자리"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-flying",
        "title": "지은 때와 앉은 방향으로 보는 법",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "flying"
        },
        "then": {
          "statement": "현공비성은 스무 해마다 바뀌는 운과 스물네 방위로 별 아홉을 집에 놓는다. 자리의 가운데 아홉 도를 벗어나 앉은 집은 체괘의 별을 쓴다. 논문의 서울 건물 세 채와 9운의 스물네 방위 표로 셈을 맞춰 보았다. 지은 때로 볼지 들어와 산 때로 볼지는 말하는 곳마다 다르고, 이 법 자체에 근거가 모자란다는 비판도 있다. 여기서는 논문을 따라 지은 때로 본다.",
          "easy": "스무 해마다 힘 있는 기운이 바뀐다고 보는 방법이에요. 지은 때로 셈했고, 크게 고친 집은 고친 때를 넣으면 돼요.",
          "tags": [
            "house",
            "note",
            "note-flying"
          ]
        },
        "sources": [
          {
            "id": "DV-D100",
            "locator": "2.2 이기적 풍수 · Ⅲ 적용사례"
          },
          {
            "id": "DV-D58",
            "locator": "玄空飛星 · 替卦"
          },
          {
            "id": "DV-D101",
            "locator": "「靑囊奧語」 첫 네 구"
          },
          {
            "id": "DV-D102",
            "locator": "초록"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-year-stars",
        "title": "해와 달의 쪽",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "year-stars"
        },
        "then": {
          "statement": "해의 아홉 별은 『협기변방서』의 셈을 따르고, 달마다 손보기 좋은 쪽은 『宅經』의 다달 생기 방위를 따른다. 해는 입춘에, 달은 절기에 바뀐다. 태세와 세파, 삼살이 드는 쪽은 별이 좋아도 공사를 미루는 쪽으로 둔다.",
          "easy": "해는 입춘에, 달은 절기에 바뀌는 것으로 셈했어요.",
          "tags": [
            "house",
            "note",
            "note-year-stars"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷八 三元年九星入中宮 · 卷三 太歲 · 歲破 · 三煞"
          },
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 다달의 生氣·死氣"
          }
        ],
        "references": []
      }
    ]
  }
];
