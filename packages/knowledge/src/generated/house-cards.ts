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
        "id": "house-size-empty",
        "title": "사람에 견줘 집이 넓다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "size-empty"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 첫째 허이다. 원문은 「宅大人少」라고 한다. 집은 큰데 사람이 적다는 말이다.",
          "easy": "쓰는 사람보다 집이 넓은 것을 첫째 빈 점으로 꼽았어요. 손길이 닿지 않는 자리가 생긴다는 말로 읽을 수 있어요.",
          "remedy": "요즘 거의 쓰지 않은 방이나 구석을 하나 골라 쓸 일을 정하거나 비워 보세요.",
          "tags": [
            "house",
            "item",
            "empty"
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
        "title": "집이 아담하고 사람이 넉넉하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "size-full"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 첫째 실이다. 원문은 「宅小人多」라고 한다. 집은 작은데 사람이 많다는 말이다.",
          "easy": "집이 아담하고 사람이 넉넉한 것을 첫째 찬 점으로 꼽았어요. 좁을수록 좋다는 말은 아니에요. 지내기 불편하면 그것부터 풀어 주세요.",
          "tags": [
            "house",
            "item",
            "full"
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
        "title": "안에 견줘 문이 크다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "gate-empty"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 둘째 허이다. 원문은 「宅門大內小」라고 한다. 대문은 크고 안은 작다는 말이다.",
          "easy": "문은 큰데 안이 작은 것을 둘째 빈 점으로 꼽았어요. 겉과 속이 어울리지 않는 집으로 읽을 수 있어요.",
          "remedy": "현관에 쌓인 신발과 짐을 치워, 들어서는 자리와 안쪽을 편하게 이어 보세요.",
          "tags": [
            "house",
            "item",
            "empty"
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
        "title": "집에 견줘 문이 아담하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "gate-full"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 둘째 실이다. 원문은 「宅大門小」라고 한다. 집은 크고 문은 작다는 말이다.",
          "easy": "집은 큰데 문이 아담한 것을 둘째 찬 점으로 꼽았어요. 속이 겉보다 넉넉한 집으로 읽을 수 있어요.",
          "tags": [
            "house",
            "item",
            "full"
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
        "title": "담이나 벽이 온전하지 않다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "wall-empty"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 셋째 허이다. 원문은 「牆院不完」라고 한다. 담과 뜰이 온전하지 않다는 말이다.",
          "easy": "담과 마당 둘레가 온전하지 않은 것을 셋째 빈 점으로 꼽았어요. 요즘 집이라면 벽과 창, 문틀을 떠올리면 돼요.",
          "remedy": "금이 가거나 물이 새는 곳을 하나 찾아 고칠 날을 정해 보세요. 위험해 보이면 전문가에게 먼저 보여 주세요.",
          "tags": [
            "house",
            "item",
            "empty"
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
        "title": "담과 벽이 온전하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "wall-full"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 셋째 실이다. 원문은 「牆院完全」라고 한다. 담과 뜰이 온전하다는 말이다.",
          "easy": "담과 마당 둘레가 온전한 것을 셋째 찬 점으로 꼽았어요. 잘 손보며 지내는 집으로 읽을 수 있어요.",
          "tags": [
            "house",
            "item",
            "full"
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
        "id": "house-hearth-empty",
        "title": "물 쓰는 곳과 불 쓰는 곳이 불편하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "hearth-empty"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 넷째 허이다. 원문은 「井灶不處」라고 한다. 處를 자리 잡다로 읽었다. 글자의 뜻이 분명하지 않다.",
          "easy": "우물과 부뚜막이 제자리에 있지 않은 것을 넷째 빈 점으로 꼽았어요. 끝 글자의 뜻이 분명하지 않아서, 제자리가 아니라는 말로 우리가 풀어 읽었어요.",
          "remedy": "부엌에서 자주 부딪히거나 걸리는 물건 하나를 옮겨 보세요. 가스와 전기는 손대지 말고 전문가에게 맡기세요.",
          "tags": [
            "house",
            "item",
            "empty"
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
        "title": "마당은 넓은데 집채가 작다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.item",
          "op": "eq",
          "value": "yard-empty"
        },
        "then": {
          "statement": "오허오실(五虛五實)의 다섯째 허이다. 원문은 「宅地多屋少」라고 한다. 땅은 많고 집채는 적으며 마당이 넓다는 말이다.",
          "easy": "땅과 마당은 넓은데 집채가 적은 것을 다섯째 빈 점으로 꼽았어요. 돌보지 못하는 땅이 많다는 말로 읽을 수 있어요.",
          "remedy": "마당에서 버려둔 자리 하나를 골라 치우거나 심을 것을 정해 보세요.",
          "tags": [
            "house",
            "item",
            "empty"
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
        "id": "house-note-repair",
        "title": "집은 고치며 산다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "repair"
        },
        "then": {
          "statement": "원문은 집이 좋더라도 고치고 옮겨야 번창한다고 한다(修移乃昌).",
          "easy": "빈 점은 나쁜 운이 아니라 손볼 곳으로 봐 주세요. 이 책도 좋은 집이라도 고쳐 가며 살아야 한다고 했어요.",
          "tags": [
            "house",
            "repair"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 修移乃昌"
          }
        ],
        "references": []
      },
      {
        "id": "house-note-person",
        "title": "사람과 집은 서로 돕는다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "house.note",
          "op": "eq",
          "value": "person"
        },
        "then": {
          "statement": "원문은 사람과 집이 서로 돕는다고 한다(人宅相扶).",
          "easy": "사람과 집이 서로 돕는다고 했어요. 집 하나로 사는 사람의 일을 정하지 않아요.",
          "tags": [
            "house",
            "person"
          ]
        },
        "sources": [
          {
            "id": "DV-D63",
            "locator": "『宅經』 卷上 人宅相扶"
          }
        ],
        "references": []
      }
    ]
  }
];
