// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { RuleCardDocument } from '../schema';

export const GUNGHAP_CARDS: RuleCardDocument[] = [
  {
    "kind": "ruleCards",
    "id": "gunghap",
    "title": "궁합 규칙",
    "cards": [
      {
        "id": "gunghap-plain",
        "title": "두드러진 합·충·형과 채워 주는 기운이 없다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.needed.mine",
              "op": "in",
              "value": [
                "none",
                "unread"
              ]
            },
            {
              "fact": "pair.needed.partner",
              "op": "in",
              "value": [
                "none",
                "unread"
              ]
            },
            {
              "fact": "pair.filled.mine",
              "op": "eq",
              "value": "none"
            },
            {
              "fact": "pair.filled.partner",
              "op": "eq",
              "value": "none"
            },
            {
              "fact": "pair.dayStem.combination",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayStem.clash",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayStem.same",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.sixCombination",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.halfCombination",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.clash",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.punishment",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.same",
              "op": "eq",
              "value": false
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일간·일지에 합·충·형이나 같은 글자가 없고, 상대에게 많은 오행이 용신을 채우거나 없는 오행을 메우는 점도 나오지 않는다. 『命理探原』 「論男女合婚」도 채울 것이 없을 때 취할 것이 없다고만 하므로(无取) 좋고 나쁨으로 읽지 않는다.",
          "easy": "두 사람의 사주에는 눈에 띄게 끌어당기거나 부딪치는 점이 없어요. 나쁘다는 뜻이 아니라, 여기서 견준 네 가지(필요한 기운, 없는 기운, 타고난 기운, 배우자 자리)에서 두드러진 점이 없다는 뜻이에요.",
          "detail": "두 사람의 사주에는 눈에 띄게 끌어당기거나 부딪치는 점이 없어요. 나쁘다는 뜻이 아니라, 여기서 견준 네 가지(필요한 기운, 없는 오행, 일간, 배우자 자리)에서 두드러진 점이 없다는 뜻이에요.",
          "tags": [
            "gunghap",
            "plain"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 无取"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-adjust-only",
        "title": "맞춰 갈 점만 보인다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "any": [
                {
                  "fact": "pair.dayStem.clash",
                  "op": "eq",
                  "value": true
                },
                {
                  "fact": "pair.dayBranch.clash",
                  "op": "eq",
                  "value": true
                },
                {
                  "fact": "pair.dayBranch.punishment",
                  "op": "eq",
                  "value": true
                }
              ]
            },
            {
              "fact": "pair.needed.mine",
              "op": "in",
              "value": [
                "none",
                "unread"
              ]
            },
            {
              "fact": "pair.needed.partner",
              "op": "in",
              "value": [
                "none",
                "unread"
              ]
            },
            {
              "fact": "pair.filled.mine",
              "op": "neq",
              "value": "needed"
            },
            {
              "fact": "pair.filled.partner",
              "op": "neq",
              "value": "needed"
            },
            {
              "fact": "pair.dayStem.combination",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayStem.same",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.halfCombination",
              "op": "eq",
              "value": false
            },
            {
              "any": [
                {
                  "fact": "pair.dayBranch.punishment",
                  "op": "eq",
                  "value": true
                },
                {
                  "all": [
                    {
                      "fact": "pair.dayBranch.sixCombination",
                      "op": "eq",
                      "value": false
                    },
                    {
                      "fact": "pair.dayBranch.same",
                      "op": "eq",
                      "value": false
                    }
                  ]
                }
              ]
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일간·일지에 충이나 형이 있고, 합이나 채워 주는 오행처럼 잘 맞는 점으로 읽는 것은 나오지 않는다. 『命理探原』 「論男女合婚」도 채울 것이 없을 때 취할 것이 없다고만 하므로(无取) 해로운 사이로 읽지 않는다.",
          "easy": "이 비교에서는 맞춰 갈 점이 먼저 보여요. 잘 맞는 점이 없다는 뜻이 아니라, 여기서 견준 네 가지(필요한 기운, 없는 기운, 타고난 기운, 배우자 자리)에서는 찾지 못했다는 뜻이에요.",
          "detail": "이 비교에서는 맞춰 갈 점이 먼저 보여요. 잘 맞는 점이 없다는 뜻이 아니라, 여기서 견준 네 가지(필요한 기운, 없는 오행, 일간, 배우자 자리)에서는 찾지 못했다는 뜻이에요.",
          "tags": [
            "gunghap",
            "plain"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 无取"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-fills-mine",
        "title": "상대에게 많은 오행이 나의 용신",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.mine",
          "op": "eq",
          "value": "fills"
        },
        "then": {
          "statement": "상대의 여덟 글자에 가장 많은 오행(세 글자 이상)이 나의 억부 용신과 같다. 『命理探原』 「論男女合婚」은 두 사람의 오행을 견주어 덜고 보태라고 하고(以男女命之五行，斟酌损益), 필요한 오행이 많은 짝을 첫째로 친다(尽美). 세 글자 기준은 이 서비스가 정한 값이고, 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "상대에게 많은 기운이 내 사주에 필요한 기운이에요. 내게 모자란 것을 상대가 넉넉히 채워 주는, 가장 반가운 사이예요.",
          "detail": "상대에게 많은 기운이 내 사주에 필요한 기운(용신)이에요. 내게 모자란 것을 상대가 넉넉히 채워 주는, 가장 반가운 사이예요.",
          "tags": [
            "gunghap",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 尽美"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-supports-mine",
        "title": "상대에게 많은 오행이 나의 용신을 낳는다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.mine",
          "op": "eq",
          "value": "supports"
        },
        "then": {
          "statement": "상대의 여덟 글자에 가장 많은 오행(세 글자 이상)이 나의 억부 용신을 낳고, 일간에게 작용하는 방향도 용신과 같다. 『命理探原』 「論男女合婚」의 두 번째 등급(亦佳)이다. 용신을 낳더라도 방향이 반대면 이 등급을 주지 않는 것은 원문의 두 예를 보고 이 서비스가 정한 것이다(T10.2). 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "상대에게 많은 기운이 내게 필요한 기운을 북돋워 줘요. 곁에 있으면 힘이 나기 쉬운 사이예요.",
          "tags": [
            "gunghap",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 亦佳"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-assists-mine",
        "title": "상대에게 많은 오행이 나의 용신과 같은 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.mine",
          "op": "eq",
          "value": "assists"
        },
        "then": {
          "statement": "상대의 여덟 글자에 가장 많은 오행(세 글자 이상)이 나의 용신도, 용신을 낳는 오행도 아니지만 일간을 덜거나 돕는 방향은 같다. 『命理探原』 「論男女合婚」의 세 번째 등급(较次)이다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "상대에게 많은 기운이 내 사주의 치우침을 고르게 하는 데 조금 도움이 돼요. 크게 채워 주지는 않아도 은근히 힘이 되는 사이예요.",
          "tags": [
            "gunghap",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 较次"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-none-mine",
        "title": "상대에게 많은 오행이 나의 용신과 반대 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.mine",
          "op": "eq",
          "value": "none"
        },
        "then": {
          "statement": "상대의 여덟 글자에 가장 많은 오행(세 글자 이상)이 일간에게 나의 용신과 반대 방향으로 작용한다. 『命理探原』 「論男女合婚」은 취할 것이 없다고만 하고(无取) 해롭다고는 하지 않는다. 그래서 맞춰 갈 점으로 읽지 않는다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "상대에게 많은 기운은 내게 필요한 기운과 달라요. 이 비교에서 채워 주는 점이 뚜렷하지 않다는 뜻이고, 나쁜 사이라는 뜻은 아니에요.",
          "tags": [
            "gunghap",
            "needed-element"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 无取"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-fills-partner",
        "title": "나에게 많은 오행이 상대의 용신",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.partner",
          "op": "eq",
          "value": "fills"
        },
        "then": {
          "statement": "나의 여덟 글자에 가장 많은 오행(세 글자 이상)이 상대의 억부 용신과 같다. 『命理探原』 「論男女合婚」은 두 사람의 오행을 견주어 덜고 보태라고 하고(以男女命之五行，斟酌损益), 필요한 오행이 많은 짝을 첫째로 친다(尽美). 세 글자 기준은 이 서비스가 정한 값이고, 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "내게 많은 기운이 상대의 사주에 필요한 기운이에요. 내가 상대에게 힘이 되는 쪽이에요.",
          "detail": "내게 많은 기운이 상대의 사주에 필요한 기운(용신)이에요. 내가 상대에게 힘이 되는 쪽이에요.",
          "tags": [
            "gunghap",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 尽美"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-supports-partner",
        "title": "나에게 많은 오행이 상대의 용신을 낳는다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.partner",
          "op": "eq",
          "value": "supports"
        },
        "then": {
          "statement": "나의 여덟 글자에 가장 많은 오행(세 글자 이상)이 상대의 억부 용신을 낳고, 상대 일간에게 작용하는 방향도 용신과 같다. 『命理探原』 「論男女合婚」의 두 번째 등급(亦佳)이다. 용신을 낳더라도 방향이 반대면 이 등급을 주지 않는 것은 원문의 두 예를 보고 이 서비스가 정한 것이다(T10.2). 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "내게 많은 기운이 상대에게 필요한 기운을 북돋워 줘요. 상대가 나와 있을 때 힘이 나기 쉬워요.",
          "tags": [
            "gunghap",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 亦佳"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-assists-partner",
        "title": "나에게 많은 오행이 상대의 용신과 같은 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.partner",
          "op": "eq",
          "value": "assists"
        },
        "then": {
          "statement": "나의 여덟 글자에 가장 많은 오행(세 글자 이상)이 상대의 용신도, 용신을 낳는 오행도 아니지만 상대 일간을 덜거나 돕는 방향은 같다. 『命理探原』 「論男女合婚」의 세 번째 등급(较次)이다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "내게 많은 기운이 상대 사주의 치우침을 고르게 하는 데 조금 도움이 돼요. 내가 상대에게 은근히 힘이 되는 사이예요.",
          "tags": [
            "gunghap",
            "needed-element",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 较次"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-none-partner",
        "title": "나에게 많은 오행이 상대의 용신과 반대 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.needed.partner",
          "op": "eq",
          "value": "none"
        },
        "then": {
          "statement": "나의 여덟 글자에 가장 많은 오행(세 글자 이상)이 상대 일간에게 상대의 용신과 반대 방향으로 작용한다. 『命理探原』 「論男女合婚」은 취할 것이 없다고만 하고(无取) 해롭다고는 하지 않는다. 그래서 맞춰 갈 점으로 읽지 않는다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "내게 많은 기운은 상대에게 필요한 기운과 달라요. 이 비교에서 채워 주는 점이 뚜렷하지 않다는 뜻이고, 나쁜 사이라는 뜻은 아니에요.",
          "tags": [
            "gunghap",
            "needed-element"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 无取"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-mutual",
        "title": "서로의 용신을 채우거나 북돋운다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.needed.mine",
              "op": "in",
              "value": [
                "fills",
                "supports"
              ]
            },
            {
              "fact": "pair.needed.partner",
              "op": "in",
              "value": [
                "fills",
                "supports"
              ]
            }
          ]
        },
        "then": {
          "statement": "두 사람 모두 상대에게 많은 오행이 자기 용신이거나 용신을 낳는 오행이다. 『命理探原』 「論男女合婚」의 등급(尽美·亦佳)을 두 방향에 함께 쓴 것이고, 서로 채우는 짝을 따로 묶은 것은 이 서비스의 정리다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "서로에게 많은 기운이 서로에게 도움이 되는 쪽이에요. 두 사람이 함께 힘을 주고받는 사이예요.",
          "tags": [
            "gunghap",
            "needed-element",
            "mutual",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 尽美 · 亦佳"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-assists-mutual",
        "title": "서로의 용신과 같은 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.needed.mine",
              "op": "eq",
              "value": "assists"
            },
            {
              "fact": "pair.needed.partner",
              "op": "eq",
              "value": "assists"
            }
          ]
        },
        "then": {
          "statement": "두 사람 모두 상대에게 많은 오행이 자기 용신도, 용신을 낳는 오행도 아니지만 일간을 덜거나 돕는 방향은 같다. 『命理探原』 「論男女合婚」의 세 번째 등급(较次)을 두 방향에 함께 쓴 것이다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "서로에게 많은 기운이 서로의 치우침을 고르게 하는 데 조금 도움이 돼요. 크게 채워 주지는 않아도 서로 은근히 힘이 되는 사이예요.",
          "tags": [
            "gunghap",
            "needed-element",
            "mutual",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 较次"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-none-mutual",
        "title": "서로의 용신과 반대 방향",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.needed.mine",
              "op": "eq",
              "value": "none"
            },
            {
              "fact": "pair.needed.partner",
              "op": "eq",
              "value": "none"
            }
          ]
        },
        "then": {
          "statement": "두 사람 모두 상대에게 많은 오행이 자기 용신과 반대 방향으로 작용한다. 『命理探原』 「論男女合婚」은 취할 것이 없다고만 하고(无取) 해롭다고는 하지 않는다. 그래서 맞춰 갈 점으로 읽지 않는다. 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "서로에게 많은 기운은 서로에게 필요한 기운과 달라요. 이 비교에서 채워 주는 점이 뚜렷하지 않다는 뜻이고, 나쁜 사이라는 뜻은 아니에요.",
          "tags": [
            "gunghap",
            "needed-element",
            "mutual"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益 · 无取"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-filled-needed-mine",
        "title": "나에게 없고 필요한 오행을 상대가 가졌다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.filled.mine",
          "op": "eq",
          "value": "needed"
        },
        "then": {
          "statement": "나의 여덟 글자에 없는 오행을 상대가 두 글자 이상 가졌고, 그 오행이 나의 용신이거나 같은 방향에서 용신을 낳는 오행이다. 『命理探原』 「論男女合婚」은 두 사람의 오행을 견주어 덜고 보태라고 한다(以男女命之五行，斟酌损益). 『滴天髓阐微』 원주는 없어야 할 것은 없는 것이 조화라고 하므로(缺者宜缺), 없는 오행이 필요한 오행일 때만 채워 준다고 읽는다. 두 글자 기준은 이 서비스가 정한 값이다.",
          "easy": "내 사주에 없는 기운을 상대가 가졌고, 그 기운이 내게 도움이 되는 쪽이에요. 서로 다른 점이 힘이 되는 사이로 읽어요.",
          "tags": [
            "gunghap",
            "element-fill",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十五、疾病」 原注 不特全而不缺 · 缺者宜缺"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-filled-needed-partner",
        "title": "상대에게 없고 필요한 오행을 내가 가졌다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.filled.partner",
          "op": "eq",
          "value": "needed"
        },
        "then": {
          "statement": "상대의 여덟 글자에 없는 오행을 내가 두 글자 이상 가졌고, 그 오행이 상대의 용신이거나 같은 방향에서 용신을 낳는 오행이다. 『命理探原』 「論男女合婚」은 두 사람의 오행을 견주어 덜고 보태라고 한다(以男女命之五行，斟酌损益). 『滴天髓阐微』 원주는 없어야 할 것은 없는 것이 조화라고 하므로(缺者宜缺), 없는 오행이 필요한 오행일 때만 채워 준다고 읽는다. 두 글자 기준은 이 서비스가 정한 값이다.",
          "easy": "상대의 사주에 없는 기운을 내가 가졌고, 그 기운이 상대에게 도움이 되는 쪽이에요. 서로 다른 점이 힘이 되는 사이로 읽어요.",
          "tags": [
            "gunghap",
            "element-fill",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十五、疾病」 原注 不特全而不缺 · 缺者宜缺"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-filled-different-mine",
        "title": "나에게 없는 오행을 상대가 가졌다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.filled.mine",
          "op": "eq",
          "value": "different"
        },
        "then": {
          "statement": "나의 여덟 글자에 없는 오행을 상대가 두 글자 이상 가졌지만, 그 오행이 용신도 용신을 낳는 오행도 아니거나 나의 용신을 정하지 않았다. 『滴天髓阐微』 원주는 조화가 다 갖춤이 아니라 없어야 할 것은 없는 것이라고 한다(不特全而不缺 · 缺者宜缺). 그래서 채워 준다고 읽지 않고 두 사주의 다른 점으로만 적는다. 두 글자 기준은 이 서비스가 정한 값이다.",
          "easy": "내 사주에 없는 기운을 상대가 가졌어요. 없는 기운이 언제나 필요한 기운은 아니라서, 좋고 나쁨보다 서로 다른 점으로 읽어요.",
          "tags": [
            "gunghap",
            "element-fill"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十五、疾病」 原注 不特全而不缺 · 缺者宜缺"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-filled-different-partner",
        "title": "상대에게 없는 오행을 내가 가졌다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.filled.partner",
          "op": "eq",
          "value": "different"
        },
        "then": {
          "statement": "상대의 여덟 글자에 없는 오행을 내가 두 글자 이상 가졌지만, 그 오행이 용신도 용신을 낳는 오행도 아니거나 상대의 용신을 정하지 않았다. 『滴天髓阐微』 원주는 조화가 다 갖춤이 아니라 없어야 할 것은 없는 것이라고 한다(不特全而不缺 · 缺者宜缺). 그래서 채워 준다고 읽지 않고 두 사주의 다른 점으로만 적는다. 두 글자 기준은 이 서비스가 정한 값이다.",
          "easy": "상대의 사주에 없는 기운을 내가 가졌어요. 없는 기운이 언제나 필요한 기운은 아니라서, 좋고 나쁨보다 서로 다른 점으로 읽어요.",
          "tags": [
            "gunghap",
            "element-fill"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十五、疾病」 原注 不特全而不缺 · 缺者宜缺"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-filled-needed-mutual",
        "title": "서로 없고 필요한 오행을 상대가 가졌다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.filled.mine",
              "op": "eq",
              "value": "needed"
            },
            {
              "fact": "pair.filled.partner",
              "op": "eq",
              "value": "needed"
            }
          ]
        },
        "then": {
          "statement": "두 사람 모두 자기 여덟 글자에 없는 오행을 상대가 두 글자 이상 가졌고, 그 오행이 자기 용신이거나 같은 방향에서 용신을 낳는 오행이다. 『命理探原』 「論男女合婚」은 두 사람의 오행을 견주어 덜고 보태라고 한다(以男女命之五行，斟酌损益). 『滴天髓阐微』 원주는 없어야 할 것은 없는 것이 조화라고 하므로(缺者宜缺), 필요한 오행일 때만 채워 준다고 읽는다. 두 글자 기준은 이 서비스가 정한 값이다.",
          "easy": "내게 없는 기운은 상대가, 상대에게 없는 기운은 내가 가졌고, 둘 다 서로에게 도움이 되는 쪽이에요. 서로 다른 점이 힘이 되는 사이로 읽어요.",
          "tags": [
            "gunghap",
            "element-fill",
            "mutual",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十五、疾病」 原注 不特全而不缺 · 缺者宜缺"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-filled-different-mutual",
        "title": "서로 없는 오행을 상대가 가졌다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.filled.mine",
              "op": "eq",
              "value": "different"
            },
            {
              "fact": "pair.filled.partner",
              "op": "eq",
              "value": "different"
            }
          ]
        },
        "then": {
          "statement": "두 사람 모두 자기 여덟 글자에 없는 오행을 상대가 두 글자 이상 가졌지만, 그 오행이 용신도 용신을 낳는 오행도 아니거나 용신을 정하지 않았다. 『滴天髓阐微』 원주는 조화가 다 갖춤이 아니라 없어야 할 것은 없는 것이라고 한다(不特全而不缺 · 缺者宜缺). 그래서 두 사주의 다른 점으로만 적는다. 두 글자 기준은 이 서비스가 정한 값이다.",
          "easy": "내게 없는 기운은 상대가, 상대에게 없는 기운은 내가 가졌어요. 없는 기운이 언제나 필요한 기운은 아니라서, 좋고 나쁨보다 서로 다른 점으로 읽어요.",
          "tags": [
            "gunghap",
            "element-fill",
            "mutual"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十五、疾病」 原注 不特全而不缺 · 缺者宜缺"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-tentative-mine",
        "title": "나의 경계 사주 용신으로 읽은 점이 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.needed.tentativeMine",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.needed.tentativePartner",
              "op": "eq",
              "value": false
            }
          ]
        },
        "then": {
          "statement": "나의 사주가 강약이 중화에 가까운(경계) 사주이고, 그 잠정 용신으로 잘 맞는 점을 읽었다. 경계 사주는 어느 쪽으로 보느냐에 따라 용신이 바뀐다. 『命理探原』 「論男女合婚」의 두 예는 한 오행이 뚜렷하게 센 사주라(以男女命之五行，斟酌损益), 경계 사주에는 약하게 쓴다. 용신은 학파 설정에 따라서도 달라질 수 있다.",
          "easy": "내 사주는 힘이 한쪽으로 뚜렷하게 기울지 않았어요. 이런 사주는 보는 법에 따라 필요한 기운이 달라질 수 있어서, 내게 필요한 기운을 두고 한 말은 가볍게 봐 주세요.",
          "tags": [
            "gunghap",
            "needed-element",
            "tentative"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-tentative-partner",
        "title": "상대의 경계 사주 용신으로 읽은 점이 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.needed.tentativeMine",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.needed.tentativePartner",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "상대의 사주가 강약이 중화에 가까운(경계) 사주이고, 그 잠정 용신으로 잘 맞는 점을 읽었다. 경계 사주는 어느 쪽으로 보느냐에 따라 용신이 바뀐다. 『命理探原』 「論男女合婚」의 두 예는 한 오행이 뚜렷하게 센 사주라(以男女命之五行，斟酌损益), 경계 사주에는 약하게 쓴다. 용신은 학파 설정에 따라서도 달라질 수 있다.",
          "easy": "상대의 사주는 힘이 한쪽으로 뚜렷하게 기울지 않았어요. 이런 사주는 보는 법에 따라 필요한 기운이 달라질 수 있어서, 상대에게 필요한 기운을 두고 한 말은 가볍게 봐 주세요.",
          "tags": [
            "gunghap",
            "needed-element",
            "tentative"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-needed-tentative-both",
        "title": "두 사람의 경계 사주 용신으로 읽은 점이 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.needed.tentativeMine",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.needed.tentativePartner",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "두 사람의 사주가 모두 강약이 중화에 가까운(경계) 사주이고, 그 잠정 용신으로 잘 맞는 점을 읽었다. 경계 사주는 어느 쪽으로 보느냐에 따라 용신이 바뀐다. 『命理探原』 「論男女合婚」의 두 예는 한 오행이 뚜렷하게 센 사주라(以男女命之五行，斟酌损益), 경계 사주에는 약하게 쓴다. 용신은 학파 설정에 따라서도 달라질 수 있다.",
          "easy": "두 사람의 사주는 모두 힘이 한쪽으로 뚜렷하게 기울지 않았어요. 이런 사주는 보는 법에 따라 필요한 기운이 달라질 수 있어서, 위에서 말한 필요한 기운은 가볍게 봐 주세요.",
          "tags": [
            "gunghap",
            "needed-element",
            "tentative"
          ]
        },
        "sources": [
          {
            "id": "DV-D52",
            "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-day-branch-six-combination",
        "title": "두 일지가 육합",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.dayBranch.sixCombination",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.dayBranch.punishment",
              "op": "eq",
              "value": false
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일지(배우자 자리)가 육합한다. 『오행대의』 「論合」과 『三命通會』 「論支元六合」이 드는 음과 양의 지지가 짝을 이루는 관계다. 옛 책은 한 사주 안의 관계로 말했고, 두 사람의 일지에 쓰는 것은 요즘 방식이다. 가까워지기 쉽다는 풀이는 짝을 이룬다는 뜻을 옮겨 읽은 것이다.",
          "easy": "두 사람의 배우자 자리가 서로 끌어당겨 짝을 이뤄요. 가까워지기 쉬운 사이로 읽어요.",
          "detail": "두 사람의 배우자 자리(일지)가 서로 끌어당겨 짝을 이뤄요(합). 가까워지기 쉬운 사이로 읽어요.",
          "tags": [
            "gunghap",
            "day-branch",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "CM-D06",
            "locator": "「論合」 支合"
          },
          {
            "id": "DV-D29",
            "locator": "卷二 「論支元六合」"
          }
        ],
        "references": [
          {
            "id": "SJ-P40",
            "note": "두 사주를 대조하고 일지를 중시한다는 초록만 읽음"
          }
        ]
      },
      {
        "id": "gunghap-day-branch-half-combination",
        "title": "두 일지가 반합",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.dayBranch.halfCombination",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "두 사람의 일지(배우자 자리)가 삼합을 이루는 세 지지 가운데 둘이다. 『三命通會』는 午戌·卯未·寅午처럼 두 글자만 모여도 국으로 부른 곳이 있고, 권2에서는 하나가 빠지면 국이 되지 않는다(化不成局)고 했다. 그래서 삼합보다 약한 관계로 본다. 국으로 부른 예는 모두 왕지(子午卯酉)가 들어 있어, 왕지가 없는 짝은 더 약하게 본다. 옛 책은 한 사주 안의 관계로 말했고, 두 사람의 일지에 쓰는 것은 요즘 방식이다.",
          "easy": "두 사람의 배우자 자리가 같은 기운으로 모이는 짝이에요. 같은 쪽을 바라보기 쉬운 사이로 읽어요.",
          "detail": "두 사람의 배우자 자리(일지)가 같은 기운으로 모이는 짝(반합)이에요. 같은 쪽을 바라보기 쉬운 사이로 읽어요.",
          "tags": [
            "gunghap",
            "day-branch",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷二 「論支元三合」 · 卷05 「時上正官」(午戌會官局·卯未會木局)"
          }
        ],
        "references": [
          {
            "id": "SJ-P40",
            "note": "두 사주를 대조하고 일지를 중시한다는 초록만 읽음"
          }
        ]
      },
      {
        "id": "gunghap-day-branch-combination-punishment",
        "title": "두 일지가 육합이면서 형 (巳申)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.dayBranch.sixCombination",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.dayBranch.punishment",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일지(배우자 자리)가 巳와 申이라 육합이면서 형이다. 『三命通會』는 같은 짝을 「論支元六合」과 「論三刑」 두 곳에 모두 든다. 어느 쪽을 앞세울지는 학파마다 달라 둘을 함께 적는다. 옛 책은 한 사주 안의 관계로 말했고, 두 사람의 일지에 쓰는 것은 요즘 방식이다.",
          "easy": "두 사람의 배우자 자리가 서로 끌어당기면서 건드리기도 하는 짝이에요. 가까워지기 쉬운 만큼 작은 일로 부딪치기도 쉬운 사이로 읽어요.",
          "detail": "두 사람의 배우자 자리(일지)가 서로 끌어당기면서 건드리기도 하는 짝이에요. 가까워지기 쉬운 만큼 작은 일로 부딪치기도 쉬운 사이로 읽어요.",
          "caution": true,
          "remedy": "가까울수록 말투와 약속을 조금 더 챙기면 좋아요.",
          "tags": [
            "gunghap",
            "day-branch"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷二 「論支元六合」 · 「論三刑」"
          },
          {
            "id": "CM-D06",
            "locator": "「論合」 支合 · 「論刑」"
          }
        ],
        "references": [
          {
            "id": "SJ-P40",
            "note": "두 사주를 대조하고 일지를 중시한다는 초록만 읽음"
          }
        ]
      },
      {
        "id": "gunghap-day-branch-clash",
        "title": "두 일지가 충",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.dayBranch.clash",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "두 사람의 일지(배우자 자리)가 정반대 방위에서 마주 보며 충한다(『三命通會』 「論衝擊」). 寅申·丑未는 형이기도 하지만 충 하나로 읽는다. 옛 책은 한 사주 안의 관계로 말했고, 두 사람의 일지에 쓰는 것은 요즘 방식이다. 생활 방식이 다르다는 풀이는 마주 보고 부딪친다는 뜻을 옮겨 읽은 것이다.",
          "easy": "두 사람의 배우자 자리가 서로 마주 보며 부딪쳐요. 생활하는 방식이나 속도가 달라 맞춰 갈 일이 생기기 쉬운 사이로 읽어요.",
          "detail": "두 사람의 배우자 자리(일지)가 충(서로 마주 보며 부딪침)해요. 생활하는 방식이나 속도가 달라 맞춰 갈 일이 생기기 쉬운 사이로 읽어요.",
          "caution": true,
          "remedy": "함께 정할 일은 서두르지 말고, 서로 편한 방식을 먼저 물어보면 좋아요.",
          "tags": [
            "gunghap",
            "day-branch"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷二 「論衝擊」"
          },
          {
            "id": "CM-D06",
            "locator": "「論衝破」 支衝破"
          }
        ],
        "references": [
          {
            "id": "SJ-P40",
            "note": "두 사주를 대조하고 일지를 중시한다는 초록만 읽음"
          }
        ]
      },
      {
        "id": "gunghap-day-branch-punishment",
        "title": "두 일지가 형",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.dayBranch.punishment",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.dayBranch.sixCombination",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.clash",
              "op": "eq",
              "value": false
            },
            {
              "fact": "pair.dayBranch.same",
              "op": "eq",
              "value": false
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일지(배우자 자리)가 형이다(寅巳·丑戌·戌未·子卯). 『三命通會』 「論三刑」과 『오행대의』 「論刑」이 드는 관계로, 묶음의 이름과 뜻은 책마다 다르다. 옛 책은 한 사주 안의 관계로 말했고, 두 사람의 일지에 쓰는 것은 요즘 방식이다. 벌하고 다치게 한다는 옛 뜻은 옮기지 않고, 서로 건드린다는 뜻만 읽는다.",
          "easy": "두 사람의 배우자 자리가 서로를 건드리는 짝이에요. 작은 일이 마음에 걸리기 쉬운 사이로 읽어요.",
          "detail": "두 사람의 배우자 자리(일지)가 서로를 건드리는 짝(형)이에요. 작은 일이 마음에 걸리기 쉬운 사이로 읽어요.",
          "caution": true,
          "remedy": "마음에 걸리는 일은 쌓아 두지 말고, 작을 때 이야기하면 좋아요.",
          "tags": [
            "gunghap",
            "day-branch"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷二 「論三刑」"
          },
          {
            "id": "CM-D06",
            "locator": "「論刑」"
          }
        ],
        "references": [
          {
            "id": "SJ-P40",
            "note": "두 사주를 대조하고 일지를 중시한다는 초록만 읽음"
          }
        ]
      },
      {
        "id": "gunghap-day-branch-same-punishment",
        "title": "두 일지가 같은 글자이면서 자형 (辰·午·酉·亥)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.dayBranch.same",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.dayBranch.punishment",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일지(배우자 자리)가 같은 글자이고, 스스로 형하는 辰·午·酉·亥 가운데 하나다(『三命通會』 「論三刑」, 『오행대의』 「論刑」). 옛 책은 한 사주 안의 관계로 말했고, 두 사람의 일지에 쓰는 것은 요즘 방식이다. 같은 글자라 닮았다는 것과 스스로 건드린다는 것을 함께 읽는다.",
          "easy": "두 사람의 배우자 자리가 같은 글자이고, 스스로를 들볶는 글자예요. 닮아서 편한 만큼 비슷한 데서 함께 지치기 쉬운 사이로 읽어요.",
          "detail": "두 사람의 배우자 자리(일지)가 같은 글자이고, 스스로를 건드리는 글자(자형)예요. 닮아서 편한 만큼 비슷한 데서 함께 지치기 쉬운 사이로 읽어요.",
          "caution": true,
          "remedy": "둘 다 지친 날에는 잠깐 쉬었다가 이야기하면 좋아요.",
          "tags": [
            "gunghap",
            "day-branch"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷二 「論三刑」"
          },
          {
            "id": "CM-D06",
            "locator": "「論刑」"
          }
        ],
        "references": [
          {
            "id": "SJ-P40",
            "note": "두 사주를 대조하고 일지를 중시한다는 초록만 읽음"
          }
        ]
      },
      {
        "id": "gunghap-day-branch-same",
        "title": "두 일지가 같은 글자",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.dayBranch.same",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.dayBranch.punishment",
              "op": "eq",
              "value": false
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일지(배우자 자리)가 같은 글자라 오행과 음양이 같다. 두 사람의 일지가 같을 때를 풀이한 옛 글은 찾지 못했다. 그래서 같은 기운이라는 사실에서 닮은 점만 읽는다.",
          "easy": "두 사람의 배우자 자리가 같은 글자예요. 같은 기운이 놓인 자리라, 닮은 점을 찾기 쉬운 사이로 읽어요.",
          "detail": "두 사람의 배우자 자리(일지)가 같은 글자예요. 같은 기운이 놓인 자리라, 닮은 점을 찾기 쉬운 사이로 읽어요.",
          "tags": [
            "gunghap",
            "day-branch",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "SJ-P18",
            "locator": "p.207~208 (『명리약언』 인용: 지지별 오행)"
          }
        ],
        "references": [
          {
            "id": "SJ-P40",
            "note": "두 사주를 대조하고 일지를 중시한다는 초록만 읽음"
          }
        ]
      },
      {
        "id": "gunghap-day-stem-combination",
        "title": "두 일간이 천간합",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.dayStem.combination",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "두 사람의 일간이 천간합을 이룬다. 『오행대의』 「論合」은 천간합을 부부에 빗댄다(己爲甲妻). 옛 책은 글자의 관계를 말한 것이고, 두 사람의 일간을 견주는 것은 요즘 방식이다. 합으로 생기는 오행이 누구에게 필요한지는 따지지 않는다.",
          "easy": "두 사람의 타고난 기운이 서로 끌어당겨 짝을 이뤄요. 부부의 짝에 빗대는 만남이라, 마음이 끌리기 쉬운 사이예요.",
          "detail": "두 사람을 나타내는 글자(일간)끼리 서로 끌어당겨 짝을 이뤄요(합). 부부의 짝에 빗대는 만남이라, 마음이 끌리기 쉬운 사이예요.",
          "tags": [
            "gunghap",
            "day-stem",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "CM-D06",
            "locator": "「論合」 干合 (己爲甲妻)"
          },
          {
            "id": "DV-D29",
            "locator": "卷二 「論十干合」"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-day-stem-clash",
        "title": "두 일간이 천간충",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.dayStem.clash",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "두 사람의 일간이 방위상 마주 보며 충한다(甲庚·乙辛·丙壬·丁癸). 옛 책은 글자의 관계를 말한 것이고, 두 사람의 일간을 견주는 것은 요즘 방식이다. 생각이 다르다는 풀이는 마주 보고 부딪친다는 뜻을 옮겨 읽은 것이다.",
          "easy": "두 사람의 타고난 기운이 서로 마주 보며 부딪쳐요. 생각하는 방식이 달라 맞춰 갈 일이 생기기 쉬운 사이로 읽어요.",
          "detail": "두 사람을 나타내는 글자(일간)끼리 충(서로 마주 보며 부딪침)해요. 생각하는 방식이 달라 맞춰 갈 일이 생기기 쉬운 사이로 읽어요.",
          "caution": true,
          "remedy": "의견이 다를 때는 누가 맞는지 가리기보다, 그렇게 생각한 까닭을 먼저 들어 보면 좋아요.",
          "tags": [
            "gunghap",
            "day-stem"
          ]
        },
        "sources": [
          {
            "id": "SJ-P38",
            "locator": "p.137~138 (그림1, 『명리약언』 干衝論 인용 각주 12)"
          },
          {
            "id": "CM-D10",
            "locator": "「組合」 天干相沖"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-day-stem-same",
        "title": "두 일간이 같은 글자",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "pair.dayStem.same",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "두 사람의 일간이 같은 글자라 서로에게 비견(오행과 음양이 같은 글자)이 된다. 두 사람의 일간이 같을 때를 풀이한 옛 글은 찾지 못했다. 그래서 같은 기운이라는 사실에서 닮은 점만 읽는다.",
          "easy": "두 사람의 타고난 기운이 같아요. 닮은 점을 찾기 쉬운 사이로 읽어요.",
          "detail": "두 사람을 나타내는 글자(일간)가 같아요. 같은 기운이라, 닮은 점을 찾기 쉬운 사이로 읽어요.",
          "tags": [
            "gunghap",
            "day-stem",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "SJ-P36",
            "locator": "p.26~27 (비견)"
          }
        ],
        "references": []
      },
      {
        "id": "gunghap-day-pillar-same",
        "title": "두 일주가 같은 글자",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "pair.dayStem.same",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.dayBranch.same",
              "op": "eq",
              "value": true
            },
            {
              "fact": "pair.dayBranch.punishment",
              "op": "eq",
              "value": false
            }
          ]
        },
        "then": {
          "statement": "두 사람의 일주(일간과 일지)가 같다. 일간은 서로에게 비견(오행과 음양이 같은 글자)이고, 일지도 오행과 음양이 같다. 두 사람의 일주가 같을 때를 풀이한 옛 글은 찾지 못했다. 그래서 같은 기운이라는 사실에서 닮은 점만 읽는다.",
          "easy": "두 사람은 태어난 날의 두 글자가 똑같아요. 나를 나타내는 글자와 배우자 자리가 모두 같아서, 닮은 점을 찾기 쉬운 사이로 읽어요.",
          "detail": "두 사람은 태어난 날의 두 글자(일주)가 똑같아요. 각자를 나타내는 글자와 배우자 자리가 모두 같아서, 닮은 점을 찾기 쉬운 사이로 읽어요.",
          "tags": [
            "gunghap",
            "day-pillar",
            "good-fit"
          ]
        },
        "sources": [
          {
            "id": "SJ-P36",
            "locator": "p.26~27 (비견)"
          },
          {
            "id": "SJ-P18",
            "locator": "p.207~208 (『명리약언』 인용: 지지별 오행)"
          }
        ],
        "references": []
      }
    ]
  }
];
