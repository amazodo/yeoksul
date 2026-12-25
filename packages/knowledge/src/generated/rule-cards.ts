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
          "easy": "목(木) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 화(火)로 흘려 보낼 때 누그러진다고 봐요.",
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
          "easy": "화(火) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 토(土)로 흘려 보낼 때 누그러진다고 봐요.",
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
          "easy": "토(土) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 금(金)으로 흘려 보낼 때 누그러진다고 봐요.",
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
          "easy": "금(金) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 수(水)로 흘려 보낼 때 누그러진다고 봐요.",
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
          "easy": "수(水) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "옛 책은 한쪽으로 몰린 기운은 그 기운이 낳는 목(木)으로 흘려 보낼 때 누그러진다고 봐요.",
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
          "easy": "나와 같은 기운인 비겁이 많아 내 기운이 강해지기 쉬운 사주예요.",
          "caution": true,
          "remedy": "옛 책은 내 기운이 강할 때는 내가 다스리는 기운인 재성을 반긴다고 봐요.",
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
          "easy": "내가 낳는 기운인 식상이 많은 사주예요.",
          "caution": true,
          "remedy": "옛 책은 이럴 때 나를 돕는 기운인 인성이 그 힘을 다스려 준다고 봐요.",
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
          "easy": "내가 다스리는 기운인 재성이 많은 사주예요.",
          "caution": true,
          "remedy": "옛 책은 이럴 때 나와 같은 기운인 비겁이 나를 도와 재성을 감당하게 한다고 봐요.",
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
          "easy": "나를 다스리는 기운인 관성이 많은 사주예요.",
          "caution": true,
          "remedy": "옛 책은 이럴 때 내가 낳는 기운인 식상이 그 힘을 조절해 준다고 봐요.",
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
          "easy": "나를 돕는 기운인 인성이 많은 사주예요.",
          "caution": true,
          "remedy": "옛 책은 이럴 때 내가 다스리는 기운인 재성이 그 힘을 조절해 준다고 봐요.",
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
          "easy": "내가 다스리는 기운인 재성이 겉 글자에 없어요.",
          "caution": true,
          "remedy": "옛 책은 재성이 약할 때 내가 낳는 기운인 식상이 재성을 길러 준다고 봐요.",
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
          "easy": "나를 다스리는 기운인 관성이 겉 글자에 없어요.",
          "caution": true,
          "remedy": "옛 책은 관성이 약할 때 내가 다스리는 기운인 재성이 관성을 길러 준다고 봐요.",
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
          "easy": "나를 돕는 기운인 인성이 겉 글자에 없어요.",
          "caution": true,
          "remedy": "옛 책은 인성이 약할 때 나를 다스리는 기운인 관성이 인성을 길러 준다고 봐요.",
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
  },
  {
    "kind": "ruleCards",
    "id": "luck-interaction",
    "title": "운과 원국의 상호작용",
    "cards": [
      {
        "id": "luck-role-yongsin",
        "title": "운이 용신 오행이다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "any": [
            {
              "fact": "luck.stem.role",
              "op": "eq",
              "value": "yongsin"
            },
            {
              "fact": "luck.branch.role",
              "op": "eq",
              "value": "yongsin"
            }
          ]
        },
        "then": {
          "statement": "운의 천간이나 지지가 원국의 용신 오행이다. 『子平真詮』은 운을 보는 법이 명을 보는 법과 같아서 운의 간지를 팔자의 희기에 맞춰 본다고 하고, 용신을 돕는 운을 좋은 운으로 든다.",
          "easy": "이 운에는 사주에 가장 필요한 기운이 들어와요.",
          "tags": [
            "luck",
            "yongsin"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」(25) 论运与看命无二法也 · 皆美运也"
          }
        ],
        "references": []
      },
      {
        "id": "luck-role-huisin",
        "title": "운이 희신 오행이다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "any": [
            {
              "fact": "luck.stem.role",
              "op": "eq",
              "value": "huisin"
            },
            {
              "fact": "luck.branch.role",
              "op": "eq",
              "value": "huisin"
            }
          ]
        },
        "then": {
          "statement": "운의 천간이나 지지가 용신을 돕는 희신 오행이다. 용신 쪽을 거드는 운이라 좋은 운으로 본다.",
          "easy": "이 운에는 필요한 기운을 거드는 기운이 들어와요.",
          "tags": [
            "luck",
            "huisin"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」(25) 以运之干，配八字之喜忌 · 皆美运也"
          }
        ],
        "references": []
      },
      {
        "id": "luck-role-gisin",
        "title": "운이 기신 오행이다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "any": [
            {
              "fact": "luck.stem.role",
              "op": "eq",
              "value": "gisin"
            },
            {
              "fact": "luck.branch.role",
              "op": "eq",
              "value": "gisin"
            }
          ]
        },
        "then": {
          "statement": "운의 천간이나 지지가 원국의 기신 오행이다. 『子平真詮』은 팔자의 희기를 거스르는 운을 나쁜 운으로 든다. 원국에서 그 기운을 막아 주는 글자가 있는지 함께 본다.",
          "easy": "이 운에는 사주가 꺼리는 기운이 들어와요.",
          "caution": true,
          "remedy": "원국에 그 기운을 눌러 주는 글자가 있으면 부담이 줄어들 수 있어요. 조심할 부분을 미리 살펴보면 좋아요.",
          "tags": [
            "luck",
            "gisin"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」(25) 我逆而施之者是也 · 皆败运也"
          }
        ],
        "references": []
      },
      {
        "id": "luck-role-gusin",
        "title": "운이 구신 오행이다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "any": [
            {
              "fact": "luck.stem.role",
              "op": "eq",
              "value": "gusin"
            },
            {
              "fact": "luck.branch.role",
              "op": "eq",
              "value": "gusin"
            }
          ]
        },
        "then": {
          "statement": "운의 천간이나 지지가 기신을 돕는 구신 오행이다. 기신 쪽을 거드는 운이라 나쁜 운 쪽으로 본다. 원국에서 그 기운을 막아 주는 글자가 있는지 함께 본다.",
          "easy": "이 운에는 꺼리는 기운을 거드는 기운이 들어와요.",
          "caution": true,
          "remedy": "원국에 그 기운을 막아 주는 글자가 있는지 함께 살펴보면 좋아요.",
          "tags": [
            "luck",
            "gusin"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」(25) 以运之干，配八字之喜忌 · 皆败运也"
          }
        ],
        "references": []
      },
      {
        "id": "luck-role-hansin",
        "title": "운이 한신 오행이다",
        "school": "common",
        "confidence": "low",
        "when": {
          "any": [
            {
              "fact": "luck.stem.role",
              "op": "eq",
              "value": "hansin"
            },
            {
              "fact": "luck.branch.role",
              "op": "eq",
              "value": "hansin"
            }
          ]
        },
        "then": {
          "statement": "운의 천간이나 지지가 용신·기신 어느 쪽에도 크게 기울지 않는 한신 오행이다. 이 글자만으로는 운의 좋고 나쁨이 크게 갈리지 않고, 원국 글자와의 합·충을 함께 본다.",
          "easy": "이 운의 기운은 좋고 나쁨이 뚜렷하지 않아요.",
          "tags": [
            "luck",
            "hansin"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」(25) 以运之干，配八字之喜忌"
          }
        ],
        "references": []
      },
      {
        "id": "luck-role-split",
        "title": "운의 천간과 지지가 갈린다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "any": [
            {
              "all": [
                {
                  "fact": "luck.stem.role",
                  "op": "in",
                  "value": [
                    "yongsin",
                    "huisin"
                  ]
                },
                {
                  "fact": "luck.branch.role",
                  "op": "in",
                  "value": [
                    "gisin",
                    "gusin"
                  ]
                }
              ]
            },
            {
              "all": [
                {
                  "fact": "luck.stem.role",
                  "op": "in",
                  "value": [
                    "gisin",
                    "gusin"
                  ]
                },
                {
                  "fact": "luck.branch.role",
                  "op": "in",
                  "value": [
                    "yongsin",
                    "huisin"
                  ]
                }
              ]
            }
          ]
        },
        "then": {
          "statement": "운의 천간과 지지가 한쪽은 용신 쪽, 한쪽은 기신 쪽이다. 『子平真詮』은 천간은 드러나 움직이고 지지는 고요히 쓰임을 기다린다고 하여 천간과 지지의 희기를 따로 본다. 두 글자를 나눠 읽는다.",
          "easy": "이 운은 앞뒤 기운이 서로 달라요. 좋은 면과 조심할 면을 나눠서 봐요.",
          "tags": [
            "luck",
            "stem-branch"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论喜忌干支有别」(27) 干主天，动而有为"
          }
        ],
        "references": []
      },
      {
        "id": "luck-clash-day",
        "title": "운의 지지가 일지와 충한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "luck.clash.day",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "운의 지지가 일간이 앉은 일지와 충한다. 충은 두 글자가 부딪히는 것이라, 『滴天髓』은 충과 싸움은 어느 쪽이 꺾이는지를 본다고 한다. 일지 글자가 희신인지 기신인지에 따라 뜻이 달라진다.",
          "easy": "이 운에는 내 자리를 흔드는 기운이 들어와요. 변화가 생기기 쉬운 때예요.",
          "caution": true,
          "remedy": "흔들리는 일지 글자가 꺼리는 기운이면 오히려 도움이 되기도 해요. 변화의 방향을 차분히 살펴보면 좋아요.",
          "tags": [
            "luck",
            "clash"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「歲運論」 衝戰視其孰降"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」(25) 以运之干，配八字之喜忌"
          }
        ],
        "references": []
      },
      {
        "id": "luck-clash-month",
        "title": "운의 지지가 월지(월령)와 충한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "luck.clash.month",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "운의 지지가 월지와 충한다. 『子平真詮』은 용신을 월령에서 찾으므로, 월령이 충을 받으면 격과 용신의 바탕이 흔들릴 수 있다. 어느 쪽이 꺾이는지는 원국 전체의 힘으로 본다.",
          "easy": "이 운은 사주의 중심 자리를 흔들어요. 큰 흐름이 바뀔 수 있는 때예요.",
          "caution": true,
          "remedy": "어느 쪽이 꺾이는지는 사주 전체의 힘에 따라 달라요. 흔들리는 자리가 무엇을 맡는지 함께 살펴보면 좋아요.",
          "tags": [
            "luck",
            "clash",
            "month"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论用神」 八字用神，专求月令"
          },
          {
            "id": "DV-D35",
            "locator": "「歲運論」 衝戰視其孰降"
          }
        ],
        "references": []
      },
      {
        "id": "luck-combination-day-master",
        "title": "운의 천간이 일간과 합한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "luck.combination.dayMaster",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "운의 천간이 일간과 합한다. 합은 서로 끌어당겨 묶이는 것이라, 『滴天髓』은 합은 어느 쪽이 더 절실한지를 본다고 한다. 합으로 생기는 오행이 용신 쪽인지 함께 본다.",
          "easy": "이 운에는 나와 끌어당기는 기운이 들어와요. 새로운 인연이나 묶임이 생기기 쉬워요.",
          "tags": [
            "luck",
            "combination"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「歲運論」 和好視其孰切"
          }
        ],
        "references": []
      },
      {
        "id": "luck-group",
        "title": "운의 지지가 원국과 삼합·방합을 이룬다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "luck.group",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "운의 지지가 원국의 두 지지와 만나 삼합이나 방합을 갖춘다. 그 오행의 힘이 크게 늘어나므로, 그 오행이 용신 쪽인지 기신 쪽인지가 이 운의 성격을 크게 좌우한다.",
          "easy": "이 운이 들어오면 사주의 한 기운이 크게 뭉쳐요.",
          "tags": [
            "luck",
            "combination",
            "group"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷二 「論支元三合」"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」(25) 以运之干，配八字之喜忌"
          }
        ],
        "references": []
      },
      {
        "id": "luck-versus-clash",
        "title": "세운이 대운과 충한다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "luck.versus.clash",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "그해 세운이 지금 대운과 천간이나 지지에서 충한다. 『滴天髓』은 길흉이 운에 달렸고 세에 더욱 달렸다고 하며, 운과 세가 부딪히면 어느 쪽이 꺾이는지를 본다. 꺾이는 쪽이 용신 쪽인지 기신 쪽인지로 그해를 읽는다.",
          "easy": "올해의 기운이 지금 10년 운과 부딪혀요. 변화가 큰 해가 되기 쉬워요.",
          "caution": true,
          "remedy": "부딪혀서 꺾이는 쪽이 꺼리는 기운이면 좋은 쪽으로 읽기도 해요. 어느 쪽이 꺾이는지 함께 살펴보면 좋아요.",
          "tags": [
            "luck",
            "clash",
            "seun"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「歲運論」 休咎係乎運，尤係乎歲 · 衝戰視其孰降"
          }
        ],
        "references": []
      },
      {
        "id": "luck-versus-combination",
        "title": "세운이 대운과 합한다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "luck.versus.combination",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "그해 세운이 지금 대운과 천간 합이나 지지 육합을 이룬다. 『滴天髓』은 운과 세가 화합하면 어느 쪽이 더 절실한지를 본다. 합으로 생기는 오행이 용신 쪽이면 돕고, 기신 쪽이면 해롭다.",
          "easy": "올해의 기운이 지금 10년 운과 손을 잡아요.",
          "tags": [
            "luck",
            "combination",
            "seun"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「歲運論」 和好視其孰切"
          }
        ],
        "references": []
      }
    ]
  },
  {
    "kind": "ruleCards",
    "id": "yongsin-comparison",
    "title": "억부·조후 용신 비교",
    "cards": [
      {
        "id": "yongsin-relation-same",
        "title": "억부와 조후가 같은 오행을 든다",
        "school": "common",
        "confidence": "high",
        "when": {
          "fact": "chart.yongsin.relation",
          "op": "eq",
          "value": "same"
        },
        "then": {
          "statement": "강약을 맞추는 억부 용신과 계절의 차고 더움을 맞추는 조후 용신이 같은 오행이다. 『子平真诠』은 월령 용신을 위주로 하되 기후와 함께 맞춰 보라고 하는데, 이 사주는 두 기준이 같은 쪽을 가리킨다.",
          "easy": "사주의 힘을 맞추는 기준과 계절의 온도를 맞추는 기준이 같은 기운을 가리켜요.",
          "tags": [
            "yongsin",
            "eokbu",
            "johu"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论用神配气候得失」(14) 论命惟以月令用神为主，然亦须配气候而互参之"
          },
          {
            "id": "DV-D32",
            "locator": "十干分論 (일간 × 태어난 달마다 조후 용신)"
          }
        ],
        "references": []
      },
      {
        "id": "yongsin-relation-johu-auxiliary",
        "title": "억부 용신이 조후의 보조 천간과 겹친다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.yongsin.relation",
          "op": "eq",
          "value": "johu-auxiliary"
        },
        "then": {
          "statement": "억부 용신은 조후의 으뜸 천간과 다르지만, 『窮通寶鑑』이 그 달에 돕는 글자(보조)로 든 천간과 같은 오행이다. 두 기준이 완전히 갈리지는 않는다.",
          "easy": "두 기준의 첫째 답은 다르지만, 힘을 맞추는 기운이 계절을 맞추는 데도 보조로 쓰여요.",
          "tags": [
            "yongsin",
            "eokbu",
            "johu"
          ]
        },
        "sources": [
          {
            "id": "DV-D32",
            "locator": "十干分論 (주·보조 천간: 先·為用은 주, 次之·佐·輔는 보조)"
          },
          {
            "id": "DV-D34",
            "locator": "「论用神配气候得失」(14) 然亦须配气候而互参之"
          }
        ],
        "references": []
      },
      {
        "id": "yongsin-relation-conflict",
        "title": "억부와 조후가 부딪힌다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.yongsin.relation",
          "op": "eq",
          "value": "conflict"
        },
        "then": {
          "statement": "조후의 으뜸 천간이 억부로 보면 기신이나 구신에 해당한다. 『子平真诠』은 상관이 정관을 보면 해롭지만 금수 상관은 조후가 급해 오히려 정관을 쓴다고 하여, 계절이 크게 치우치면 조후를 앞세우기도 한다. 어느 쪽을 앞세울지는 학파와 원국 전체를 함께 보고 정하므로 두 결과를 모두 보인다.",
          "easy": "힘을 맞추는 기준과 온도를 맞추는 기준이 서로 반대쪽을 가리켜요. 옛 책도 계절이 아주 치우치면 온도를 먼저 맞추기도 해서, 두 결과를 함께 보여 드려요.",
          "tags": [
            "yongsin",
            "eokbu",
            "johu",
            "conflict"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论用神配气候得失」(14) 非官之不畏夫伤，而调候为急，权而用之也 (伤官见官 金水)"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「十一、闲神」 任氏曰 (喜神·忌神·仇神·闲神)"
          }
        ],
        "references": []
      },
      {
        "id": "yongsin-relation-johu-favorable",
        "title": "조후 용신이 억부로도 희신이다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.yongsin.relation",
          "op": "eq",
          "value": "johu-favorable"
        },
        "then": {
          "statement": "두 기준이 다른 오행을 들지만, 조후의 으뜸 천간이 억부로 보아도 용신을 돕는 희신이다. 서로 돕는 관계라 함께 쓸 수 있다.",
          "easy": "두 기준의 답은 다르지만, 계절을 맞추는 기운이 힘을 맞추는 기운을 도와줘요.",
          "tags": [
            "yongsin",
            "eokbu",
            "johu"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「十一、闲神」 任氏曰 (喜神·忌神·仇神·闲神)"
          },
          {
            "id": "DV-D34",
            "locator": "「论用神配气候得失」(14) 然亦须配气候而互参之"
          }
        ],
        "references": []
      },
      {
        "id": "yongsin-relation-different",
        "title": "억부와 조후가 서로 다른 것을 본다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.yongsin.relation",
          "op": "eq",
          "value": "different"
        },
        "then": {
          "statement": "억부 용신은 조후 천간에 들지 않고, 조후의 으뜸 천간은 억부로 보면 한신(크게 거스르지도 돕지도 않는 기운)이다. 두 기준이 각각 다른 문제(힘의 균형, 계절의 온도)를 본다.",
          "easy": "힘을 맞추는 기준과 온도를 맞추는 기준이 서로 다른 기운을 골랐어요. 둘은 크게 부딪치지 않아요.",
          "tags": [
            "yongsin",
            "eokbu",
            "johu"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「十一、闲神」 任氏曰 (喜神·忌神·仇神·闲神)"
          },
          {
            "id": "DV-D34",
            "locator": "「论用神配气候得失」(14) 论命惟以月令用神为主，然亦须配气候而互参之"
          }
        ],
        "references": []
      },
      {
        "id": "yongsin-relation-eokbu-held",
        "title": "특수 구조라 조후만 참고로 보인다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.yongsin.relation",
          "op": "eq",
          "value": "eokbu-held"
        },
        "then": {
          "statement": "종격·전왕·화기 같은 특수 구조로 보여 억부 용신을 보류했다. 조후 용신은 일간과 태어난 달로만 정하므로 참고로 함께 보이지만, 특수 구조의 용신은 따로 따져야 한다.",
          "easy": "일반적인 방법으로 보기 어려운 특별한 구조라 힘을 맞추는 용신은 정하지 않았어요. 계절 기준만 참고로 보여 드려요.",
          "tags": [
            "yongsin",
            "johu",
            "special-structure"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「从象」 原注 (真从)"
          },
          {
            "id": "DV-D32",
            "locator": "十干分論 (일간 × 태어난 달마다 조후 용신)"
          }
        ],
        "references": []
      },
      {
        "id": "yongsin-relation-eokbu-undecided",
        "title": "중화에 가까워 조후만 참고로 보인다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.yongsin.relation",
          "op": "eq",
          "value": "eokbu-undecided"
        },
        "then": {
          "statement": "강약이 중화에 가까워 억부 용신을 단정하지 않았다. 조후 용신은 강약과 상관없이 일간과 태어난 달로 정하므로 참고로 함께 보인다.",
          "easy": "힘이 한쪽으로 크게 기울지 않아 힘을 맞추는 용신은 정하지 않았어요. 계절 기준만 참고로 보여 드려요.",
          "tags": [
            "yongsin",
            "johu"
          ]
        },
        "sources": [
          {
            "id": "DV-D32",
            "locator": "十干分論 (일간 × 태어난 달마다 조후 용신)"
          },
          {
            "id": "DV-D34",
            "locator": "「论用神配气候得失」(14) 然亦须配气候而互参之"
          }
        ],
        "references": []
      }
    ]
  }
];
