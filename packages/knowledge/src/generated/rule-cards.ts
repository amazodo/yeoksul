// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { RuleCardDocument } from '../schema';

export const RULE_CARDS: RuleCardDocument[] = [
  {
    "kind": "ruleCards",
    "id": "chart-structure",
    "title": "원국 구조 (오행·십신 묶음의 많고 없음)",
    "cards": [
      {
        "id": "element-excess-wood",
        "title": "목(木)이 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.elements.wood",
          "op": "gte",
          "value": 4
        },
        "then": {
          "statement": "천간·지지 겉 글자에 목(木)이 4글자 이상으로 몰려 있다. 『삼명통회』가 인용한 서대승의 생극론은 목(木)이 많으면 목(木)이 생하는 화(火)가 지나치게 타오르고(木多火熾), 목(木)을 생하는 수(水)는 줄어들며(木盛水縮), 목(木)을 극하는 금(金)은 오히려 이지러진다(木堅金缺)고 본다. 강한 목(木)은 자기가 생하는 화(火)를 만나야 완고함이 풀린다(强木得火 方化其頑).",
          "easy": "목(木) 기운이 많이 모인 사주예요. 옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 화(火)로 흘려 보낼 때 누그러진다고 봐요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」 土 항목의 徐大升 인용: 木多火熾 · 木盛水縮 · 木堅金缺 · 强木得火 方化其頑"
          }
        ],
        "references": []
      },
      {
        "id": "element-excess-fire",
        "title": "화(火)가 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.elements.fire",
          "op": "gte",
          "value": 4
        },
        "then": {
          "statement": "천간·지지 겉 글자에 화(火)가 4글자 이상으로 몰려 있다. 『삼명통회』가 인용한 서대승의 생극론은 화(火)가 많으면 화(火)가 생하는 토(土)가 메마르고(火多土焦), 화(火)를 생하는 목(木)은 타 버리며(火多木焚), 화(火)를 극하는 수(水)는 오히려 끓어오른다(火炎水熱)고 본다. 강한 화(火)는 자기가 생하는 토(土)를 만나야 불꽃이 가라앉는다(强火得土 方止其焰).",
          "easy": "화(火) 기운이 많이 모인 사주예요. 옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 토(土)로 흘려 보낼 때 누그러진다고 봐요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」 土 항목의 徐大升 인용: 火多土焦 · 火多木焚 · 火炎水熱 · 强火得土 方止其焰"
          }
        ],
        "references": []
      },
      {
        "id": "element-excess-earth",
        "title": "토(土)가 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.elements.earth",
          "op": "gte",
          "value": 4
        },
        "then": {
          "statement": "천간·지지 겉 글자에 토(土)가 4글자 이상으로 몰려 있다. 『삼명통회』가 인용한 서대승의 생극론은 토(土)가 많으면 토(土)가 생하는 금(金)이 묻히고(土多金埋), 토(土)를 생하는 화(火)는 빛을 잃으며(土多火晦), 토(土)를 극하는 목(木)은 오히려 꺾인다(土重木折)고 본다. 강한 토(土)는 자기가 생하는 금(金)을 만나야 해로움이 다스려진다(强土得金 方制其害).",
          "easy": "토(土) 기운이 많이 모인 사주예요. 옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 금(金)으로 흘려 보낼 때 누그러진다고 봐요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」 土 항목의 徐大升 인용: 土多金埋 · 土多火晦 · 土重木折 · 强土得金 方制其害"
          }
        ],
        "references": []
      },
      {
        "id": "element-excess-metal",
        "title": "금(金)이 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.elements.metal",
          "op": "gte",
          "value": 4
        },
        "then": {
          "statement": "천간·지지 겉 글자에 금(金)이 4글자 이상으로 몰려 있다. 『삼명통회』가 인용한 서대승의 생극론은 금(金)이 많으면 금(金)이 생하는 수(水)가 흐려지고(金多水濁), 금(金)을 생하는 토(土)는 변하며(金多土變), 금(金)을 극하는 화(火)는 오히려 꺼진다(金多火熄)고 본다. 강한 금(金)은 자기가 생하는 수(水)를 만나야 날카로움이 무뎌진다(强金得水 方挫其鋒).",
          "easy": "금(金) 기운이 많이 모인 사주예요. 옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 수(水)로 흘려 보낼 때 누그러진다고 봐요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」 土 항목의 徐大升 인용: 金多水濁 · 金多土變 · 金多火熄 · 强金得水 方挫其鋒"
          }
        ],
        "references": []
      },
      {
        "id": "element-excess-water",
        "title": "수(水)가 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.elements.water",
          "op": "gte",
          "value": 4
        },
        "then": {
          "statement": "천간·지지 겉 글자에 수(水)가 4글자 이상으로 몰려 있다. 『삼명통회』가 인용한 서대승의 생극론은 수(水)가 많으면 수(水)가 생하는 목(木)이 떠다니고(水多木漂), 수(水)를 생하는 금(金)은 가라앉으며(水多金沈), 수(水)를 극하는 토(土)는 오히려 쓸려 간다(水多土流)고 본다. 강한 수(水)는 자기가 생하는 목(木)을 만나야 기세가 빠진다(强水得木 方泄其勢).",
          "easy": "수(水) 기운이 많이 모인 사주예요. 옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 목(木)으로 흘려 보낼 때 누그러진다고 봐요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」 土 항목의 徐大升 인용: 水多木漂 · 水多金沈 · 水多土流 · 强水得木 方泄其勢"
          }
        ],
        "references": []
      },
      {
        "id": "element-absent-wood",
        "title": "목(木) 없음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.elements.wood",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "천간·지지 8글자에 목(木)이 하나도 없다. 없는 오행을 곧 채워야 할 기운으로 보지 않는다: 필요한 기운은 일간이 강한지 약한지로 정하고(일간이 강하면 재, 약하면 인을 기뻐한다), 없는 오행만으로 보완하려는 관행은 근거가 약하다. 지장간에 목(木)이 있는지도 함께 본다.",
          "easy": "겉으로 드러난 8글자에 목(木)이 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 사주에 없는 오행만으로 이름을 짓는 관행을 비판하고 용신을 기준으로 삼자고 제안"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 用伤官大法，日主强健则喜财，日主衰弱则喜印 · 「看月令法」: 本支為主(지장간은 겸해서 본다)"
          }
        ],
        "references": []
      },
      {
        "id": "element-absent-fire",
        "title": "화(火) 없음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.elements.fire",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "천간·지지 8글자에 화(火)가 하나도 없다. 없는 오행을 곧 채워야 할 기운으로 보지 않는다: 필요한 기운은 일간이 강한지 약한지로 정하고(일간이 강하면 재, 약하면 인을 기뻐한다), 없는 오행만으로 보완하려는 관행은 근거가 약하다. 지장간에 화(火)가 있는지도 함께 본다.",
          "easy": "겉으로 드러난 8글자에 화(火)가 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 사주에 없는 오행만으로 이름을 짓는 관행을 비판하고 용신을 기준으로 삼자고 제안"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 用伤官大法，日主强健则喜财，日主衰弱则喜印 · 「看月令法」: 本支為主(지장간은 겸해서 본다)"
          }
        ],
        "references": []
      },
      {
        "id": "element-absent-earth",
        "title": "토(土) 없음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.elements.earth",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "천간·지지 8글자에 토(土)가 하나도 없다. 없는 오행을 곧 채워야 할 기운으로 보지 않는다: 필요한 기운은 일간이 강한지 약한지로 정하고(일간이 강하면 재, 약하면 인을 기뻐한다), 없는 오행만으로 보완하려는 관행은 근거가 약하다. 지장간에 토(土)가 있는지도 함께 본다.",
          "easy": "겉으로 드러난 8글자에 토(土)가 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 사주에 없는 오행만으로 이름을 짓는 관행을 비판하고 용신을 기준으로 삼자고 제안"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 用伤官大法，日主强健则喜财，日主衰弱则喜印 · 「看月令法」: 本支為主(지장간은 겸해서 본다)"
          }
        ],
        "references": []
      },
      {
        "id": "element-absent-metal",
        "title": "금(金) 없음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.elements.metal",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "천간·지지 8글자에 금(金)이 하나도 없다. 없는 오행을 곧 채워야 할 기운으로 보지 않는다: 필요한 기운은 일간이 강한지 약한지로 정하고(일간이 강하면 재, 약하면 인을 기뻐한다), 없는 오행만으로 보완하려는 관행은 근거가 약하다. 지장간에 금(金)이 있는지도 함께 본다.",
          "easy": "겉으로 드러난 8글자에 금(金)이 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 사주에 없는 오행만으로 이름을 짓는 관행을 비판하고 용신을 기준으로 삼자고 제안"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 用伤官大法，日主强健则喜财，日主衰弱则喜印 · 「看月令法」: 本支為主(지장간은 겸해서 본다)"
          }
        ],
        "references": []
      },
      {
        "id": "element-absent-water",
        "title": "수(水) 없음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.elements.water",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "천간·지지 8글자에 수(水)가 하나도 없다. 없는 오행을 곧 채워야 할 기운으로 보지 않는다: 필요한 기운은 일간이 강한지 약한지로 정하고(일간이 강하면 재, 약하면 인을 기뻐한다), 없는 오행만으로 보완하려는 관행은 근거가 약하다. 지장간에 수(水)가 있는지도 함께 본다.",
          "easy": "겉으로 드러난 8글자에 수(水)가 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
          "tags": [
            "chart-structure",
            "five-elements",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "NM-P14",
            "locator": "초록: 사주에 없는 오행만으로 이름을 짓는 관행을 비판하고 용신을 기준으로 삼자고 제안"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 用伤官大法，日主强健则喜财，日主衰弱则喜印 · 「看月令法」: 本支為主(지장간은 겸해서 본다)"
          }
        ],
        "references": []
      },
      {
        "id": "ten-god-group-excess-bigeop",
        "title": "비겁이 많음",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.tenGodGroups.bigeop",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 비겁(비견·겁재)이 3글자 이상이다. 일간과 같은 오행이 많아 일간이 강해지기 쉽다. 『명리약언』은 상관을 쓰는 원칙에서 일간이 강하면 재성을 기뻐한다고 본다.",
          "easy": "나와 같은 기운인 비겁이 많아 내 기운이 강해지기 쉬운 사주예요. 옛 책은 내 기운이 강할 때는 내가 다스리는 기운인 재성을 반긴다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 用伤官大法，日主强健则喜财"
          }
        ],
        "references": [],
        "note": "비겁이 많을 때를 바로 다룬 구절은 찾지 못해, 일간이 강할 때의 일반 원칙으로 낮은 신뢰도를 둔다."
      },
      {
        "id": "ten-god-group-excess-siksang",
        "title": "식상이 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.tenGodGroups.siksang",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 식상(식신·상관)이 3글자 이상이다. 『명리약언』은 상관이 강할 때 이를 다스리는 데는 인성(인운)이 가장 낫다고 본다.",
          "easy": "내가 낳는 기운인 식상이 많은 사주예요. 옛 책은 이럴 때 나를 돕는 기운인 인성이 그 힘을 다스려 준다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 制伤之法，印运为上"
          }
        ],
        "references": []
      },
      {
        "id": "ten-god-group-excess-jaeseong",
        "title": "재성이 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.tenGodGroups.jaeseong",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 재성(편재·정재)이 3글자 이상이다. 『명리약언』은 재성이 너무 왕하면 비겁을 쓴다고 본다. 재를 나누려는 것이 아니라 일간을 돕기 위해서다.",
          "easy": "내가 다스리는 기운인 재성이 많은 사주예요. 옛 책은 이럴 때 나와 같은 기운인 비겁이 나를 도와 재성을 감당하게 한다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 财神太旺，而用比劫，盖爱其助主，非取其分财"
          }
        ],
        "references": []
      },
      {
        "id": "ten-god-group-excess-gwanseong",
        "title": "관성이 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.tenGodGroups.gwanseong",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 관성(편관·정관)이 3글자 이상이다. 『명리약언』은 관성이 지나치게 많으면 식상으로 제어해야 한다고 본다.",
          "easy": "나를 다스리는 기운인 관성이 많은 사주예요. 옛 책은 이럴 때 내가 낳는 기운인 식상이 그 힘을 조절해 준다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看正官法」: 若官星太多，亦需食伤制之"
          }
        ],
        "references": []
      },
      {
        "id": "ten-god-group-excess-inseong",
        "title": "인성이 많음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.tenGodGroups.inseong",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 인성(편인·정인)이 3글자 이상이다. 『명리약언』은 인성이 너무 많으면 재성(재운)으로 제어한다고 본다.",
          "easy": "나를 돕는 기운인 인성이 많은 사주예요. 옛 책은 이럴 때 내가 다스리는 기운인 재성이 그 힘을 조절해 준다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看正偏印法」: 局印太多须以财运制之"
          }
        ],
        "references": []
      },
      {
        "id": "ten-god-group-absent-jaeseong",
        "title": "재성 없음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 재성(편재·정재)이 없다. 『명리약언』은 재성이 너무 쇠하면 식상을 써서 재를 생하되, 일간의 기운이 지나치게 빠지지 않게 살핀다고 본다.",
          "easy": "내가 다스리는 기운인 재성이 겉 글자에 없어요. 옛 책은 재성이 약할 때 내가 낳는 기운인 식상이 재성을 길러 준다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 财神太衰而用食伤，虽籍其生财，亦防其泄主"
          }
        ],
        "references": []
      },
      {
        "id": "ten-god-group-absent-gwanseong",
        "title": "관성 없음",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.tenGodGroups.gwanseong",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 관성(편관·정관)이 없다. 『명리약언』은 관성이 천간이나 지지 한쪽에만 있어 뿌리가 약할 때 재성이 관을 생해 뿌리를 기른다고 본다.",
          "easy": "나를 다스리는 기운인 관성이 겉 글자에 없어요. 옛 책은 관성이 약할 때 내가 다스리는 기운인 재성이 관성을 길러 준다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看正官法」: 干有支無，支有干無，皆需财以生之，则官之根茂"
          }
        ],
        "references": [],
        "note": "관성이 아예 없을 때가 아니라 약할 때를 다룬 구절이라 신뢰도를 낮게 둔다."
      },
      {
        "id": "ten-god-group-absent-inseong",
        "title": "인성 없음",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "chart.hourKnown",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.tenGodGroups.inseong",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "일간을 뺀 7글자(지지는 정기 기준)에 인성(편인·정인)이 없다. 『명리약언』은 인성이 가벼우면 관살(관살운)이 인성을 생해 준다고 본다.",
          "easy": "나를 돕는 기운인 인성이 겉 글자에 없어요. 옛 책은 인성이 약할 때 나를 다스리는 기운인 관성이 인성을 길러 준다고 봐요.",
          "tags": [
            "chart-structure",
            "ten-god-groups",
            "absent"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看正偏印法」: 局印太轻，须以官煞运生之"
          }
        ],
        "references": []
      }
    ]
  }
];
