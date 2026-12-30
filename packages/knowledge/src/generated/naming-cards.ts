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
          "remedy": "이미 쓰는 이름이라면 바꿀 까닭은 되지 않아요. 새로 짓는 이름이라면 아래의 추천과 어울리는 첫소리를 살펴보세요.",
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
          "easy": "ㄹ은 『훈민정음 해례본』이 기운을 따로 적지 않은 소리예요. 여기서는 혀에서 나는 다른 소리를 따라 불로 봤어요.",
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
      },
      {
        "id": "naming-note-tone",
        "title": "홀소리와 첫소리의 느낌",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "tone"
        },
        "then": {
          "statement": "ㅏ·ㅗ 무리는 양, ㅓ·ㅜ 무리는 음으로 본다. 첫소리는 나는 자리로 나눈다. 양과 음이 섞인 이름을 고르게 보는 것은 요즘 작명의 방식이고, 느낌의 말은 이 서비스가 썼다.",
          "easy": "홀소리의 밝고 깊음, 첫소리가 나는 자리로 이름의 첫인상을 읽어요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D64",
            "locator": "「制字解」 ㅏㅗ는 陽, ㅓㅜ는 陰"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-numbers",
        "title": "81수리와 네 시기의 수",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "numbers"
        },
        "then": {
          "statement": "이름 두 글자의 합(원격)·성과 첫 글자의 합(형격)·성과 끝 글자의 합(이격)·모두의 합(정격)을 초년·청년·중년·말년의 수로 본다. 수마다의 길흉은 자료 셋이 달라 셋의 평균으로 갈랐다. 이 방법은 1920년대 후반 일본에서 나왔고, 송나라 채침의 81수와 견주면 27개의 길흉이 반대다. 짧은 풀이는 이 서비스가 새로 썼다.",
          "easy": "획수를 더한 수로 인생의 네 시기를 읽는 방법이에요. 요즘 작명소가 가장 널리 쓰지만 자료마다 길흉이 달라, 셋을 견줘 많은 쪽을 따랐어요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D69",
            "locator": "五格 — 吉數·凶數"
          },
          {
            "id": "DV-D70",
            "locator": "八十一數"
          },
          {
            "id": "DV-D71",
            "locator": "81수리와 네 격"
          },
          {
            "id": "NM-P01",
            "locator": "초록: 81수리의 유래"
          },
          {
            "id": "NM-P03",
            "locator": "초록: 채침 81수와의 비교"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-strokes",
        "title": "획수는 원획으로 세요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "strokes"
        },
        "then": {
          "statement": "부수를 강희자전의 본디 꼴로 되돌려 센다(氵는 水 4획, 艹는 艸 6획). 획수가 홀수면 양, 짝수면 음이고, 이름 안에 양과 음이 섞이면 좋게 본다.",
          "easy": "쓰는 획수가 아니라 옛 자전의 본디 획수로 세요. 홀수와 짝수가 섞이면 균형이 맞다고 봐요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D12",
            "locator": "Unihan kRSUnicode"
          },
          {
            "id": "DV-D71",
            "locator": "원획과 획수 음양"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-three-elements",
        "title": "삼원오행",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "three-elements"
        },
        "then": {
          "statement": "성의 획수에 1을 더한 수(천), 성과 첫 글자의 합(인), 이름 두 글자의 합(지)의 끝수를 오행으로 바꿔(1·2 목, 3·4 화, 5·6 토, 7·8 금, 9·0 수) 서로 돕는지 본다. 일본의 오격 성명학에서 온 방법이다.",
          "easy": "획수의 끝수를 다섯 기운으로 바꿔 위아래가 서로 돕는지 봐요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D69",
            "locator": "三才"
          },
          {
            "id": "DV-D70",
            "locator": "三才五格"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-hanja-element",
        "title": "한자의 오행은 부수로 봐요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "hanja-element"
        },
        "then": {
          "statement": "나무·풀·대·벼 부수는 목, 불·해는 화, 흙·산·밭은 토, 쇠·옥·칼은 금, 물·비·얼음·물고기는 수로 본다. 그 밖의 부수는 책마다 말이 달라 오행을 붙이지 않는다.",
          "easy": "글자의 부수가 나무, 불, 흙, 쇠, 물과 바로 이어질 때만 기운을 붙였어요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 자원오행"
          },
          {
            "id": "DV-D12",
            "locator": "Unihan kRSUnicode"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-candidates",
        "title": "이름 후보는 글자의 뜻으로 지었어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "candidates"
        },
        "then": {
          "statement": "이름과 바람의 말은 이 서비스가 지었다. 이름이 재능이나 건강, 외모를 만들어 준다는 근거는 없다. 한자는 모두 인명용 한자 목록에 있다.",
          "easy": "뜻이 좋은 글자를 골라 새로 지은 이름이에요. 이름이 그 특성을 만들어 준다는 근거는 없으니, 바람을 담는다고 봐 주세요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D68",
            "locator": "인명용 한자 목록"
          },
          {
            "id": "DV-D82",
            "locator": "작명법의 갈래"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-avoided",
        "title": "쓰지 말라는 글자 목록은 따르지 않았어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "avoided"
        },
        "then": {
          "statement": "불용문자는 목록마다 글자가 다르고 근거를 적지 않는다. 뜻이 어두운 글자에만 표시를 붙였다. 같은 항렬의 돌림자가 있으면 집안의 규칙이 먼저다.",
          "easy": "흔히 말하는 불용문자는 목록마다 달라서 따르지 않고, 뜻이 어두운 글자만 알려 드려요. 돌림자가 있으면 그것이 먼저예요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D82",
            "locator": "작명법의 비판"
          },
          {
            "id": "DV-D71",
            "locator": "불용문자"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-saju",
        "title": "사주와 이름을 함께 보는 방법",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "saju"
        },
        "then": {
          "statement": "태어난 날의 천간(일간) 오행으로 성향을, 여덟 글자의 오행 수로 많은 기운(셋부터)과 없는 기운을 본다. 이름의 소리와 한자가 억부 용신을 채우는지를 먼저 보고, 모자란 것을 무조건 채우지는 않는다. 이미 많은 기운을 이름이 또 더하면 점수를 낮추고, 없던 기운을 더하면 높인다. 이 무게와 성향·울림의 말은 이 서비스가 정했다.",
          "easy": "사주에 필요한 기운을 이름이 담았는지 먼저 보고, 많은 기운을 또 더하는지와 없던 기운을 보태는지를 함께 봐요. 무게는 이 서비스가 정한 기준이에요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 용신을 자원오행에 적용하자는 제안"
          },
          {
            "id": "DV-D91",
            "locator": "모자란 것보다 필요한 기운을 먼저 보자는 글"
          },
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」"
          }
        ],
        "references": []
      },
      {
        "id": "naming-note-family",
        "title": "부모님의 사주와 이름을 함께 보는 방법",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "name.note",
          "op": "eq",
          "value": "family"
        },
        "then": {
          "statement": "부모의 사주를 함께 본다는 작명소는 있으나 셈법을 밝힌 곳은 찾지 못했다. 그래서 셈법은 이 서비스가 정했다. 부모의 일간 오행과 아이의 일간(또는 이름 첫 글자의 오행)의 생극, 부모에게 많은 오행이 아이의 용신을 채우는지, 아이의 사주를 모르면 부모의 여덟 글자를 모아 가장 적은 오행을 이름이 담았는지를 본다. 많은 오행으로 필요한 오행을 채우는 견줌은 『命理探原』의 합혼 방법을 빌렸다. 부모와 겹치는 글자는 알리기만 한다. 부모와 똑같은 이름은 출생신고가 수리되지 않는다는 안내를 따랐다.",
          "easy": "부모님의 사주를 함께 보는 작명소는 많지만 방법을 밝힌 곳은 없었어요. 그래서 부모님과 아이의 기운이 서로 돕는지, 이름이 식구에게 적은 기운을 담았는지를 보는 기준을 이 서비스가 직접 정했어요.",
          "tags": [
            "naming",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D87",
            "locator": "부모의 사주를 더해 이름을 설계한다는 안내"
          },
          {
            "id": "DV-D88",
            "locator": "부모정보 접수와 가족의 같은 글자·항렬자 검토"
          },
          {
            "id": "DV-D89",
            "locator": "부모와 같은 이름의 출생신고 · 조상 이름의 글자"
          },
          {
            "id": "DV-D90",
            "locator": "초록: 부모와 자녀 사주의 상관관계"
          },
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」"
          }
        ],
        "references": []
      }
    ]
  }
];
