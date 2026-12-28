// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { RuleCardDocument } from '../schema';

export const NAMING_CARDS: RuleCardDocument[] = [
  {
    "kind": "ruleCards",
    "id": "naming",
    "title": "이름 풀이 규칙",
    "cards": [
      {
        "id": "naming-flow-generating",
        "title": "이웃한 소리가 서로 돕는다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.flow",
          "op": "eq",
          "value": "generating"
        },
        "then": {
          "statement": "이웃한 첫소리의 오행이 상생이거나 같고, 상극은 없다. 이름의 이웃한 소리에 상생·상극을 보는 것은 요즘 성명학의 방식이고, 이렇게 하라는 옛 글은 찾지 못했다.",
          "easy": "이웃한 글자의 첫소리가 서로 돕는 사이예요. 소리가 부드럽게 이어지는 이름으로 읽어요.",
          "tags": [
            "naming",
            "flow",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "CM-D06",
            "locator": "卷二 「論相生」·「論相剋」"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          },
          {
            "id": "NM-B02"
          }
        ]
      },
      {
        "id": "naming-flow-same",
        "title": "소리가 모두 같은 오행이다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.flow",
          "op": "eq",
          "value": "same"
        },
        "then": {
          "statement": "첫소리의 오행이 모두 같다(비화). 이름의 이웃한 소리에 상생·상극을 보는 것은 요즘 성명학의 방식이고, 이렇게 하라는 옛 글은 찾지 못했다. 같은 오행이 겹치는 것을 좋게 볼지는 책마다 말이 다르다.",
          "easy": "글자의 첫소리가 모두 같은 기운이에요. 그 기운이 또렷한 이름으로 읽고, 좋고 나쁨을 가르지는 않아요.",
          "tags": [
            "naming",
            "flow"
          ]
        },
        "sources": [
          {
            "id": "CM-D06",
            "locator": "卷二 「論相生」·「論相剋」"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          },
          {
            "id": "NM-B02"
          }
        ]
      },
      {
        "id": "naming-flow-mixed",
        "title": "돕는 소리와 누르는 소리가 함께 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.flow",
          "op": "eq",
          "value": "mixed"
        },
        "then": {
          "statement": "이웃한 첫소리에 상생과 상극이 함께 있다. 이름의 이웃한 소리에 상생·상극을 보는 것은 요즘 성명학의 방식이고, 이렇게 하라는 옛 글은 찾지 못했다.",
          "easy": "서로 돕는 소리와 서로 누르는 소리가 함께 있어요. 한쪽으로 치우쳐 읽지 않아요.",
          "tags": [
            "naming",
            "flow"
          ]
        },
        "sources": [
          {
            "id": "CM-D06",
            "locator": "卷二 「論相生」·「論相剋」"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          },
          {
            "id": "NM-B02"
          }
        ]
      },
      {
        "id": "naming-flow-controlling",
        "title": "이웃한 소리가 서로 누른다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.flow",
          "op": "eq",
          "value": "controlling"
        },
        "then": {
          "statement": "이웃한 첫소리의 오행이 상극이고 상생은 없다. 이름의 이웃한 소리에 상생·상극을 보는 것은 요즘 성명학의 방식이고, 이렇게 하라는 옛 글은 찾지 못했다.",
          "easy": "이웃한 글자의 첫소리가 서로 누르는 사이예요. 작명소에서는 덜 좋게 보는 모양이지만, 이름의 좋고 나쁨이 이것으로 정해지지는 않아요.",
          "caution": true,
          "remedy": "이미 쓰는 이름이라면 바꿀 까닭은 되지 않아요. 새로 짓는 이름이라면 아래의 어울리는 첫소리를 참고해 보세요.",
          "tags": [
            "naming",
            "flow"
          ]
        },
        "sources": [
          {
            "id": "CM-D06",
            "locator": "卷二 「論相生」·「論相剋」"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          },
          {
            "id": "NM-B02"
          }
        ]
      },
      {
        "id": "naming-needed-fills",
        "title": "필요한 기운의 소리가 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.needed",
          "op": "eq",
          "value": "fills"
        },
        "then": {
          "statement": "첫소리 가운데 억부 용신과 같은 오행이 있다. 용신을 이름에 잇자는 논문은 한자의 뜻(자원오행)에 쓰자고 하고, 첫소리에 쓰는 것은 요즘 작명의 방식이다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이름의 첫소리에 내게 필요한 기운이 들어 있어요.",
          "tags": [
            "naming",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 용신을 자원오행에 적용하자는 제안"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          }
        ]
      },
      {
        "id": "naming-needed-supports",
        "title": "필요한 기운을 낳는 소리가 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.needed",
          "op": "eq",
          "value": "supports"
        },
        "then": {
          "statement": "첫소리에 억부 용신은 없고, 용신을 낳는 오행이 있다. 용신을 이름에 잇자는 논문은 한자의 뜻(자원오행)에 쓰자고 하고, 첫소리에 쓰는 것은 요즘 작명의 방식이다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이름의 첫소리에 내게 필요한 기운을 북돋우는 소리가 들어 있어요.",
          "tags": [
            "naming",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 용신을 자원오행에 적용하자는 제안"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          }
        ]
      },
      {
        "id": "naming-needed-assists",
        "title": "필요한 기운과 같은 쪽의 소리가 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.needed",
          "op": "eq",
          "value": "assists"
        },
        "then": {
          "statement": "첫소리에 억부 용신이나 그것을 낳는 오행은 없고, 강약을 고르게 하는 방향이 같은 오행이 있다. 용신을 이름에 잇자는 논문은 한자의 뜻(자원오행)에 쓰자고 하고, 첫소리에 쓰는 것은 요즘 작명의 방식이다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "내게 필요한 기운은 아니지만, 같은 쪽에서 거드는 소리가 이름에 들어 있어요.",
          "tags": [
            "naming",
            "needed-element"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 용신을 자원오행에 적용하자는 제안"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          }
        ]
      },
      {
        "id": "naming-needed-none",
        "title": "필요한 기운의 소리가 없다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.needed",
          "op": "eq",
          "value": "none"
        },
        "then": {
          "statement": "첫소리에 억부 용신도, 같은 방향의 오행도 없다. 용신을 이름에 잇자는 논문은 한자의 뜻(자원오행)에 쓰자고 하고, 첫소리에 쓰는 것은 요즘 작명의 방식이다. 용신은 학파 설정에 따라 달라질 수 있다. 없다고 해서 해롭다는 근거는 찾지 못했다.",
          "easy": "이름의 첫소리에는 내게 필요한 기운이 없어요. 나쁜 이름이라는 뜻이 아니고, 이름을 바꿀 까닭도 되지 않아요.",
          "tags": [
            "naming",
            "needed-element"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 용신을 자원오행에 적용하자는 제안"
          }
        ],
        "references": [
          {
            "id": "NM-B01"
          }
        ]
      },
      {
        "id": "naming-needed-unread",
        "title": "필요한 기운을 견주지 않는다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.needed",
          "op": "eq",
          "value": "unread"
        },
        "then": {
          "statement": "억부 용신을 확정하지 않은 사주라 이름의 소리와 견주지 않는다. 보류한 사주의 잠정 용신과 전왕 순세 용신은 쓰지 않는다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "필요한 기운을 하나로 정하지 않은 사주예요. 그래서 이름의 소리끼리만 봤어요. 나쁘다는 뜻은 아니에요.",
          "tags": [
            "naming",
            "needed-element"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 용신을 자원오행에 적용하자는 제안"
          }
        ],
        "references": []
      },
      {
        "id": "naming-needed-tentative",
        "title": "경계 사주의 용신으로 읽었다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.needed.tentative",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "강약이 중화에 가까운(경계) 사주의 잠정 용신으로 읽었다. 경계 사주는 어느 쪽으로 보느냐에 따라 용신이 바뀐다. 용신은 학파 설정에 따라서도 달라질 수 있다.",
          "easy": "내 사주는 힘이 한쪽으로 뚜렷하게 기울지 않았어요. 이런 사주는 보는 법에 따라 필요한 기운이 달라질 수 있어서, 필요한 기운을 두고 한 말은 가볍게 봐 주세요.",
          "tags": [
            "naming",
            "needed-element",
            "tentative"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 용신을 자원오행에 적용하자는 제안"
          }
        ],
        "references": []
      },
      {
        "id": "naming-method-differs",
        "title": "방식에 따라 오행이 다른 소리가 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.method.differs",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "ㅇ·ㅎ은 『훈민정음 해례본』에서 수(水), 요즘 작명소에서 토(土)이고, ㅁ·ㅂ·ㅍ은 해례본에서 토, 요즘 작명소에서 수다. 논문은 대체로 해례본을 지지하고, 요즘 배속을 옹호하는 논문은 찾지 못했다.",
          "easy": "이 이름에는 보는 방식에 따라 기운이 달라지는 소리(ㅇ·ㅎ·ㅁ·ㅂ·ㅍ)가 있어요. 방식을 바꿔 견줘 볼 수 있어요.",
          "tags": [
            "naming",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D64",
            "locator": "「制字解」 喉邃而潤，水也 · 脣方而合"
          },
          {
            "id": "NM-P07",
            "locator": "초록: 현행 작명 오행과 해례본 오행은 水와 土가 뒤바뀜"
          }
        ],
        "references": [
          {
            "id": "NM-P05"
          },
          {
            "id": "NM-P06"
          }
        ]
      },
      {
        "id": "naming-method-unstated",
        "title": "해례본이 오행을 적지 않은 소리가 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.method.unstated",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "ㄹ은 해례본이 반혀소리라고만 하고 오행을 적지 않았다. 혀소리를 따라 화(火)로 본다. 요즘 작명소도 화로 본다.",
          "easy": "ㄹ은 『훈민정음 해례본』이 기운을 따로 적지 않은 소리예요. 여기서는 혀에서 나는 다른 소리를 따라 화(火)로 봤어요.",
          "tags": [
            "naming",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D64",
            "locator": "「制字解」 舌銳而動，火也 (반혀소리는 오행이 없음)"
          }
        ],
        "references": []
      }
    ]
  }
];
