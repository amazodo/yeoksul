// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { RuleCardDocument } from '../schema';

export const RULE_CARDS: RuleCardDocument[] = [
  {
    "kind": "ruleCards",
    "id": "career",
    "title": "적성·직업 규칙",
    "cards": [
      {
        "id": "career-gyeokguk-jeonggwan",
        "title": "정관격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.gyeokguk",
          "op": "eq",
          "value": "jeonggwan"
        },
        "then": {
          "statement": "격국이 정관격이다. 『子平真詮』 「论正官」은 정관을 마땅히 받들 것으로 보아 나라의 임금, 집안의 어버이와 같다고 하고(正官者分所当尊，如在国有君，在家有亲), 재와 인이 함께 드러나 서로 막지 않으면 그 귀(貴)가 크다고 한다(其贵也大). 옛 책의 귀는 벼슬과 지위를 말한다. 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "성실하게 쌓은 믿음을 지위로 이어 가는 힘이 있어요.",
          "detail": "사주의 큰 짜임(격국)이 정관격(나를 반듯하게 다잡는 기운이 중심인 짜임)이에요. 맡은 자리를 반듯하게 지켜 지위와 믿음을 쌓아 가는 힘이 있어요. 규칙과 체계가 있는 조직이나 공적인 일에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论正官」 正官者分所当尊，如在国有君，在家有亲 · 以财印并透者论之，两不相碍，其贵也大"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-pyeongwan",
        "title": "편관(칠살)격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.gyeokguk",
          "op": "eq",
          "value": "pyeongwan"
        },
        "then": {
          "statement": "격국이 편관(칠살)격이다. 『子平真詮』 「论偏官」은 살이 몸을 쳐서 좋은 것이 아닌 듯하지만(煞以攻身，似非美物), 다스리기 어려운 큰 영웅호걸도 다루는 법이 있으면 천지를 놀라게 할 공을 세운다고 하고(如大英雄大豪杰，似难驾驭，而处之有方，则惊天动地之功), 그래서 왕후장상에 칠살이 많다고 한다(此王侯将相所以多存七煞也). 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "다루기 어려운 큰 힘을 타고났어요. 이 힘을 잘 다스리면 남이 못 하는 일을 해내기 쉬워요.",
          "detail": "사주의 큰 짜임(격국)이 편관격(나를 세게 다잡는 기운이 중심인 짜임)이에요. 다루기 어려운 큰 힘이지만, 잘 다스리면 남이 못 하는 일을 해내기 쉬워요. 결단과 추진력이 필요한 일이나 어려운 일을 맡아 해내는 데 어울려요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论偏官」 煞以攻身，似非美物 · 如大英雄大豪杰，似难驾驭，而处之有方，则惊天动地之功 · 此王侯将相所以多存七煞也"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-jaeseong",
        "title": "재격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.gyeokguk",
          "op": "in",
          "value": [
            "jeongjae",
            "pyeonjae"
          ]
        },
        "then": {
          "statement": "격국이 재격(정재·편재)이다. 『子平真詮』 「论财」는 재가 내가 다스리는 것으로 쓰는 물건이며 관을 낳을 수 있어 아름답다고 하고(财为我克，使用之物也，以能生官，所以为美), 재는 재물·아내·재능·역마가 된다고 한다(为财帛，为妻妾，为才能，为驿马). 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "재물을 알아보고 거두어 쓰는 재능이 있어요. 일을 고를 때 내 손에 남는 것을 함께 따져 보면, 그 재능이 더 살아나요.",
          "detail": "사주의 큰 짜임(격국)이 재격(내가 거두어 쓰는 재물의 기운이 중심인 짜임)이에요. 재물을 알아보고 거두어 쓰는 재능이 있어요. 살림을 꾸리고 셈과 관리가 필요한 일에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论财」 财为我克，使用之物也，以能生官，所以为美 · 为财帛，为妻妾，为才能，为驿马"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-inseong",
        "title": "인수격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.gyeokguk",
          "op": "in",
          "value": [
            "jeongin",
            "pyeonin"
          ]
        },
        "then": {
          "statement": "격국이 인수격(정인·편인)이다. 『子平真詮』 「论印绶」는 인수가 나를 낳아 주는 것을 반기며 정인·편인 모두 좋은 격이라고 한다(印绶喜其生身，正偏同为美格). 같은 장은 인수격의 예로 장원(状元)의 명조를 든다(如茅状元命). 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "들은 것을 흘려보내지 않고 내 것으로 만드는 힘이 있어요. 당장의 벌이보다 배움이 남는 일을 먼저 고르면 좋아요.",
          "detail": "사주의 큰 짜임(격국)이 인수격(나를 돕는 기운인 인성이 중심인 짜임, 인성격이라고도 해요)이에요. 배운 것을 내 힘으로 바꾸어 오래 살려 쓰는 짜임이에요. 배우고 가르치는 일, 연구처럼 깊이 파고드는 일에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论印绶」 印绶喜其生身，正偏同为美格 · 如茅状元命"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-siksin",
        "title": "식신격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.gyeokguk",
          "op": "eq",
          "value": "siksin"
        },
        "then": {
          "statement": "격국이 식신격이다. 『子平真詮』 「论食神」은 식신이 본래 기운을 빼는 것이지만 정재를 낳을 수 있어 반긴다고 한다(食神本属泄气，以其能生正财，所以喜之). 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "솜씨로 먹고사는 힘을 타고났어요. 만든 것이 값으로 돌아오는 자리에서 일하는 맛도 커져요.",
          "detail": "사주의 큰 짜임(격국)이 식신격(솜씨·표현의 기운 가운데 부드러운 쪽이 중심인 짜임)이에요. 내 기운을 밖으로 내어 재물을 낳는 짜임이에요. 솜씨로 무언가를 만들어 내는 일에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论食神」 食神本属泄气，以其能生正财，所以喜之"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-sanggwan",
        "title": "상관격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.gyeokguk",
          "op": "eq",
          "value": "sanggwan"
        },
        "then": {
          "statement": "격국이 상관격이다. 『子平真詮』 「论伤官」은 상관이 길신은 아니지만 실로 빼어난 기운이라, 글하는 선비와 학자가 상관격에서 많이 나온다고 한다(伤官虽非吉神，实为秀气，故文人学士，多于伤官格内得之). 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "가만히 있어도 재주가 남의 눈에 잘 띄는 사람이에요. 숨기기보다 자주 내보이면 알아주는 사람도 늘기 쉬워요.",
          "detail": "사주의 큰 짜임(격국)이 상관격(재주를 거침없이 드러내는 기운이 중심인 짜임)이에요. 재주가 남의 눈에 띄기 쉬운 짜임이에요. 글·말·예술처럼 재주를 드러내는 일에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论伤官」 伤官虽非吉神，实为秀气，故文人学士，多于伤官格内得之"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-geollok",
        "title": "건록격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.gyeokguk",
          "op": "eq",
          "value": "geollok"
        },
        "then": {
          "statement": "격국이 건록·월겁이다. 『子平真詮』 「论建禄月劫」은 겁을 재로 바꾸거나 겁을 생으로 바꾸면 더욱 빼어난 기운이라고 하고(化劫为财，与化劫为生，尤为秀气), 재와 인이 서로 따라야 한다고 한다(又要财印相随). 월지에 일간의 녹이 있는 격이라 그 힘을 재·관·식상으로 쓰는지를 본다. 일간 강약은 격과 따로 판단한다. 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "태어난 달이 나와 같은 기운이라 바탕이 든든해요. 이 힘은 벌이나 맡은 일처럼 결과가 남는 데 쓸 때 빛나요.",
          "detail": "사주의 큰 짜임(격국)이 건록격(태어난 달의 기운이 나와 같은 오행인 짜임)이에요. 내 기운의 세기는 이 짜임과 따로, 사주 전체로 봐요. 이 힘은 재물이나 맡은 일로 돌려 쓸 때 빛나요. 스스로 서서 이끌고 앞장서는 일에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 至于化劫为财，与化劫为生，尤为秀气"
          },
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 (又要财印相随)"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-yangin",
        "title": "양인격 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.gyeokguk",
              "op": "eq",
              "value": "yangin"
            },
            {
              "fact": "chart.tenGodGroups.gwanseong",
              "op": "gte",
              "value": 1
            }
          ]
        },
        "then": {
          "statement": "격국이 양인격이다. 『子平真詮』 「论阳刃」은 양인을 내 정재를 빼앗는 신이라 하고(阳刃者，劫我正财之神), 관살이 드러나고 뿌리가 깊으면 그 귀가 크다고 한다(官煞露而根深，其贵也大). 양인은 관살로 다스리는 격이라 재물로 바꿔 쓰는 쪽으로 읽지 않는다(T7.5 RV-017). 일간 강약은 격과 따로 판단한다. 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "태어난 달에 내 기운이 아주 세게 뿌리내렸어요. 이 힘을 다잡아 주는 기운도 함께 있어서, 규율과 책임이 무거운 자리일수록 실력이 드러나요.",
          "detail": "사주의 큰 짜임(격국)이 양인격(태어난 달에 내 기운이 아주 세게 뿌리내린 짜임)이에요. 나를 다잡는 기운(관살)이 이 힘을 다스려 줘서 큰일을 맡기에 좋아요. 규율과 책임이 분명한 자리에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论阳刃」 阳刃者，劫我正财之神"
          },
          {
            "id": "DV-D34",
            "locator": "「论阳刃」 官煞露而根深，其贵也大"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "career-gyeokguk-yangin-no-officer",
        "title": "양인격, 관살이 드러나지 않음 (적성)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.gyeokguk",
              "op": "eq",
              "value": "yangin"
            },
            {
              "fact": "chart.tenGodGroups.gwanseong",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "격국이 양인격이고, 일간을 뺀 천간과 지지 정기에 관살이 없다. 『子平真詮』 「论阳刃」은 양인을 내 정재를 빼앗는 신이라 하고(阳刃者，劫我正财之神), 관살이 드러나고 뿌리가 깊으면 그 귀가 크다고 한다(官煞露而根深，其贵也大). 이 원국에는 관살이 드러나 있지 않아 그 귀를 그대로 붙이지 않는다(T8.2 RV-049). 일간 강약은 격과 따로 판단한다. 격국은 학파 프로파일의 취격 기준을 따르므로 학파에 따라 달라질 수 있다.",
          "easy": "태어난 달에 내 기운이 아주 세게 뿌리내렸어요. 이 힘을 다잡아 주는 기운은 드러나 있지 않아서, 스스로 규칙을 세울 때 더 빛나요.",
          "detail": "사주의 큰 짜임(격국)이 양인격(태어난 달에 내 기운이 아주 세게 뿌리내린 짜임)이에요. 이 힘은 나를 다잡는 기운(관살)이 다스려 줄 때 더 빛나는데, 이 사주에는 그 기운이 드러나 있지 않아요. 센 힘을 스스로 다잡을 수 있는 규율과 책임이 분명한 자리에서 힘을 쓰기 쉬워요.",
          "tags": [
            "career",
            "gyeokguk"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论阳刃」 阳刃者，劫我正财之神"
          },
          {
            "id": "DV-D34",
            "locator": "「论阳刃」 官煞露而根深，其贵也大"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "격국·십신을 오늘날 직업 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      }
    ]
  },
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
          "easy": "나무의 기운이 많이 모인 사주예요.",
          "detail": "목(木) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "한쪽으로 몰린 힘은 불의 기운으로 흘려 보낼 때 누그러져요. 하고 싶은 말을 꺼내거나 사람들 앞에 나서 보세요.",
          "remedyDetail": "한쪽으로 몰린 기운은 그 기운이 낳는 화(火)로 흘려 보낼 때 누그러져요.",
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
          "easy": "불의 기운이 많이 모인 사주예요.",
          "detail": "화(火) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "한쪽으로 몰린 힘은 흙의 기운으로 흘려 보낼 때 누그러져요. 하던 일을 차분히 갈무리해 보세요.",
          "remedyDetail": "한쪽으로 몰린 기운은 그 기운이 낳는 토(土)로 흘려 보낼 때 누그러져요.",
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
          "easy": "흙의 기운이 많이 모인 사주예요.",
          "detail": "토(土) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "한쪽으로 몰린 힘은 쇠의 기운으로 흘려 보낼 때 누그러져요. 미뤄 둔 일을 하나씩 매듭지어 보세요.",
          "remedyDetail": "한쪽으로 몰린 기운은 그 기운이 낳는 금(金)으로 흘려 보낼 때 누그러져요.",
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
          "easy": "쇠의 기운이 많이 모인 사주예요.",
          "detail": "금(金) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "한쪽으로 몰린 힘은 물의 기운으로 흘려 보낼 때 누그러져요. 조용히 쉬며 생각을 풀어 보세요.",
          "remedyDetail": "한쪽으로 몰린 기운은 그 기운이 낳는 수(水)로 흘려 보낼 때 누그러져요.",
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
          "easy": "물의 기운이 많이 모인 사주예요.",
          "detail": "수(水) 기운이 많이 모인 사주예요.",
          "caution": true,
          "remedy": "한쪽으로 몰린 힘은 나무의 기운으로 흘려 보낼 때 누그러져요. 생각만 하던 일을 하나 시작해 보세요.",
          "remedyDetail": "한쪽으로 몰린 기운은 그 기운이 낳는 목(木)으로 흘려 보낼 때 누그러져요.",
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
          "easy": "여덟 글자에 나무가 없어요. 없다고 꼭 채워야 하는 것은 아니에요. 무엇이 도움이 되는지는 사주 전체의 균형으로 봐요.",
          "detail": "겉으로 드러난 8글자에 목(木)이 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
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
          "easy": "여덟 글자에 불이 없어요. 없다고 꼭 채워야 하는 것은 아니에요. 무엇이 도움이 되는지는 사주 전체의 균형으로 봐요.",
          "detail": "겉으로 드러난 8글자에 화(火)가 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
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
          "easy": "여덟 글자에 흙이 없어요. 없다고 꼭 채워야 하는 것은 아니에요. 무엇이 도움이 되는지는 사주 전체의 균형으로 봐요.",
          "detail": "겉으로 드러난 8글자에 토(土)가 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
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
          "easy": "여덟 글자에 쇠가 없어요. 없다고 꼭 채워야 하는 것은 아니에요. 무엇이 도움이 되는지는 사주 전체의 균형으로 봐요.",
          "detail": "겉으로 드러난 8글자에 금(金)이 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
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
          "easy": "여덟 글자에 물이 없어요. 없다고 꼭 채워야 하는 것은 아니에요. 무엇이 도움이 되는지는 사주 전체의 균형으로 봐요.",
          "detail": "겉으로 드러난 8글자에 수(水)가 없어요. 없는 오행이 곧 부족해서 채워야 할 기운이라는 뜻은 아니에요. 무엇이 필요한지는 사주 전체의 균형으로 판단해요.",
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
          "easy": "나와 같은 기운이 많아 내 힘이 세지기 쉬운 사주예요.",
          "detail": "나와 같은 기운인 비겁이 많아 내 기운이 강해지기 쉬운 사주예요.",
          "caution": true,
          "remedy": "내 힘이 셀 때는 재물과 일에 힘을 쓰면 균형이 잡혀요.",
          "remedyDetail": "내 기운이 강할 때는 내가 다스리는 기운인 재성, 곧 재물과 일에 힘을 쓰면 균형이 잡혀요.",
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
          "easy": "솜씨를 밖으로 펼치는 기운이 많은 사주예요.",
          "detail": "내가 낳는 기운인 식상이 많은 사주예요.",
          "caution": true,
          "remedy": "쏟아 낸 만큼 채워 주면 균형이 잡혀요. 배우고 쉬는 시간을 챙기면 좋아요.",
          "remedyDetail": "나를 돕는 기운인 인성이 그 힘을 다스려 줘요. 배우고 쉬는 시간을 챙기면 좋아요.",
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
          "easy": "재물을 다루는 기운이 많은 사주예요.",
          "detail": "내가 다스리는 기운인 재성이 많은 사주예요.",
          "caution": true,
          "remedy": "나와 같은 편이 곁에 있으면 많은 재물도 감당하기 쉬워요. 믿을 만한 사람과 나누어 맡으면 좋아요.",
          "remedyDetail": "나와 같은 기운인 비겁이 나를 도와 재성을 감당하기 쉬워요. 믿을 만한 사람과 나누어 맡으면 좋아요.",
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
          "easy": "스스로를 다잡는 기운이 많은 사주예요.",
          "detail": "나를 다스리는 기운인 관성이 많은 사주예요.",
          "caution": true,
          "remedy": "속에 담아 둔 것을 풀어내면 다잡는 힘이 누그러져요. 생각과 말을 밖으로 꺼내 보면 좋아요.",
          "remedyDetail": "내가 낳는 기운인 식상이 그 힘을 조절해 줘요. 생각과 말을 밖으로 풀어내면 좋아요.",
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
          "easy": "배우고 받아들이는 기운이 많은 사주예요.",
          "detail": "나를 돕는 기운인 인성이 많은 사주예요.",
          "caution": true,
          "remedy": "받아들인 것을 밖으로 써 볼 때 균형이 잡혀요. 생각한 것을 작은 결과로 만들어 보면 좋아요.",
          "remedyDetail": "내가 다스리는 기운인 재성이 그 힘을 조절해 줘요. 생각한 것을 작은 결과로 만들어 보면 좋아요.",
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
          "easy": "재물을 다루는 기운이 여덟 글자에 없어요.",
          "detail": "내가 다스리는 기운인 재성이 겉 글자에 없어요.",
          "caution": true,
          "remedy": "재물의 기운이 약할 때는 솜씨가 재물을 길러 줘요. 잘하는 일을 꾸준히 하면 좋아요.",
          "remedyDetail": "재성이 약할 때는 내가 낳는 기운인 식상이 재성을 길러 줘요. 솜씨를 꾸준히 쓰면 좋아요.",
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
          "easy": "스스로를 다잡는 기운이 여덟 글자에 없어요.",
          "detail": "나를 다스리는 기운인 관성이 겉 글자에 없어요.",
          "caution": true,
          "remedy": "다잡는 기운이 약할 때는 맡은 일이 그 힘을 길러 줘요. 작은 일도 끝까지 챙기면 좋아요.",
          "remedyDetail": "관성이 약할 때는 내가 다스리는 기운인 재성이 관성을 길러 줘요. 맡은 일을 끝까지 챙기면 좋아요.",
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
          "easy": "배우고 받아들이는 기운이 여덟 글자에 없어요.",
          "detail": "나를 돕는 기운인 인성이 겉 글자에 없어요.",
          "caution": true,
          "remedy": "배움의 기운이 약할 때는 규칙이 그 힘을 길러 줘요. 시간을 정해 두고 배우면 좋아요.",
          "remedyDetail": "인성이 약할 때는 나를 다스리는 기운인 관성이 인성을 길러 줘요. 정해 둔 시간에 배우면 좋아요.",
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
    "id": "health",
    "title": "건강 관리 규칙",
    "cards": [
      {
        "id": "health-elements-balanced",
        "title": "오행이 고루 있고 중화에 가깝다 (건강 관리)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.elements.wood",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.fire",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.earth",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.metal",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.water",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.wood",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.fire",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.earth",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.metal",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.water",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "balanced"
            }
          ]
        },
        "then": {
          "statement": "오행 다섯이 모두 있고 어느 것도 4글자 이상으로 몰리지 않았으며, 일간 강약도 중화에 가깝다. 『滴天髓』 「疾病論」은 오행이 조화로우면 한평생 탈이 적다고 한다(五行和者，一世無災). 조화는 글자를 다 갖춘 것이 아니라 기운이 어울린 것이라 강약이 경계일 때만 본다. 강약 판단은 학파 설정에 따라 달라질 수 있다. 몸의 상태는 의료 전문가가 판단한다.",
          "easy": "빠진 기운이 없어서, 잠시 흐트러져도 생활의 균형을 다시 잡기 쉬운 편이에요.",
          "detail": "다섯 기운이 모두 있고, 내 기운도 한쪽으로 크게 기울지 않았어요. 다섯 기운이 어울려서 생활의 균형을 잡기 쉬워요. 지금의 생활 리듬을 꾸준히 이어 가면 좋아요.",
          "tags": [
            "health",
            "five-elements"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「疾病論」 五行和者，一世無災"
          }
        ],
        "references": []
      },
      {
        "id": "health-element-crowded",
        "title": "한 오행이 몰려 있다 (건강 관리)",
        "school": "common",
        "confidence": "low",
        "when": {
          "any": [
            {
              "fact": "chart.elements.wood",
              "op": "gte",
              "value": 4
            },
            {
              "fact": "chart.elements.fire",
              "op": "gte",
              "value": 4
            },
            {
              "fact": "chart.elements.earth",
              "op": "gte",
              "value": 4
            },
            {
              "fact": "chart.elements.metal",
              "op": "gte",
              "value": 4
            },
            {
              "fact": "chart.elements.water",
              "op": "gte",
              "value": 4
            }
          ]
        },
        "then": {
          "statement": "한 오행이 4글자 이상으로 몰려 있다. 『滴天髓』 「疾病論」은 오행이 조화로우면 탈이 적고(五行和者，一世無災) 혈기가 어지러우면 평생 탈이 잦다고 한다(血氣亂者，平生多疾). 같은 장의 장부·병증 대목은 의료 판단이 되므로 옮기지 않는다.",
          "easy": "한 기운이 크게 몰리면 생활도 그쪽으로 쏠리기 쉬워요.",
          "detail": "한 기운이 크게 몰린 사주예요. 기운이 한쪽으로 치우치면 생활의 균형도 흐트러지기 쉬워요.",
          "caution": true,
          "remedy": "가끔은 평소와 다른 일을 섞어 주면 좋아요. 몸이 불편하면 의료 전문가와 상담하세요.",
          "remedyDetail": "잠·식사·쉼의 리듬을 일정하게 지키면 좋아요. 몸이 불편하면 의료 전문가와 상담하세요.",
          "tags": [
            "health",
            "five-elements",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「疾病論」 五行和者，一世無災 · 血氣亂者，平生多疾"
          }
        ],
        "references": [],
        "note": "보완 문장은 의료 판단 금지(PRD 7.3)에 따라 생활 습관과 전문가 상담 안내로만 쓴다"
      },
      {
        "id": "health-strength-tilted",
        "title": "기운이 한쪽으로 기울었다 (건강 관리)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayMaster.strength",
              "op": "in",
              "value": [
                "strong",
                "weak"
              ]
            },
            {
              "fact": "chart.elements.wood",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.fire",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.earth",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.metal",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.water",
              "op": "lte",
              "value": 3
            }
          ]
        },
        "then": {
          "statement": "일간이 강하거나 약해 기운이 한쪽으로 기울었다(한 오행이 4글자 이상 몰린 경우는 따로 본다). 『滴天髓』 「疾病論」은 오행이 조화로우면 한평생 탈이 적다고 한다(五行和者，一世無災). 조화는 글자를 다 갖추는 것이 아니라 기운이 어울리는 것이라, 빈 오행보다 강약의 치우침으로 읽는다. 강약 판단은 학파 설정에 따라 달라질 수 있다. 같은 장의 장부·병증 대목은 의료 판단이 되므로 옮기지 않는다.",
          "easy": "쓰는 힘과 채우는 힘이 서로 맞을 때 한결 편안한 사주예요.",
          "detail": "내 기운이 한쪽으로 기운 사주예요. 다섯 기운이 서로 어울릴 때 한결 편안해요.",
          "caution": true,
          "remedy": "많이 움직인 날에는 그만큼 일찍 쉬면 좋아요. 몸이 불편하면 의료 전문가와 상담하세요.",
          "remedyDetail": "한쪽으로 치우치지 않게 잠·식사·움직임을 고르게 챙기면 좋아요. 몸이 불편하면 의료 전문가와 상담하세요.",
          "tags": [
            "health",
            "five-elements",
            "strength"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「疾病論」 五行和者，一世無災"
          }
        ],
        "references": [],
        "note": "和를 강약의 중화로 읽는 것은 『滴天髓阐微』 任氏 주(非生而不克，全而不缺为和也)를 따른 T7.3 의견(RV-018)이라 신뢰도를 낮게 둔다"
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
          "remedy": "타고난 글자에 그 기운을 눌러 주는 것이 있으면 부담이 줄어들 수 있어요. 조심할 부분을 미리 살펴보면 좋아요.",
          "remedyDetail": "원국에 그 기운을 눌러 주는 글자가 있으면 부담이 줄어들 수 있어요. 조심할 부분을 미리 살펴보면 좋아요.",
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
          "remedy": "타고난 글자에 그 기운을 막아 주는 것이 있는지 함께 살펴보면 좋아요.",
          "remedyDetail": "원국에 그 기운을 막아 주는 글자가 있는지 함께 살펴보면 좋아요.",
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
        "title": "운의 지지가 일지의 필요한 기운과 충한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.clash.day",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            }
          ]
        },
        "then": {
          "statement": "운의 지지가 일간이 앉은 일지와 충한다. 충은 두 글자가 부딪히는 것이라, 『滴天髓』은 충과 싸움은 어느 쪽이 꺾이는지를 본다고 하고(衝戰視其孰降), 『子平真詮』 「论行运」은 운의 간지를 팔자의 희기에 맞춰 본다(以运之干，配八字之喜忌). 일지 오행이 억부에서 용신·희신이라 필요한 기운이 흔들리는 쪽으로 읽는다(T8.5, RV-022와 같은 꼴). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이때에는 내 자리의 도움이 되는 기운을 흔드는 기운이 들어와요. 변화가 생기기 쉬운 때예요.",
          "detail": "이 운에는 내 자리(일지)의 필요한 기운을 흔드는 기운이 들어와요. 변화가 생기기 쉬운 때예요.",
          "caution": true,
          "remedy": "큰 결정은 서두르지 말고, 변화의 방향을 차분히 살펴보면 좋아요.",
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
        "id": "luck-clash-day-unneeded",
        "title": "운의 지지가 일지의 꺼리는 기운과 충한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.clash.day",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "gisin",
                "gusin"
              ]
            }
          ]
        },
        "then": {
          "statement": "운의 지지가 일간이 앉은 일지와 충한다. 충은 두 글자가 부딪히는 것이라, 『滴天髓』은 충과 싸움은 어느 쪽이 꺾이는지를 본다고 하고(衝戰視其孰降), 『子平真詮』 「论行运」은 운의 간지를 팔자의 희기에 맞춰 본다(以运之干，配八字之喜忌). 일지 오행이 억부에서 기신·구신이라 꺼리는 기운이 흔들리는 쪽이므로 경계로 읽지 않는다(T8.5, RV-022와 같은 꼴). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이때에는 내 자리를 흔드는 기운이 들어오지만, 흔들리는 것은 나에게 벅찬 기운이에요. 변화가 있어도 크게 걱정할 일로 읽지 않아요.",
          "detail": "이 운에는 내 자리(일지)를 흔드는 기운이 들어오지만, 흔들리는 것은 이 사주가 꺼리는 기운이에요. 변화가 있어도 크게 걱정할 일로 읽지 않아요.",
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
        "id": "luck-clash-day-neutral",
        "title": "운의 지지가 일지와 충한다 (역할 한신·보류)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.clash.day",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "hansin",
                "none"
              ]
            }
          ]
        },
        "then": {
          "statement": "운의 지지가 일간이 앉은 일지와 충한다. 충은 두 글자가 부딪히는 것이라, 『滴天髓』은 충과 싸움은 어느 쪽이 꺾이는지를 본다고 하고(衝戰視其孰降), 『子平真詮』 「论行运」은 운의 간지를 팔자의 희기에 맞춰 본다(以运之干，配八字之喜忌). 일지 오행이 억부에서 한신이거나 억부를 보류해 어느 쪽으로 기울지 정하지 않는다. 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이때에는 내 자리를 흔드는 기운이 들어와요. 변화가 생기기 쉬운 때예요.",
          "detail": "이 운에는 내 자리(일지)를 흔드는 기운이 들어와요. 변화가 생기기 쉬운 때예요.",
          "caution": true,
          "remedy": "변화의 방향을 차분히 살펴보면 좋아요.",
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
          "remedy": "일터나 사는 곳처럼 바탕이 되는 것을 바꿀 때는 한 번에 옮기지 말고 차례를 정해 두면 좋아요.",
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
          "easy": "이 운에는 사주의 한 기운이 크게 뭉쳐요. 한 가지에 힘이 몰리기 쉬우니, 마음을 쏟을 일을 먼저 정해 두면 좋아요.",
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
        "title": "세운이 대운과 충한다 (일간이 강하지 않음)",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "luck.versus.clash",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "in",
              "value": [
                "weak",
                "balanced"
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운이 지금 대운과 천간이나 지지에서 충한다. 『滴天髓』은 길흉이 운에 달렸고 세에 더욱 달렸다고 하며(休咎係乎運，尤係乎歲), 『滴天髓阐微』 「岁运」 任铁樵 주는 세운과 대운이 부딪힐 때 일주가 왕상하면 해가 없고 약하면 해를 입는다고 한다(岁运冲克，日主旺相虽凶无碍). 일간이 강하지 않아 경계로 읽는다(T8.5). 일간 강약은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이 해의 기운이 지금의 10년 운과 부딪혀요. 내 힘이 넉넉하지 않아 변화에 흔들리기 쉬운 해로 읽어요.",
          "detail": "이 해의 기운이 10년 운(대운)과 부딪혀요. 내 기운이 강하지 않아 변화에 흔들리기 쉬운 해로 읽어요.",
          "caution": true,
          "remedy": "큰 변화는 한꺼번에 벌이지 말고, 하나씩 차분히 정리해 가면 좋아요.",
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
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十八、岁运」 任氏曰 岁运冲克，日主旺相虽凶无碍"
          }
        ],
        "references": []
      },
      {
        "id": "luck-versus-clash-strong",
        "title": "세운이 대운과 충한다 (일간이 강함)",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "luck.versus.clash",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "strong"
            }
          ]
        },
        "then": {
          "statement": "그해 세운이 지금 대운과 천간이나 지지에서 충한다. 『滴天髓』은 길흉이 운에 달렸고 세에 더욱 달렸다고 하며(休咎係乎運，尤係乎歲), 『滴天髓阐微』 「岁运」 任铁樵 주는 세운과 대운이 부딪힐 때 일주가 왕상하면 해가 없고 약하면 해를 입는다고 한다(岁运冲克，日主旺相虽凶无碍). 일간이 강해 경계로 읽지 않는다(T8.5). 일간 강약은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이 해의 기운이 지금의 10년 운과 부딪혀요. 내 힘이 넉넉해 부딪힘을 견디기 쉬운 해로 읽어요.",
          "detail": "이 해의 기운이 10년 운(대운)과 부딪혀요. 내 기운이 강해 부딪힘을 견디기 쉬운 해로 읽어요.",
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
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十八、岁运」 任氏曰 岁运冲克，日主旺相虽凶无碍"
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
          "easy": "이 해의 기운이 지금의 10년 운과 손을 잡아요. 하던 일이 한 방향으로 모이기 쉬운 해예요.",
          "detail": "이 해의 기운이 10년 운(대운)과 손을 잡아요. 하던 일이 한 방향으로 모이기 쉬운 해예요.",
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
    "id": "personality",
    "title": "성격 규칙",
    "cards": [
      {
        "id": "personality-day-master-wood",
        "title": "일간이 목(木)",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.dayMaster.element",
          "op": "eq",
          "value": "wood"
        },
        "then": {
          "statement": "일간이 목(木)이다. 『三命通會』 「論五行」은 목의 성품을 인(仁)으로 들고(木者其性仁), 목의 성질은 위로 오르며 그치지 않는다고 한다(木性騰上而無所止). 일간 하나로 성격을 정하지 않고 십신 분포·강약과 함께 본다.",
          "easy": "나무의 기운을 타고났어요. 위로 뻗는 나무처럼 앞으로 나아가려 하고, 남을 아끼는 마음이 겉으로 드러나는 편이에요.",
          "detail": "나를 나타내는 태어난 날의 글자(일간)가 목(木)이에요. 목은 어진 마음(仁)과 위로 뻗어 오르는 기운이라, 남을 아끼고 앞으로 나아가려는 성향이 드러나기 쉬워요.",
          "tags": [
            "personality",
            "day-master"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」: 木者其性仁 · 木性騰上而無所止"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "일간 오행을 성향으로 풀어 읽는 현대 입문서 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "personality-day-master-fire",
        "title": "일간이 화(火)",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.dayMaster.element",
          "op": "eq",
          "value": "fire"
        },
        "then": {
          "statement": "일간이 화(火)이다. 『三命通會』 「論五行」은 화의 성품을 예(禮)로 들고(火者其性禮), 화는 큰 양(太陽)이라 위로 타오른다고 한다(火為太陽性炎上). 일간 하나로 성격을 정하지 않고 십신 분포·강약과 함께 본다.",
          "easy": "불의 기운을 타고났어요. 주위를 밝히는 불처럼 마음을 환하게 드러내고, 예의를 중하게 여기는 편이에요.",
          "detail": "나를 나타내는 태어난 날의 글자(일간)가 화(火)예요. 화는 예의(禮)와 위로 타오르는 밝은 기운이라, 예의를 중히 여기고 마음을 밝게 드러내는 성향이 드러나기 쉬워요.",
          "tags": [
            "personality",
            "day-master"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」: 火者其性禮 · 火為太陽性炎上"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "일간 오행을 성향으로 풀어 읽는 현대 입문서 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "personality-day-master-earth",
        "title": "일간이 토(土)",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.dayMaster.element",
          "op": "eq",
          "value": "earth"
        },
        "then": {
          "statement": "일간이 토(土)이다. 『三命通會』 「論五行」은 토만이 믿음(信)을 맡아 두텁고 너그러워 받아들이지 않는 것이 없다고 하고(惟土主信重厚寛博無所不容), 토는 정해진 성질이 없어 계절을 따른다고 한다(土無常性視四時所乘). 일간 하나로 성격을 정하지 않고 십신 분포·강약과 함께 본다.",
          "easy": "흙의 기운을 타고났어요. 넓은 땅처럼 여러 사람을 품고, 믿음직하다는 말을 자주 듣는 편이에요.",
          "detail": "나를 나타내는 태어난 날의 글자(일간)가 토(土)예요. 토는 믿음(信)과 두텁고 너그러운 기운이라, 믿음직하고 여러 사람을 품는 성향이 드러나기 쉬워요.",
          "tags": [
            "personality",
            "day-master"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」: 惟土主信重厚寛博無所不容 · 土無常性視四時所乘"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "일간 오행을 성향으로 풀어 읽는 현대 입문서 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "personality-day-master-metal",
        "title": "일간이 금(金)",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.dayMaster.element",
          "op": "eq",
          "value": "metal"
        },
        "then": {
          "statement": "일간이 금(金)이다. 『三命通會』 「論五行」은 금의 성품을 의(義)로 들고(金者其性義), 금은 작은 음(少陰)이라 아래로 가라앉되 그칠 데가 있다고 한다(金為少陰性沈下而有所止). 일간 하나로 성격을 정하지 않고 십신 분포·강약과 함께 본다.",
          "easy": "쇠의 기운을 타고났어요. 단단한 쇠처럼 옳고 그름을 가리고, 한번 정한 일은 매듭을 짓는 편이에요.",
          "detail": "나를 나타내는 태어난 날의 글자(일간)가 금(金)이에요. 금은 의로움(義)과 가라앉아 멈출 줄 아는 기운이라, 옳고 그름을 가리고 맺고 끊음이 또렷한 성향이 드러나기 쉬워요.",
          "tags": [
            "personality",
            "day-master"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」: 金者其性義 · 金為少陰性沈下而有所止"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "일간 오행을 성향으로 풀어 읽는 현대 입문서 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "personality-day-master-water",
        "title": "일간이 수(水)",
        "school": "common",
        "confidence": "medium",
        "when": {
          "fact": "chart.dayMaster.element",
          "op": "eq",
          "value": "water"
        },
        "then": {
          "statement": "일간이 수(水)이다. 『三命通會』 「論五行」은 수의 성품을 지(智)로 들고(水者其性智), 수는 큰 음(太陰)이라 적시며 아래로 흐른다고 한다(水為太陰性潤下). 일간 하나로 성격을 정하지 않고 십신 분포·강약과 함께 본다.",
          "easy": "물의 기운을 타고났어요. 낮은 곳으로 스며드는 물처럼 생각이 깊고, 상황에 맞춰 부드럽게 움직이는 편이에요.",
          "detail": "나를 나타내는 태어난 날의 글자(일간)가 수(水)예요. 수는 지혜(智)와 낮은 곳으로 스며 흐르는 기운이라, 생각이 깊고 상황에 맞춰 유연하게 움직이는 성향이 드러나기 쉬워요.",
          "tags": [
            "personality",
            "day-master"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」: 水者其性智 · 水為太陰性潤下"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "일간 오행을 성향으로 풀어 읽는 현대 입문서 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "personality-elements-balanced",
        "title": "오행이 고루 있고 중화에 가깝다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.elements.wood",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.fire",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.earth",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.metal",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.water",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.wood",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.fire",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.earth",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.metal",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.elements.water",
              "op": "lte",
              "value": 3
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "balanced"
            }
          ]
        },
        "then": {
          "statement": "오행 다섯이 모두 있고 어느 것도 4글자 이상으로 몰리지 않았으며, 일간 강약도 중화에 가깝다. 『滴天髓』 「性情論」은 오행이 어그러지지 않으면 성정이 바르고 맑고 온화하다고 하고(五行不戾，惟正清和), 탁하고 어지럽거나 한쪽으로 치우쳐 메마르면 성정이 어긋난다고 한다(濁亂偏枯，性情乖逆). 어그러지지 않음은 글자를 다 갖춘 것이 아니라 기운이 중화를 이룬 것이라, 강약이 경계(중화에 가까움)일 때만 본다(T7.5 RV-023). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "다섯 기운이 모두 있고 내 힘도 크게 치우치지 않아서, 성품이 바르고 온화하다고 봐요.",
          "easyNext": "또 다섯 기운이 모두 있고 내 힘도 크게 치우치지 않아서, 성품이 바르고 온화하다고 봐요.",
          "detail": "다섯 기운이 모두 있고, 내 기운도 어느 한쪽으로 크게 기울지 않았어요. 그만큼 성품이 바르고 온화한 편이에요.",
          "tags": [
            "personality",
            "five-elements"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「性情論」 五行不戾，惟正清和，濁亂偏枯，性情乖逆"
          }
        ],
        "references": []
      },
      {
        "id": "personality-fire-fierce",
        "title": "센 화(火)가 금(金)·수(水)를 만남",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.elements.fire",
              "op": "gte",
              "value": 4
            },
            {
              "fact": "chart.elements.metal",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.water",
              "op": "gte",
              "value": 1
            }
          ]
        },
        "then": {
          "statement": "화(火)가 4글자 이상으로 세고 금(金)·수(水)도 있다. 『滴天髓』 「性情論」은 불이 세서 성미가 조급한 사람은 금·수가 부딪쳐 오면 격해진다고 한다(火烈而性燥者，遇金水之激). 『三命通會』가 인용한 서대승은 강한 화는 토를 만나야 불길이 멎는다고 본다(强火得土 方止其焰).",
          "easy": "불의 기운이 센데 그 불을 건드리는 쇠와 물도 함께 있어서, 마음이 급해지고 쉽게 격해질 수 있어요.",
          "easyNext": "그런데 사주에 불이 세고 그 불을 건드리는 쇠와 물도 있어서, 마음이 급해지고 쉽게 격해질 수 있어요.",
          "detail": "화(火) 기운이 센데, 그 불을 건드리는 금(金)·수(水)도 함께 있어요. 그래서 마음이 급해지고 쉽게 격해질 수 있어요.",
          "caution": true,
          "remedy": "센 불이 흙을 만나 누그러지듯, 급한 마음이 들 때는 한 박자 쉬어 가면 좋아요.",
          "remedyDetail": "센 불은 흙(土)을 만나면 누그러져요. 급한 마음이 들 때 한 박자 쉬어 가면 도움이 될 수 있어요.",
          "tags": [
            "personality",
            "five-elements",
            "excess"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「性情論」 火烈而性燥者，遇金水之激"
          },
          {
            "id": "DV-D29",
            "locator": "卷一 「論五行」 土 항목의 徐大升 인용: 强火得土 方止其焰"
          }
        ],
        "references": []
      },
      {
        "id": "personality-water-gentle",
        "title": "많은 수(水)에 금(金)·목(木)이 갖춰짐",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.elements.water",
              "op": "gte",
              "value": 4
            },
            {
              "fact": "chart.elements.metal",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.elements.wood",
              "op": "gte",
              "value": 1
            }
          ]
        },
        "then": {
          "statement": "수(水)가 4글자 이상으로 많고 금(金)·목(木)이 함께 있다. 『滴天髓』 「性情論」은 물이 세차게 흐르면서도 성품이 부드러운 것은 금과 목의 신(神)이 갖추어졌기 때문이라고 한다(水奔而性柔者，全金木之神). 금은 물의 근원이 되고 목은 물을 흘려 보낸다.",
          "easy": "많은 물이 쇠와 나무를 만나 부드럽게 흐르는 모습이라, 성품도 유연하다고 봐요.",
          "easyNext": "사주에 많은 물도 쇠와 나무를 만나 잔잔히 흐르는 모습이라, 성품이 유연하다고 봐요.",
          "detail": "수(水) 기운이 많은데 금(金)과 목(木)이 함께 있어요. 세찬 물이 부드럽게 흐르는 모습이라 성품이 유연한 편이에요.",
          "tags": [
            "personality",
            "five-elements"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「性情論」 水奔而性柔者，全金木之神"
          }
        ],
        "references": []
      },
      {
        "id": "personality-metal-meets-water",
        "title": "금(金) 일간이 수(水)를 만남",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayMaster.element",
              "op": "eq",
              "value": "metal"
            },
            {
              "fact": "chart.elements.water",
              "op": "gte",
              "value": 2
            }
          ]
        },
        "then": {
          "statement": "일간이 금(金)이고 수(水)가 2글자 이상이다. 『滴天髓』 「性情論」은 금이 물을 보면 막힘없이 흘러 통한다고 한다(金見水以流通).",
          "easy": "쇠의 기운이 물을 만나서, 막힘없이 잘 통하는 성품이에요.",
          "easyNext": "타고난 쇠가 물을 만나서, 막힘없이 잘 통하는 성품이기도 해요.",
          "detail": "나를 나타내는 금(金)이 수(水)를 만났어요. 막힘없이 잘 통하는 성품이에요.",
          "tags": [
            "personality",
            "five-elements"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「性情論」 金見水以流通"
          }
        ],
        "references": []
      },
      {
        "id": "personality-ten-god-bigeop",
        "title": "비겁이 많고 일간이 강하다 (성격)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.bigeop",
              "op": "gte",
              "value": 3
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "strong"
            }
          ]
        },
        "then": {
          "statement": "일간과 같은 기운인 비겁이 3글자 이상이고 일간이 강하다. 『三命通會』 「論陽刃」은 겁재·양인이 많으면 조상을 떠나 스스로 집을 이룬다고 하고(刼財羊刃離祖成家), 양인은 성품이 굳세고 마음이 높다고 한다(性剛心髙). 『命理約言』은 일간이 강건하면 재를 반긴다고 한다. 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "나와 같은 기운이 많고 내 힘도 강해서, 물려받은 것에 기대기보다 스스로 터를 일구는 사람이에요. 세운 뜻도 쉽게 굽히지 않아요.",
          "easyNext": "여기에 나와 같은 기운이 많고 내 힘도 강해서, 물려받은 것에 기대기보다 스스로 터를 일구는 사람이에요. 세운 뜻도 쉽게 굽히지 않아요.",
          "detail": "나와 같은 기운이 많고 내 기운도 강한 사주예요. 물려받기보다 스스로 터를 일구고, 자기 뜻이 굳센 편이에요.",
          "caution": true,
          "remedy": "힘이 센 만큼 쏟을 곳이 있어야 편안하니, 이루고 싶은 목표를 하나 정해 두면 좋아요.",
          "remedyDetail": "강한 내 기운은 재물과 일처럼 내가 거두어 쓰는 데(재성)에서 빛나요. 힘을 쏟을 목표를 정해 두면 좋아요.",
          "tags": [
            "personality",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷五 「論陽刃」: 刼財羊刃離祖成家 · 性剛心髙"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 用伤官大法，日主强健则喜财"
          }
        ],
        "references": [],
        "note": "같은 대목의 사람을 낮추는 표현은 옮기지 않았다 (PRD 7.2)"
      },
      {
        "id": "personality-ten-god-bigeop-steady",
        "title": "비겁이 많지만 일간이 강하지 않다 (성격)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.bigeop",
              "op": "gte",
              "value": 3
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "in",
              "value": [
                "weak",
                "balanced"
              ]
            }
          ]
        },
        "then": {
          "statement": "일간과 같은 기운인 비겁이 3글자 이상이지만 다른 기운이 더 세서 일간이 강하다고 보지 않는다. 『三命通會』 「論陽刃」은 겁재·양인이 많으면 조상을 떠나 스스로 집을 이룬다고 하고(刼財羊刃離祖成家), 양인은 성품이 굳세고 마음이 높다고 한다(性剛心髙). 일간이 강하지 않으면 비겁이 일간을 받치는 쪽이라, 강한 일간을 재로 쓰라는 풀이는 붙이지 않는다(T7.5 RV-020). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "나와 같은 기운이 많아서, 물려받은 것에 기대기보다 스스로 터를 일구는 사람이에요. 내 힘이 아주 센 것은 아니라서, 닮은 사람과 함께할 때 더 든든해요.",
          "easyNext": "여기에 나와 같은 기운이 많아서, 물려받은 것에 기대기보다 스스로 터를 일구는 사람이에요. 내 힘이 아주 센 것은 아니라서, 닮은 사람과 함께할 때 더 든든해요.",
          "detail": "나와 같은 기운이 많지만, 사주 전체로는 내 기운이 강한 편이 아니에요. 물려받기보다 스스로 터를 일구고, 자기 뜻이 굳센 편이에요. 같은 기운이 곁에서 나를 받쳐 주는 짜임이에요.",
          "tags": [
            "personality",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷五 「論陽刃」: 刼財羊刃離祖成家 · 性剛心髙"
          }
        ],
        "references": [],
        "note": "같은 대목의 사람을 낮추는 표현은 옮기지 않았다 (PRD 7.2)"
      },
      {
        "id": "personality-ten-god-siksang",
        "title": "식상이 많다 (성격)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.tenGodGroups.siksang",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "내가 낳는 기운인 식상이 3글자 이상이다. 『三命通會』 「論食神」은 식신이 있으면 넉넉하고 여유로워 스스로 만족한다고 하고(優游自足), 「論傷官」은 상관이 재주가 많고 능하지만 남을 낮추고 기세가 높다고 한다(多藝多能使心機而傲物氣髙). 『命理約言』은 상관을 다스리는 데 인성이 으뜸이라고 한다.",
          "easy": "솜씨를 밖으로 펼치는 기운이 넉넉해서, 재주가 많고 여유로워요. 다만 그 재주를 너무 믿기 쉬워요.",
          "easyNext": "솜씨를 밖으로 펼치는 기운도 넉넉해서, 재주가 많고 여유로워요. 다만 그 재주를 너무 믿기 쉬워요.",
          "detail": "내가 낳는 기운인 식상이 많은 사주예요. 재주가 많고 여유롭지만, 자기 재주를 믿는 마음이 앞서기 쉬워요.",
          "caution": true,
          "remedy": "틈틈이 배우며 다듬으면 더 크게 빛나는 사람이에요.",
          "remedyDetail": "나를 돕는 기운인 인성이 이 힘을 다스려 줘요. 배우고 다듬는 시간을 가지면 재주가 더 빛나기 쉬워요.",
          "tags": [
            "personality",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷五 「論食神」: 優游自足 · 「論傷官」: 多藝多能使心機而傲物氣髙"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看傷官法」: 制伤之法，印运为上"
          }
        ],
        "references": []
      },
      {
        "id": "personality-ten-god-jaeseong",
        "title": "재성이 많다 (성격)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.tenGodGroups.jaeseong",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "내가 다스리는 기운인 재성이 3글자 이상이다. 『三命通會』 「論正財」는 정재가 성실하고 일을 검소하게 하며 총명하다고 하고(主人誠實行事儉約賦性聰明), 「論偏財」는 편재가 시원스러워 재물에 인색하지 않고 사람에게 정이 있다고 한다(主人慷慨不甚吝財與人有情). 같은 대목은 인색하거나 속이는 면도 함께 든다.",
          "easy": "재물의 기운이 크게 자리 잡아서, 성실하고 셈이 밝으며 사람을 잘 챙겨요.",
          "easyNext": "재물의 기운도 크게 자리 잡아서, 성실하고 셈이 밝으며 사람을 잘 챙겨요.",
          "detail": "내가 다스리는 기운인 재성이 많은 사주예요. 성실하고 셈이 밝으며, 사람을 잘 챙기는 편이에요.",
          "tags": [
            "personality",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷五 「論正財」: 主人誠實行事儉約賦性聰明 · 「論偏財」: 主人慷慨不甚吝財與人有情"
          }
        ],
        "references": []
      },
      {
        "id": "personality-ten-god-gwanseong",
        "title": "관성이 많다 (성격)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.tenGodGroups.gwanseong",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "나를 다스리는 기운인 관성이 3글자 이상이다. 『三命通會』 「論正官」은 관성이 온화하고 기품이 높다고 하고(官星愷悌貴氣軒昂), 「論偏官」은 편관의 성정이 범 같고 바람처럼 급하다고 한다(性情如虎急躁如風). 『命理約言』은 관성이 너무 많으면 식상으로 다스린다고 한다.",
          "easy": "스스로를 다잡는 힘이 세서, 온화하고 기품이 있어요. 그 힘이 지나치면 성미가 급해지기도 해요.",
          "easyNext": "스스로를 다잡는 힘도 세서, 온화하고 기품이 있어요. 그 힘이 지나치면 성미가 급해지기도 해요.",
          "detail": "나를 다스리는 기운인 관성이 많은 사주예요. 온화하고 기품이 있지만, 그 가운데 나를 세게 다잡는 기운(편관)이 많으면 마음이 급해지기 쉬워요.",
          "caution": true,
          "remedy": "속에 담아 둔 말과 생각을 밖으로 풀어내면, 다잡던 힘이 누그러져 한결 편안해요.",
          "remedyDetail": "내가 낳는 기운인 식상이 이 힘을 조절해 줘요. 하고 싶은 말과 생각을 밖으로 풀어내는 시간을 가지면 좋아요.",
          "tags": [
            "personality",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷五 「論正官」: 官星愷悌貴氣軒昂 · 「論偏官」: 性情如虎急躁如風"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看正官法」: 若官星太多，亦需食伤制之"
          }
        ],
        "references": []
      },
      {
        "id": "personality-ten-god-inseong",
        "title": "인성이 많다 (성격)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "chart.tenGodGroups.inseong",
          "op": "gte",
          "value": 3
        },
        "then": {
          "statement": "나를 돕는 기운인 인성이 3글자 이상이다. 『三命通會』 「論印綬」는 인수가 총명하고 지혜가 많으며 성품이 자애롭고, 말은 착하되 더디다고 한다(主聰明多智慧性慈恵語善良遲訥).",
          "easy": "배우고 받아들이는 기운이 많아서, 총명하고 마음이 너그러워요. 말은 신중하고 느린 편이에요.",
          "easyNext": "배우고 받아들이는 기운도 많아서, 총명하고 마음이 너그러워요. 말은 신중하고 느린 편이에요.",
          "detail": "나를 돕는 기운인 인성이 많은 사주예요. 총명하고 마음이 너그러우며, 말은 신중하고 느린 편이에요.",
          "tags": [
            "personality",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D29",
            "locator": "卷五 「論印綬」: 主聰明多智慧性慈恵語善良遲訥"
          }
        ],
        "references": []
      }
    ]
  },
  {
    "kind": "ruleCards",
    "id": "relationship",
    "title": "관계 규칙",
    "cards": [
      {
        "id": "relationship-spouse-palace-wealth",
        "title": "배우자 자리에 재성",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.tenGod",
              "op": "in",
              "value": [
                "jeongjae",
                "pyeonjae"
              ]
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)에 재성이 앉아 있고, 그 오행이 억부에서 용신·희신이다. 『子平真詮』 「论妻子」는 배우자 자리에 재·관이 앉으면 배우자가 어질고 귀하다고 하면서도(坐下财官，妻当贤贵), 좋고 나쁨은 월령 용신이 희기를 이루는 데 달렸다고 하고(此盖月令用神，配成喜忌), 『命理約言』 「看六亲法二」는 길신이 일지에 있으면 배우자의 힘을 입는다고 한다(吉神居日支 … 主受妻室之力). 그래서 재·관이 희용일 때만 좋게 읽는다(T7.5 RV-021). 억부 역할은 학파 설정에 따라 달라질 수 있다. 옛 책은 남자 사주의 아내 자리로 말했지만 여기서는 배우자 자리로 읽는다.",
          "easy": "배우자 자리에 아끼고 돌보는 기운이 있고, 그 기운이 나에게 힘이 돼요. 어진 짝을 만나 도움을 받기 쉬운 자리예요.",
          "detail": "배우자 자리(일지)에 재성(내가 거두어 아끼는 기운)이 앉아 있고, 이 기운이 사주에 필요한 기운이에요. 배우자(짝)가 어질고 반듯하며, 그 도움을 받기 쉬운 자리예요.",
          "tags": [
            "relationship",
            "spouse-palace"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 以妻论之，坐下财官，妻当贤贵 · 此盖月令用神，配成喜忌"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看六亲法二」: 日支为妻 · 如吉神居日支 … 主受妻室之力"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-officer",
        "title": "배우자 자리에 관성",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.tenGod",
              "op": "in",
              "value": [
                "jeonggwan",
                "pyeongwan"
              ]
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)에 관성이 앉아 있고, 그 오행이 억부에서 용신·희신이다. 『子平真詮』 「论妻子」는 배우자 자리에 재·관이 앉으면 배우자가 어질고 귀하다고 하면서도(坐下财官，妻当贤贵), 좋고 나쁨은 월령 용신이 희기를 이루는 데 달렸다고 하고(此盖月令用神，配成喜忌), 『命理約言』 「看六亲法二」는 길신이 일지에 있으면 배우자의 힘을 입는다고 한다(吉神居日支 … 主受妻室之力). 그래서 재·관이 희용일 때만 좋게 읽는다(T7.5 RV-021). 억부 역할은 학파 설정에 따라 달라질 수 있다. 옛 책은 남자 사주의 아내 자리로 말했지만 여기서는 배우자 자리로 읽는다.",
          "easy": "배우자 자리에 나를 바로잡아 주는 기운이 있고, 그 기운이 나에게 힘이 돼요. 올곧은 짝을 만나 도움을 받기 쉬운 자리예요.",
          "detail": "배우자 자리(일지)에 관성(나를 반듯하게 다잡는 기운)이 앉아 있고, 이 기운이 사주에 필요한 기운이에요. 배우자(짝)가 어질고 반듯하며, 그 도움을 받기 쉬운 자리예요.",
          "tags": [
            "relationship",
            "spouse-palace"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 以妻论之，坐下财官，妻当贤贵 · 此盖月令用神，配成喜忌"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看六亲法二」: 日支为妻 · 如吉神居日支 … 主受妻室之力"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-hurting",
        "title": "배우자 자리에 상관",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.tenGod",
              "op": "eq",
              "value": "sanggwan"
            },
            {
              "not": {
                "fact": "chart.dayBranch.role",
                "op": "in",
                "value": [
                  "yongsin",
                  "huisin"
                ]
              }
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)에 상관이 앉아 있고, 그 오행이 억부에서 용신·희신이 아니다. 『子平真詮』 「论妻子」는 배우자 자리에 상관이 앉으면 흉하다고 보고(妻坐伤官，凶也), 살격이 이를 만나 살을 다스리면 오히려 배우자가 안에서 돕는다고 한다(反主妻能内助). 상관이 필요한 기운이 아니므로 앞의 경계를 따른다. 억부 역할은 학파 설정에 따라 달라질 수 있다. 옛 책은 남자 사주의 아내 자리로 말했지만 여기서는 배우자 자리로 읽는다.",
          "easy": "배우자 자리에 재주를 거침없이 드러내는 기운이 있어서, 말이 마음보다 앞서기 쉬워요.",
          "detail": "배우자 자리(일지)에 상관(재주를 거침없이 드러내는 기운)이 앉아 있어요. 거침없는 말이 가까운 사이에서 부딪힘이 되기 쉬워요.",
          "caution": true,
          "remedy": "서로 이야기를 끝까지 듣는 시간을 두면 좋아요.",
          "remedyDetail": "말이 앞서기 쉬운 자리라, 서로 이야기를 끝까지 듣는 시간을 두면 좋아요.",
          "tags": [
            "relationship",
            "spouse-palace"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 妻坐伤官，凶也 … 煞格逢之，可以制煞，反主妻能内助"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-rob",
        "title": "배우자 자리에 겁재",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.tenGod",
              "op": "eq",
              "value": "geopjae"
            },
            {
              "not": {
                "fact": "chart.dayBranch.role",
                "op": "in",
                "value": [
                  "yongsin",
                  "huisin"
                ]
              }
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)에 겁재가 앉아 있고(일간이 양간이면 이 겁재가 양인이다), 그 오행이 억부에서 용신·희신이 아니다. 『子平真詮』 「论妻子」는 배우자 자리에 양인이 앉으면 흉하다고 본다(妻坐阳刃，凶也). 일간이 약해 일지의 도움에 기대는 경우는 용신·희신이 되어 이 카드가 맞지 않는다. 억부 역할은 학파 설정에 따라 달라질 수 있다. 옛 책은 남자 사주의 아내 자리로 말했지만 여기서는 배우자 자리로 읽는다.",
          "easy": "배우자 자리에 나와 겨루는 기운이 있어서, 가까운 사이에서도 지지 않으려는 마음이 앞서기 쉬워요.",
          "detail": "배우자 자리(일지)에 겁재(나와 겨루는 기운)가 앉아 있어요. 가까운 사이에서도 지지 않으려는 마음이 앞서기 쉬워요.",
          "caution": true,
          "remedy": "각자 맡을 몫을 미리 정해 두면 겨룰 일이 줄어들어요.",
          "remedyDetail": "각자의 몫과 함께 쓰는 몫을 미리 나눠 두면 좋아요.",
          "tags": [
            "relationship",
            "spouse-palace"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 妻坐阳刃，凶也"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-favorable",
        "title": "배우자 자리가 필요한 기운",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            },
            {
              "not": {
                "fact": "chart.dayBranch.tenGod",
                "op": "in",
                "value": [
                  "jeongjae",
                  "pyeonjae",
                  "jeonggwan",
                  "pyeongwan"
                ]
              }
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)의 오행이 억부에서 용신이나 희신이다(재성·관성이 앉은 경우는 그 카드에서 본다). 『命理約言』 「看六亲法二」는 일지를 아내 자리로 보는 옛 법을 이치 있다고 하고(日支为妻), 길신이 일지에 있으면 배우자의 힘을 입는다고 한다(吉神居日支 … 主受妻室之力). 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리에 나에게 힘이 되는 기운이 있어서, 짝의 도움을 받기 쉬운 편이에요.",
          "detail": "배우자 자리(일지)의 기운이 사주에 필요한 기운(용신·희신)이에요. 배우자(짝)의 도움을 받기 쉬운 자리예요.",
          "tags": [
            "relationship",
            "spouse-palace"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看六亲法二」: 日支为妻 · 如吉神居日支 … 主受妻室之力"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-unfavorable",
        "title": "배우자 자리가 꺼리는 기운",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "gisin",
                "gusin"
              ]
            },
            {
              "not": {
                "fact": "chart.dayBranch.tenGod",
                "op": "in",
                "value": [
                  "sanggwan",
                  "geopjae"
                ]
              }
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)의 오행이 억부에서 기신·구신이다. 『子平真詮』 「论妻子」는 배우자 자리에 재·관이 앉아도 좋지 않은 경우가 있는 것은 월령 용신이 희기를 이루기 때문이라고 하고(此盖月令用神，配成喜忌), 『命理約言』 「看六亲法二」는 길신이 일지에 있어야 배우자의 힘을 입는다고 한다(吉神居日支 … 主受妻室之力). 억부 역할은 학파 설정에 따라 달라질 수 있다. 상관·겁재가 앉은 경우는 그 카드에서 본다.",
          "easy": "배우자 자리에 나에게 조금 벅찬 기운이 있어서, 한쪽에 기대기보다 둘이 함께 맞춰 갈 때 편안해져요.",
          "detail": "배우자 자리(일지)의 기운이 이 사주에서 꺼리는 기운(균형을 더 흔드는 기운)이에요. 한쪽에 기대기보다 둘이 함께 맞춰 갈 때 편안해지는 사이예요.",
          "caution": true,
          "remedy": "서로 다른 점을 먼저 인정하고, 각자의 몫을 존중하면 좋아요.",
          "tags": [
            "relationship",
            "spouse-palace"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 以妻论之，坐下财官，妻当贤贵 · 此盖月令用神，配成喜忌"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看六亲法二」: 日支为妻 · 如吉神居日支 … 主受妻室之力"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-clashed",
        "title": "배우자 자리의 필요한 기운이 충을 받는다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.clashed",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)가 원국의 다른 지지와 충하고, 일지 오행이 억부에서 용신·희신이다. 『子平真詮』 「论妻子」는 배우자 자리가 쓸모 있는데 그 자리가 형충을 받는 것을 경계한다(妻宫有用而坐下刑冲). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리의 도움이 되는 기운을 다른 글자가 흔들고 있어서, 가까운 사이에 변화가 생기기 쉬워요.",
          "easyNext": "다만 이 자리를 다른 글자가 흔들고 있어서, 가까운 사이에 변화가 생기기 쉬워요.",
          "detail": "배우자 자리(일지)의 필요한 기운을 사주 안의 다른 글자가 충(서로 부딪쳐 흔듦)해요. 가까운 사이에 변화가 생기기 쉬워요.",
          "caution": true,
          "remedy": "서로의 생각을 자주 나누고, 큰 약속은 충분히 이야기한 뒤에 정하면 좋아요.",
          "tags": [
            "relationship",
            "spouse-palace",
            "clash"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 又有妻透成格，或妻宫有用而坐下刑冲"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-clashed-unneeded",
        "title": "배우자 자리의 꺼리는 기운이 충을 받는다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.clashed",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "gisin",
                "gusin"
              ]
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)가 원국의 다른 지지와 충하지만, 일지 오행이 억부에서 기신·구신이다. 『子平真詮』 「论妻子」의 경계는 배우자 자리가 쓸모 있을 때의 형충이라(妻宫有用而坐下刑冲), 꺼리는 기운이 흔들리는 이 짜임에는 그대로 붙이지 않는다. 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리를 다른 글자가 흔들지만, 벅찬 기운이 흔들리는 것이라 크게 걱정하지 않아도 돼요.",
          "easyNext": "이 자리를 다른 글자가 흔들고 있지만, 버거운 기운이 흔들리는 것이라 크게 걱정하지 않아도 돼요.",
          "detail": "배우자 자리(일지)를 사주 안의 다른 글자가 충(서로 부딪쳐 흔듦)하지만, 흔들리는 것은 이 사주에서 꺼리는 기운이에요. 그래서 변화가 있어도 크게 걱정할 일로 읽지 않아요.",
          "tags": [
            "relationship",
            "spouse-palace",
            "clash"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 又有妻透成格，或妻宫有用而坐下刑冲"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-palace-clashed-neutral",
        "title": "배우자 자리가 충을 받는다 (역할 한신·보류)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayBranch.clashed",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "hansin",
                "none"
              ]
            }
          ]
        },
        "then": {
          "statement": "일지(배우자 자리)가 원국의 다른 지지와 충한다. 일지 오행은 억부에서 한신이거나 억부 용신을 보류했다. 『子平真詮』 「论妻子」는 배우자 자리가 형충을 받는 것을 경계한다(妻宫有用而坐下刑冲). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리를 다른 글자가 흔들고 있어서, 관계에 변화가 생기기 쉬워요.",
          "easyNext": "또 이 자리를 다른 글자가 흔들고 있어서, 관계에 변화가 생기기 쉬워요.",
          "detail": "배우자 자리(일지)를 사주 안의 다른 글자가 충(서로 부딪쳐 흔듦)해요. 가까운 사이에 변화가 생기기 쉬우니 관계에 마음을 더 쓰면 좋아요.",
          "caution": true,
          "remedy": "이럴수록 서로의 생각을 자주 나누면 좋아요.",
          "remedyDetail": "흔들리는 자리일수록 서로의 생각을 자주 나누면 좋아요.",
          "tags": [
            "relationship",
            "spouse-palace",
            "clash"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 又有妻透成格，或妻宫有用而坐下刑冲"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-star-wealth-favorable",
        "title": "배우자 별(남명 재성)이 필요한 기운",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.spouseStar.kind",
              "op": "eq",
              "value": "jaeseong"
            },
            {
              "fact": "chart.spouseStar.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            }
          ]
        },
        "then": {
          "statement": "남명이고 재성이 원국에 보이며, 그 오행이 억부에서 용신·희신이다. 『滴天髓阐微』 「夫妻」는 재성을 배우자로 보고(以财为妻), 원주는 희신이 곧 재성이면 배우자가 좋다고 하고(如喜神即是财神) 희신과 재성이 서로 다투면 좋지 않다고 한다. 같은 장은 정재·편재를 나누는 것을 억지라고 하므로(虽分偏正之说，究竟勉强) 나누지 않는다. 이성 배우자를 전제로 한 옛 규칙이고, 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법이 있어요. 그 방법으로는 서로 든든하게 받쳐 주는 인연으로 봐요.",
          "easyNext": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법도 있어요. 그 방법으로는 서로 든든하게 받쳐 주는 인연으로 봐요.",
          "detail": "성별에 따라 배우자를 나타내는 기운을 다르게 보는 방법이에요. 이성 배우자를 전제로 한 규칙이라 참고로만 읽어 주세요. 이 사주에서 배우자를 나타내는 기운(재성, 내가 거두어 아끼는 기운)은 사주에 필요한 기운이라, 서로 힘이 되는 인연으로 봐요.",
          "tags": [
            "relationship",
            "spouse-star"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「一、夫妻」 任氏曰 子平之法，以财为妻 · 原注 如喜神即是财神"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-star-wealth-unfavorable",
        "title": "배우자 별(남명 재성)이 꺼리는 기운",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.spouseStar.kind",
              "op": "eq",
              "value": "jaeseong"
            },
            {
              "fact": "chart.spouseStar.role",
              "op": "in",
              "value": [
                "gisin",
                "gusin"
              ]
            }
          ]
        },
        "then": {
          "statement": "남명이고 재성이 원국에 보이며, 그 오행이 억부에서 기신·구신이다. 『滴天髓阐微』 「夫妻」는 재성을 배우자로 보고(以财为妻), 원주는 희신이 곧 재성이면 배우자가 좋다고 하고(如喜神即是财神) 희신과 재성이 서로 다투면 좋지 않다고 한다. 같은 장은 정재·편재를 나누는 것을 억지라고 하므로(虽分偏正之说，究竟勉强) 나누지 않는다. 이성 배우자를 전제로 한 옛 규칙이고, 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법이 있어요. 그 방법으로는 손발을 맞추는 데 시간이 걸리는 인연으로 봐요.",
          "easyNext": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법도 있어요. 그 방법으로는 손발을 맞추는 데 시간이 걸리는 인연으로 봐요.",
          "detail": "성별에 따라 배우자를 나타내는 기운을 다르게 보는 방법이에요. 이성 배우자를 전제로 한 규칙이라 참고로만 읽어 주세요. 이 사주에서 배우자를 나타내는 기운(재성, 내가 거두어 아끼는 기운)은 이 사주가 꺼리는 기운이라, 서로 맞춰 갈 일이 많은 인연으로 봐요.",
          "caution": true,
          "remedy": "바라는 것은 짐작에 맡기지 말고 또렷하게 전하면 좋아요.",
          "remedyDetail": "서로 바라는 것을 미리 말로 나누고, 함께 정할 일은 충분히 이야기한 뒤에 정하면 좋아요.",
          "tags": [
            "relationship",
            "spouse-star"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「一、夫妻」 任氏曰 子平之法，以财为妻 · 原注 如喜神即是财神"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-star-officer-favorable",
        "title": "배우자 별(여명 관성)이 필요한 기운",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.spouseStar.kind",
              "op": "eq",
              "value": "gwanseong"
            },
            {
              "fact": "chart.spouseStar.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            }
          ]
        },
        "then": {
          "statement": "여명이고 관성이 밝고 순하며(투출·통근, 지나치지 않음), 그 오행이 억부에서 용신·희신이다. 『滴天髓阐微』 「女命章」 원주는 관성이 밝고 순하면 좋다고 하고(局中官星明顺，夫贵而吉), 관성이 너무 왕하거나 약하면 다른 글자로 배우자를 본다. 그래서 관성이 천간에 드러나고 지지에 뿌리가 있으며 지나치지 않을 때만 배우자 별로 읽는다. 이성 배우자를 전제로 한 옛 규칙이고, 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법이 있어요. 그 방법으로는 서로 든든하게 받쳐 주는 인연으로 봐요.",
          "easyNext": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법도 있어요. 그 방법으로는 서로 든든하게 받쳐 주는 인연으로 봐요.",
          "detail": "성별에 따라 배우자를 나타내는 기운을 다르게 보는 방법이에요. 이성 배우자를 전제로 한 규칙이라 참고로만 읽어 주세요. 이 사주에서 배우자를 나타내는 기운(관성, 나를 반듯하게 다잡는 기운)은 사주에 필요한 기운이라, 서로 힘이 되는 인연으로 봐요.",
          "tags": [
            "relationship",
            "spouse-star"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「六、女命章」 原注 局中官星明顺，夫贵而吉"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-star-officer-unfavorable",
        "title": "배우자 별(여명 관성)이 꺼리는 기운",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.spouseStar.kind",
              "op": "eq",
              "value": "gwanseong"
            },
            {
              "fact": "chart.spouseStar.role",
              "op": "in",
              "value": [
                "gisin",
                "gusin"
              ]
            }
          ]
        },
        "then": {
          "statement": "여명이고 관성이 밝고 순하며(투출·통근, 지나치지 않음), 그 오행이 억부에서 기신·구신이다. 『滴天髓阐微』 「女命章」 원주는 관성이 밝고 순하면 좋다고 하고(局中官星明顺，夫贵而吉), 관성이 너무 왕하거나 약하면 다른 글자로 배우자를 본다. 그래서 관성이 천간에 드러나고 지지에 뿌리가 있으며 지나치지 않을 때만 배우자 별로 읽는다. 이성 배우자를 전제로 한 옛 규칙이고, 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법이 있어요. 그 방법으로는 손발을 맞추는 데 시간이 걸리는 인연으로 봐요.",
          "easyNext": "이성 배우자를 전제로 성별에 따라 짝을 읽는 방법도 있어요. 그 방법으로는 손발을 맞추는 데 시간이 걸리는 인연으로 봐요.",
          "detail": "성별에 따라 배우자를 나타내는 기운을 다르게 보는 방법이에요. 이성 배우자를 전제로 한 규칙이라 참고로만 읽어 주세요. 이 사주에서 배우자를 나타내는 기운(관성, 나를 반듯하게 다잡는 기운)은 이 사주가 꺼리는 기운이라, 서로 맞춰 갈 일이 많은 인연으로 봐요.",
          "caution": true,
          "remedy": "바라는 것은 짐작에 맡기지 말고 또렷하게 전하면 좋아요.",
          "remedyDetail": "서로 바라는 것을 미리 말로 나누고, 함께 정할 일은 충분히 이야기한 뒤에 정하면 좋아요.",
          "tags": [
            "relationship",
            "spouse-star"
          ]
        },
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「六、女命章」 原注 局中官星明顺，夫贵而吉"
          }
        ],
        "references": []
      },
      {
        "id": "relationship-spouse-star-mixed",
        "title": "배우자 자리와 배우자 별이 엇갈린다",
        "school": "common",
        "confidence": "low",
        "when": {
          "any": [
            {
              "all": [
                {
                  "fact": "chart.spouseStar.role",
                  "op": "in",
                  "value": [
                    "yongsin",
                    "huisin"
                  ]
                },
                {
                  "fact": "chart.dayBranch.role",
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
                  "fact": "chart.spouseStar.role",
                  "op": "in",
                  "value": [
                    "gisin",
                    "gusin"
                  ]
                },
                {
                  "fact": "chart.dayBranch.role",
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
          "statement": "배우자 자리(일지)와 배우자 별의 억부 역할이 엇갈린다(하나는 용신·희신, 하나는 기신·구신). 『子平真詮』 「论妻子」는 배우자 자리로, 『滴天髓阐微』 「夫妻」·「女命章」은 배우자 별로 보는데, 둘이 어긋날 때 어느 쪽을 앞세울지는 옛 책과 검수 의견이 갈린다(T8.2 RV-045). 그래서 둘 다 보이고 결론을 내지 않는다. 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리로 본 풀이와는 갈리는데, 무엇을 앞세울지는 보는 법마다 다르니 한쪽만으로 정하지는 마세요.",
          "detail": "배우자 자리와 배우자를 나타내는 기운이 서로 다른 쪽을 가리켜요. 어느 쪽을 먼저 볼지는 사주를 보는 법에 따라 갈리니, 한쪽만으로 단정하지 말고 함께 참고해 주세요.",
          "tags": [
            "relationship",
            "spouse-star"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 以妻论之，坐下财官，妻当贤贵 · 此盖月令用神，配成喜忌"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「一、夫妻」 以财为妻 · 「六、女命章」 局中官星明顺"
          }
        ],
        "references": []
      }
    ]
  },
  {
    "kind": "ruleCards",
    "id": "wealth",
    "title": "재물 규칙",
    "cards": [
      {
        "id": "wealth-strong-self",
        "title": "일간이 강하고 재성이 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "strong"
            },
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "일간이 강하고 재성이 있다. 『命理約言』 「看偏正財法」은 재를 볼 때 일간의 강약이 먼저라, 일간이 강하면 재를 돕고 약하면 일간을 도와야 한다고 하고(日干强，则当扶财，日干弱，则当扶日), 근원이 멀고 흐름이 길면 써도 걱정할 것이 없다고 한다(源远流长，挥霍岂忧睥睨). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "맡는 일과 벌이의 크기를 조금씩 키워 가도 좋은 사주예요.",
          "detail": "내 기운이 강하고 재성도 있는 사주예요. 재물을 감당할 힘이 있는 편이에요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干强，则当扶财，日干弱，则当扶日 · 源远流长，挥霍岂忧睥睨"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-output-flow",
        "title": "식상이 재성을 낳는 흐름",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "strong"
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "gte",
              "value": 1
            }
          ]
        },
        "then": {
          "statement": "일간이 강하고 식상과 재성이 함께 있다. 『子平真詮』 「论财」는 재가 식신의 생을 받고 일간이 강하면 정이 있다고 하고(有财用食生者，身强而不露官，略带一位比劫，益觉有情), 「论食神」은 식신이 정재를 낳아 반긴다고 한다(以其能生正财，所以喜之). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "솜씨가 재물로 이어지는 흐름이 있어서, 잘하는 일이 자연스럽게 벌이가 되는 편이에요.",
          "detail": "내 기운이 강하고, 식상이 재성을 낳는 흐름이 있어요. 솜씨와 재주가 자연스럽게 재물로 이어지기 쉬워요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论财」 有财用食生者，身强而不露官，略带一位比劫，益觉有情"
          },
          {
            "id": "DV-D34",
            "locator": "「论食神」 食神本属泄气，以其能生正财，所以喜之"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "식상생재를 솜씨로 재물을 만드는 성향으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "wealth-heavy-weak-self",
        "title": "재성이 많고 일간이 약하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "gte",
              "value": 3
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "weak"
            }
          ]
        },
        "then": {
          "statement": "재성이 3글자 이상인데 일간이 약하다. 『命理約言』 「看偏正財法」은 일간이 약하면 일간을 도와야 하고(日干弱，则当扶日), 재가 너무 왕해 비겁을 쓰는 것은 재를 나누려는 것이 아니라 일간을 돕기 위해서라고 한다(财神太旺，而用比劫，盖爱其助主，非取其分财). 힘이 약하면 지키기 어렵다고도 한다(力微势弱，扃钥何难劫夺乎). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "버는 것보다 들어온 재물을 지키는 데 힘이 더 들기 쉬워요.",
          "detail": "재성은 많은데 내 기운이 약한 사주예요. 들어온 재물을 지키는 데 힘이 들기 쉬워요.",
          "caution": true,
          "remedy": "뜻이 같은 사람과 돈을 살피는 일부터 함께 하면 한결 가벼워져요.",
          "remedyDetail": "나와 같은 기운(비겁)이 곁에 있으면 재물을 감당하기가 한결 쉬워요. 혼자 다 맡기보다 믿을 만한 사람과 나누어 맡으면 좋아요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干弱，则当扶日 · 财神太旺，而用比劫，盖爱其助主，非取其分财 · 力微势弱，扃钥何难劫夺乎"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-light-output",
        "title": "재성이 가볍고 식상이 있으며 일간이 강하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "lte",
              "value": 1
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "strong"
            }
          ]
        },
        "then": {
          "statement": "일간이 강하고, 재성이 1글자 이하이며 식상이 있다. 『命理約言』 「看偏正財法」은 일간이 강하면 재를 도와야 한다고 하고(日干强，则当扶财), 재가 너무 약하면 식상을 써서 재를 낳게 하되 일간의 기운이 새는 것을 막아야 한다고 한다(财神太衰，而用食伤，虽籍其生财，亦防其泄主). 일간이 강해 새는 걱정은 적다. 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "내 재주가 재물을 낳아 주는 사주예요. 솜씨를 키우는 데 들인 시간이 나중에 벌이로 돌아오기 쉬워요.",
          "detail": "재성은 적지만 식상(솜씨·표현의 기운)이 있고 내 기운도 강해요. 내 재주가 재물을 낳아 주는 사주예요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干强，则当扶财 · 财神太衰，而用食伤，虽籍其生财，亦防其泄主"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-light-output-weak",
        "title": "재성이 가볍고 식상이 있으나 일간이 약하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "lte",
              "value": 1
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "weak"
            }
          ]
        },
        "then": {
          "statement": "재성이 1글자 이하이고 식상이 있지만 일간이 약하다. 『命理約言』 「看偏正財法」은 일간이 약하면 일간을 도와야 한다고 하고(日干弱，则当扶日), 재가 너무 약해 식상을 쓰더라도 일간의 기운이 새는 것을 막아야 한다고 한다(财神太衰，而用食伤，虽籍其生财，亦防其泄主). 그래서 재주로 재물을 낳는다고 바로 읽지 않는다(T7.5 RV-019). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "솜씨는 좋은데, 그 재주를 쓰는 데 힘이 많이 드는 편이에요.",
          "detail": "재성은 적고 식상(솜씨·표현의 기운)은 있지만, 사주 전체로 보면 내 기운이 약한 편이에요. 재주를 쓰느라 내 힘이 빠지기 쉬우니, 먼저 내 힘부터 받쳐 주면 좋아요.",
          "caution": true,
          "remedy": "일하는 만큼 쉬고 배우는 때를 챙겨 바탕 힘부터 기르면 좋아요.",
          "remedyDetail": "일하는 만큼 쉬고 배우는 때를 챙겨 바탕 힘을 기르면 좋아요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干弱，则当扶日 · 财神太衰，而用食伤，虽籍其生财，亦防其泄主"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-pair-weak-helped",
        "title": "재성이 둘이고 일간이 약하나 비겁이 곁에 있다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "eq",
              "value": 2
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "eq",
              "value": 0
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "weak"
            },
            {
              "fact": "chart.tenGodGroups.bigeop",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.tenGodGroups.bigeop",
              "op": "lte",
              "value": 2
            }
          ]
        },
        "then": {
          "statement": "재성이 2글자이고 식상은 없으며 일간이 약한데, 비겁이 곁에 있다. 『命理約言』 「看偏正財法」은 일간이 약하면 일간을 도와야 한다고 하고(日干弱，则当扶日), 재가 왕할 때 비겁을 쓰는 것은 재를 나누려는 것이 아니라 일간을 돕기 위해서라고 한다(财神太旺，而用比劫，盖爱其助主，非取其分财). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "나와 같은 기운이 곁에서 받쳐 줘서, 혼자보다 함께할 때 재물을 감당하기 쉬워요.",
          "detail": "재성(재물의 기운)이 있고 내 기운은 약한 편이지만, 나와 같은 기운이 곁에서 받쳐 줘요. 같은 기운이 나를 도와 재물을 감당할 수 있어요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干弱，则当扶日 · 财神太旺，而用比劫，盖爱其助主，非取其分财"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-pair-weak-alone",
        "title": "재성이 둘이고 일간이 약하며 받쳐 줄 비겁이 없다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "eq",
              "value": 2
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "eq",
              "value": 0
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "weak"
            },
            {
              "fact": "chart.tenGodGroups.bigeop",
              "op": "eq",
              "value": 0
            }
          ]
        },
        "then": {
          "statement": "재성이 2글자이고 식상과 비겁이 없으며 일간이 약하다. 『命理約言』 「看偏正財法」은 일간이 약하면 일간을 도와야 한다고 하고(日干弱，则当扶日), 힘이 약하면 지키기 어렵다고 한다(力微势弱，扃钥何难劫夺乎). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "곁에서 받쳐 줄 기운이 보이지 않아서, 들어온 재물을 혼자 지키려면 힘이 들기 쉬워요.",
          "detail": "재성(재물의 기운)은 있는데 내 기운이 약하고, 곁에서 받쳐 줄 같은 기운도 없어요. 들어온 재물을 지키는 데 힘이 들기 쉬워요.",
          "caution": true,
          "remedy": "믿을 만한 사람의 도움을 받아 함께 관리하면 좋아요.",
          "remedyDetail": "감당할 수 있는 만큼만 맡고, 믿을 만한 사람의 도움을 받아 함께 관리하면 좋아요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干弱，则当扶日 · 力微势弱，扃钥何难劫夺乎"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-output-heavy-weak",
        "title": "재성이 둘이고 식상이 많으나 일간이 약하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "eq",
              "value": 2
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "gte",
              "value": 2
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "weak"
            }
          ]
        },
        "then": {
          "statement": "재성이 2글자이고 식상이 2글자 이상인데 일간이 약하다. 『命理約言』 「看偏正財法」은 일간이 약하면 일간을 도와야 한다고 한다(日干弱，则当扶日). 식상이 재를 낳는 흐름이 있어도 일간이 약하면 그 흐름이 일간의 기운을 빼므로, 먼저 일간을 돕는 쪽으로 읽는다(T7.5 RV-029). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "버는 길이 내 솜씨 쪽에 열려 있지만, 서두르면 벅차기 쉬워요.",
          "detail": "재주(식상)가 재물(재성)을 낳는 흐름은 있지만, 내 기운이 약해 그 흐름을 감당하기 벅찰 수 있어요. 먼저 내 힘부터 받쳐 주면 좋아요.",
          "caution": true,
          "remedy": "먼저 배우고 쉬며 바탕 힘을 기르면, 재물을 오래 지키는 데도 도움이 돼요.",
          "remedyDetail": "일을 크게 벌이기보다 배우고 쉬며 바탕 힘을 기르면 재물도 오래 가기 쉬워요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干弱，则当扶日"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-hidden-strong",
        "title": "재성·식상이 없고 일간이 강하다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "eq",
              "value": 0
            },
            {
              "fact": "chart.tenGodGroups.siksang",
              "op": "eq",
              "value": 0
            },
            {
              "fact": "chart.dayMaster.strength",
              "op": "eq",
              "value": "strong"
            }
          ]
        },
        "then": {
          "statement": "원국 글자에 재성과 식상이 없고 일간이 강하다. 『命理約言』 「看偏正財法」은 일간이 강하면 재를 도와야 한다고 한다(日干强，则当扶财). 원국에 재도 재를 낳는 식상도 없으니, 재는 재성·식상이 들어오는 운에서 본다(T7.5 RV-029). 강약 판단은 학파 설정에 따라 달라질 수 있다.",
          "easy": "재물의 기운이 들어오는 해와 달은 따로 있으니, 그때 힘을 모아 쏟으면 좋아요.",
          "detail": "타고난 사주(원국)에는 재성(재물의 기운)과 식상(솜씨·표현의 기운)이 없고, 내 기운은 강해요. 재물은 이 기운들이 들어오는 운에서 더 잘 보이니, 그때 힘을 쏟으면 좋아요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干强，则当扶财"
          }
        ],
        "references": []
      },
      {
        "id": "wealth-rivals",
        "title": "비겁이 많고 재성이 가볍다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "chart.tenGodGroups.bigeop",
              "op": "gte",
              "value": 3
            },
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "gte",
              "value": 1
            },
            {
              "fact": "chart.tenGodGroups.jaeseong",
              "op": "lte",
              "value": 2
            }
          ]
        },
        "then": {
          "statement": "비겁이 3글자 이상이고 재성은 1~2글자로 가볍다. 『子平真詮』 「论阳刃」은 양인을 내 정재를 빼앗는 신이라 하고(阳刃者，劫我正财之神), 「论财」는 재가 가볍고 겁이 드러나면 부득이 상관을 쓴다고 한다(财轻透劫，不得己而用之). 「论建禄月劫」은 겁을 재로 바꾸면 빼어나다고 한다(化劫为财).",
          "easy": "재물을 함께 나눌 사람이 많은 사주라, 내 몫이 흐려지기 쉬워요.",
          "easyNext": "그런데 재물을 함께 나눌 사람도 많아서, 내 몫이 흐려지기 쉬워요.",
          "detail": "나와 같은 기운이 많고 재성은 가벼운 사주예요. 같은 기운이 재물을 나누어 가져가기 쉬워요.",
          "caution": true,
          "remedy": "함께 쓰는 돈은 따로 정해 두고, 솜씨를 넓혀 새로 벌 길을 만들면 좋아요.",
          "remedyDetail": "솜씨·표현의 기운(식상)이 그 기운을 재물로 바꿔 줘요. 함께 쓰는 돈과 내 몫을 미리 나눠 두면 좋아요.",
          "tags": [
            "wealth",
            "ten-gods"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论阳刃」 阳刃者，劫我正财之神"
          },
          {
            "id": "DV-D34",
            "locator": "「论财」 盖伤官本非美物，财轻透劫，不得己而用之"
          },
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 至于化劫为财，与化劫为生，尤为秀气"
          }
        ],
        "references": []
      }
    ]
  },
  {
    "kind": "ruleCards",
    "id": "year-luck",
    "title": "올해 운 규칙",
    "cards": [
      {
        "id": "year-handover",
        "title": "올해 안에 대운이 바뀐다",
        "school": "common",
        "confidence": "medium",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "fact": "luck.handover",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "그해 입춘부터 다음 입춘 사이에 대운이 바뀐다(교운). 『命理約言』 「行运赋」은 교운이 어느 해에 드는지 알아야 한다고 하면서도(知人命之交运，应在何年), 교운에 꼭 탈이 있다는 말은 따르지 않는다(谓交接必咎，岂行运福利而亦然). 이 풀이는 그해 입춘에 흐르는 대운과 맞춰 본 것이라, 교운 뒤의 달은 새 대운과 함께 다시 본다.",
          "easy": "이 해에는 새로운 10년 운도 시작돼요. 여기 적은 글은 그 전의 흐름으로 본 것이라, 바뀐 뒤에는 새 10년의 풀이도 함께 읽어 주세요.",
          "detail": "올해 안에 10년 운이 바뀌어요. 올해 풀이는 입춘 때의 10년 운으로 본 것이라, 바뀐 뒤에는 새 10년 운과 함께 다시 보면 좋아요.",
          "tags": [
            "year",
            "handover"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷二 「行运赋」: 知人命之郊运，应在何年 · 谓郊接必咎，岂行运福利而亦然"
          },
          {
            "id": "DV-D35",
            "locator": "「歲運論」 休咎係乎運，尤係乎歲"
          }
        ],
        "references": [],
        "note": "세운과 대운의 관계는 그해 입춘에 흐르는 대운으로 본다 (T4.8 결정 6)"
      },
      {
        "id": "year-career-officer-favorable",
        "title": "올해 관성이 용신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "gwanseong"
                    },
                    {
                      "fact": "luck.stem.role",
                      "op": "in",
                      "value": [
                        "yongsin",
                        "huisin"
                      ]
                    }
                  ]
                },
                {
                  "all": [
                    {
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "gwanseong"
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
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 관성이고, 그 오행이 억부에서 용신·희신이다. 『命理約言』 「行运赋」은 운에서 재·관·인·식을 만나면 반긴다고 하고(吉若财官印食，喜于相见), 『子平真詮』 「论行运」은 원국이 반기는 신을 운이 도우면 좋은 운이라 한다(命中所喜之神，我得而助之者是也). 관성은 맡은 자리와 책임으로 읽는다. 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "일 쪽으로 나에게 필요한 기운이 들어와서, 한 걸음 더 나서서 이끌어 봐도 좋아요.",
          "easyNext": "일에는 힘이 실려서, 한 걸음 더 나서서 이끌어 봐도 좋아요.",
          "detail": "올해는 사주에 필요한 기운이 일의 자리(관성)로 들어와요. 맡은 일과 책임에서 힘을 내기 좋은 해로 읽어요.",
          "tags": [
            "year",
            "career"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷二 「行运赋」: 吉若财官印食，喜于相见"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」 何为喜？命中所喜之神，我得而助之者是也"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "관성 운을 직장·책임으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "year-career-officer-caution",
        "title": "올해 관성이 기신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "gwanseong"
                    },
                    {
                      "fact": "luck.stem.role",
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
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "gwanseong"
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
                }
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 관성이고, 그 오행이 억부에서 기신·구신이다. 『子平真詮』 「论行运」은 원국이 꺼리는 것을 운이 거스르면 나쁜 운이라 하고(命中所忌，我逆而施之者是也), 『命理約言』 「看流年法」은 원국과 운의 기신이 모일 때 흉을 늘리는지 줄이는지 따져 보라고 한다(柱运忌神交会，能增凶乎，能减凶乎). 원국에서 그 기운을 막아 주는 글자가 있는지 함께 본다. 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "일 쪽으로 벅찬 기운이 들어와서, 맡은 일의 부담이 늘기 쉬워요.",
          "easyNext": "일은 늘어나는데 손은 모자라기 쉬워요.",
          "detail": "올해는 사주가 꺼리는 기운이 일의 자리(관성)로 들어와요. 맡은 일의 부담이 커지기 쉬운 해로 읽어요.",
          "caution": true,
          "remedy": "먼저 할 일부터 정하고, 나머지는 나누어 맡으면 좋아요.",
          "remedyDetail": "일을 한꺼번에 늘리기보다 우선순위를 정해 나누어 맡으면 좋아요. 원국에 그 기운을 막아 주는 글자가 있으면 부담이 줄어들 수 있어요.",
          "tags": [
            "year",
            "career"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」 何谓忌？命中所忌，我逆而施之者是也"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看流年大运法」 看流年法: 柱运忌神郊会，能增凶乎，能减凶乎"
          }
        ],
        "references": []
      },
      {
        "id": "year-career-output-favorable",
        "title": "올해 식상이 용신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "siksang"
                    },
                    {
                      "fact": "luck.stem.role",
                      "op": "in",
                      "value": [
                        "yongsin",
                        "huisin"
                      ]
                    }
                  ]
                },
                {
                  "all": [
                    {
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "siksang"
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
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 식상이고, 그 오행이 억부에서 용신·희신이다. 『命理約言』 「行运赋」은 운에서 재·관·인·식을 만나면 반긴다고 하고(吉若财官印食，喜于相见), 『子平真詮』 「论行运」은 원국이 반기는 신을 운이 도우면 좋은 운이라 한다(命中所喜之神，我得而助之者是也). 식상은 솜씨와 표현으로 읽는다. 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "솜씨 쪽으로 나에게 필요한 기운이 들어와서, 아껴 둔 생각이나 작품을 꺼내 놓기에 알맞아요.",
          "easyNext": "솜씨를 펼치기에도 좋은 때라, 아껴 둔 생각이나 작품을 꺼내 놓기에 알맞아요.",
          "detail": "올해는 사주에 필요한 기운이 솜씨의 자리(식상)로 들어와요. 생각과 재주를 드러내기 좋은 해로 읽어요.",
          "tags": [
            "year",
            "career"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷二 「行运赋」: 吉若财官印食，喜于相见"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」 何为喜？命中所喜之神，我得而助之者是也"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "식상 운을 솜씨·표현을 드러내는 해로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "year-career-output-caution",
        "title": "올해 식상이 기신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "siksang"
                    },
                    {
                      "fact": "luck.stem.role",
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
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "siksang"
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
                }
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 식상이고, 그 오행이 억부에서 기신·구신이다. 『子平真詮』 「论行运」은 정관에 인이 없는데 상관 운이 오는 것을 나쁜 운의 예로 들고(正官无印，而运行伤), 『命理約言』 「看食神法」은 식신이 재를 낳지 못하면 내 기운만 샌다고 한다(徒泄我气耳). 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "솜씨 쪽으로 벅찬 기운이 들어와서, 힘을 많이 쏟다 지치기 쉬워요.",
          "easyNext": "솜씨를 쓰는 데는 힘이 많이 들어서, 금세 지치기 쉬워요.",
          "detail": "올해는 사주가 꺼리는 기운이 솜씨의 자리(식상)로 들어와요. 힘을 많이 쏟아 지치기 쉬운 해로 읽어요.",
          "caution": true,
          "remedy": "다 잘하려 하기보다 끝낼 일부터 골라 보세요.",
          "remedyDetail": "하고 싶은 일을 한꺼번에 벌이기보다 끝낼 일부터 고르면 좋아요. 일하는 만큼 쉬는 때도 챙기면 좋아요.",
          "tags": [
            "year",
            "career"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」 如正官无印，而运行伤"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看食神法」: 否则顽而不灵，徒泄我气耳"
          }
        ],
        "references": []
      },
      {
        "id": "year-career-seal-favorable",
        "title": "올해 인성이 용신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "inseong"
                    },
                    {
                      "fact": "luck.stem.role",
                      "op": "in",
                      "value": [
                        "yongsin",
                        "huisin"
                      ]
                    }
                  ]
                },
                {
                  "all": [
                    {
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "inseong"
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
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 인성이고, 그 오행이 억부에서 용신·희신이다. 『子平真詮』 「论行运」은 일간이 가벼울 때 인 운을 만나는 것을 좋은 운의 예로 들고(身轻而运逢印), 『命理約言』 「行运赋」은 운에서 재·관·인·식을 만나면 반긴다고 한다(吉若财官印食，喜于相见). 인성은 배움과 도움으로 읽는다. 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배움 쪽으로 나에게 필요한 기운이 들어와서, 나에게 맞는 선생님이나 책을 찾아보기 좋은 때예요.",
          "easyNext": "배우는 일에는 속도가 붙기 쉬워서, 나에게 맞는 선생님이나 책을 찾아보기 좋은 때예요.",
          "detail": "올해는 사주에 필요한 기운이 배움의 자리(인성)로 들어와요. 배우고 도움을 받기 좋은 해로 읽어요.",
          "tags": [
            "year",
            "career"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」 食带煞以成格，身轻而运逢印"
          },
          {
            "id": "DV-D31",
            "locator": "卷二 「行运赋」: 吉若财官印食，喜于相见"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "인성 운을 배움·문서·도움의 해로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "year-career-seal-caution",
        "title": "올해 인성이 기신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "inseong"
                    },
                    {
                      "fact": "luck.stem.role",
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
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "inseong"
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
                }
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 인성이고, 그 오행이 억부에서 기신·구신이다. 『命理約言』 「行运赋」은 운에서 형·충·효·겁을 만나면 편안하지 않은 일이 많다고 하고(凶若刑冲枭劫，多主不安), 『子平真詮』 「论行运」은 칠살을 식신으로 다스리는데 효신(편인) 운이 오는 것을 나쁜 운의 예로 든다(七煞食制，而运逢枭). 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배움 쪽으로 벅찬 기운이 들어와서, 준비만 하다 시작이 늦어지기 쉬워요.",
          "easyNext": "한편 준비만 하다 시작이 늦어지기 쉬워요.",
          "detail": "올해는 사주가 꺼리는 기운이 배움의 자리(인성)로 들어와요. 생각이 많아지고 움직임이 더뎌지기 쉬운 해로 읽어요.",
          "caution": true,
          "remedy": "계획을 작게 나누어 하나씩 해 보세요.",
          "remedyDetail": "계획을 작게 나누어 하나씩 해 보면 좋아요. 생각을 적어 두고 할 일을 정하면 움직이기 쉬워요.",
          "tags": [
            "year",
            "career"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷二 「行运赋」: 凶若刑冲枭劫，多主不安"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」 七煞食制，而运逢枭"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "기신 인성 운을 생각이 많아지는 해로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "year-wealth-favorable",
        "title": "올해 재성이 용신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "jaeseong"
                    },
                    {
                      "fact": "luck.stem.role",
                      "op": "in",
                      "value": [
                        "yongsin",
                        "huisin"
                      ]
                    }
                  ]
                },
                {
                  "all": [
                    {
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "jaeseong"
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
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 재성이고, 그 오행이 억부에서 용신·희신이다. 『子平真詮』 「论财」는 재를 내가 다스려 쓰는 것이라 하고(财为我克，使用之物也), 『命理約言』 「行运赋」은 운에서 재·관·인·식을 만나면 반긴다고 한다(吉若财官印食，喜于相见). 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "돈 쪽으로 나에게 필요한 기운이 들어와서, 애쓴 만큼 손에 남는 편이에요.",
          "easyNext": "돈에서는 애쓴 만큼 손에 남는 편이에요.",
          "detail": "올해는 사주에 필요한 기운이 재물의 자리(재성)로 들어와요. 재물을 다루는 일에 힘을 쓰기 좋은 해로 읽어요.",
          "tags": [
            "year",
            "wealth"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论财」 财为我克，使用之物也"
          },
          {
            "id": "DV-D31",
            "locator": "卷二 「行运赋」: 吉若财官印食，喜于相见"
          }
        ],
        "references": []
      },
      {
        "id": "year-wealth-caution",
        "title": "올해 재성이 기신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "jaeseong"
                    },
                    {
                      "fact": "luck.stem.role",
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
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "jaeseong"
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
                }
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 재성이고, 그 오행이 억부에서 기신·구신이다. 『命理約言』 「看偏正財法」은 일간이 약하면 재보다 일간을 도와야 한다고 하고(日干弱，则当扶日), 『子平真詮』 「论行运」은 원국이 꺼리는 것을 운이 거스르면 나쁜 운이라 한다(命中所忌，我逆而施之者是也). 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "돈 쪽으로 벅찬 기운이 들어와서, 서둘러 정하면 아쉬움이 남기 쉬워요.",
          "easyNext": "돈은 들고 나는 폭이 커져서, 서둘러 정하면 아쉬움이 남기 쉬워요.",
          "detail": "올해는 사주가 꺼리는 기운이 재물의 자리(재성)로 들어와요. 돈이 드나드는 일에 마음을 더 쓰기 쉬운 해로 읽어요.",
          "caution": true,
          "remedy": "쓰기 전에 하루만 더 생각하고, 나간 돈은 그날그날 적어 보세요.",
          "remedyDetail": "들어오고 나가는 돈의 흐름을 적어 두고, 큰돈이 드는 결정은 여유를 두고 정하면 좋아요.",
          "tags": [
            "year",
            "wealth"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 日干弱，则当扶日"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」 何谓忌？命中所忌，我逆而施之者是也"
          }
        ],
        "references": []
      },
      {
        "id": "year-wealth-rivals",
        "title": "올해 비겁이 기신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "bigeop"
                    },
                    {
                      "fact": "luck.stem.role",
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
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "bigeop"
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
                }
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 비겁이고, 그 오행이 억부에서 기신·구신이다. 『命理約言』 「行运赋」은 운에서 형·충·효·겁을 만나면 편안하지 않은 일이 많다고 하고(凶若刑冲枭劫，多主不安), 『子平真詮』 「论阳刃」은 양인을 내 정재를 빼앗는 신이라 한다(劫我正财之神). 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "돈은 가만히 지키기만 하면 나뉘어 나가기 쉬워요.",
          "detail": "올해는 나와 같은 기운(비겁)이 사주가 꺼리는 쪽으로 들어와요. 재물이 나뉘어 나가기 쉬운 해로 읽어요.",
          "caution": true,
          "remedy": "솜씨를 살려 새로 버는 쪽에 힘을 쏟으면, 나가던 힘이 재물로 바뀌어요.",
          "remedyDetail": "함께 쓰는 돈과 내 몫을 미리 나눠 두면 좋아요. 솜씨와 재주(식상)를 쓰면 그 기운이 재물로 바뀌기 쉬워요.",
          "tags": [
            "year",
            "wealth"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷二 「行运赋」: 凶若刑冲枭劫，多主不安"
          },
          {
            "id": "DV-D34",
            "locator": "「论阳刃」 阳刃者，劫我正财之神"
          },
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 至于化劫为财，与化劫为生，尤为秀气"
          }
        ],
        "references": []
      },
      {
        "id": "year-relationship-day-clash",
        "title": "올해 세운 지지가 일지(배우자 자리)의 필요한 기운과 충한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "fact": "luck.clash.day",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "yongsin",
                "huisin"
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 지지가 일지(배우자 자리)와 충하고, 일지 오행이 억부에서 용신·희신이다. 『子平真詮』 「论妻子」는 배우자 자리가 쓸모 있는데 형충을 받는 것을 경계하고(妻宫有用而坐下刑冲), 「论行运」은 운이 일·시를 충하면 느리게 온다고 한다(冲年月则急，冲日时则缓也). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리의 도움이 되는 기운이 흔들려서, 짝과의 사이에 마음이 쓰이기 쉬워요.",
          "easyNext": "가까운 사이를 보면, 배우자 자리의 도움이 되는 기운이 흔들려서 마음이 쓰이기 쉬워요.",
          "detail": "올해는 배우자 자리(일지)의 필요한 기운을 흔드는 기운이 들어와요. 가까운 관계에 마음을 더 쓰면 좋은 해예요.",
          "caution": true,
          "remedy": "큰 약속은 서두르지 말고, 서로 바라는 것부터 맞춰 보면 좋아요.",
          "remedyDetail": "가까운 사람과 생각을 자주 나누고, 큰 약속은 충분히 이야기한 뒤에 정하면 좋아요.",
          "tags": [
            "year",
            "relationship"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 又有妻透成格，或妻宫有用而坐下刑冲"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」 冲年月则急，冲日时则缓也"
          }
        ],
        "references": []
      },
      {
        "id": "year-relationship-day-clash-unneeded",
        "title": "올해 세운 지지가 일지(배우자 자리)의 꺼리는 기운과 충한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "fact": "luck.clash.day",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "gisin",
                "gusin"
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 지지가 일지(배우자 자리)와 충하지만, 일지 오행이 억부에서 기신·구신이다. 『子平真詮』 「论妻子」의 경계는 배우자 자리가 쓸모 있을 때의 형충이라(妻宫有用而坐下刑冲), 꺼리는 기운이 흔들리는 이 해에는 그대로 붙이지 않는다. 「论行运」은 운이 일·시를 충하면 느리게 온다고 한다(冲年月则急，冲日时则缓也). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리가 흔들려도 버거운 기운이 움직이는 것뿐이라, 걱정을 앞세우지 않아도 괜찮아요.",
          "easyNext": "가까운 사이를 보면, 배우자 자리가 흔들려도 버거운 기운이 움직이는 것뿐이라 걱정을 앞세우지 않아도 괜찮아요.",
          "detail": "올해는 배우자 자리(일지)를 흔드는 기운이 들어오지만, 흔들리는 것은 이 사주에서 꺼리는 기운이에요. 변화가 있어도 크게 걱정할 일로 읽지 않아요.",
          "tags": [
            "year",
            "relationship"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 又有妻透成格，或妻宫有用而坐下刑冲"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」 冲年月则急，冲日时则缓也"
          }
        ],
        "references": []
      },
      {
        "id": "year-relationship-day-clash-neutral",
        "title": "올해 세운 지지가 일지(배우자 자리)와 충한다 (역할 한신·보류)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "fact": "luck.clash.day",
              "op": "eq",
              "value": true
            },
            {
              "fact": "chart.dayBranch.role",
              "op": "in",
              "value": [
                "hansin",
                "none"
              ]
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 지지가 일지(배우자 자리)와 충한다. 일지 오행은 억부에서 한신이거나 억부 용신을 보류했다. 『子平真詮』 「论妻子」는 배우자 자리가 형충을 받는 것을 경계하고(妻宫有用而坐下刑冲), 「论行运」은 운이 일·시를 충하면 느리게 온다고 한다(冲年月则急，冲日时则缓也). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "배우자 자리가 흔들려서, 짝과의 사이에 마음이 쓰이기 쉬워요.",
          "easyNext": "가까운 사이를 보면, 배우자 자리가 흔들려서 마음이 쓰이기 쉬워요.",
          "detail": "올해는 배우자 자리(일지)를 흔드는 기운이 들어와요. 가까운 관계에 마음을 더 쓰면 좋은 해로 읽어요.",
          "caution": true,
          "remedy": "큰 약속은 서두르지 말고, 서로 바라는 것부터 맞춰 보면 좋아요.",
          "remedyDetail": "가까운 사람과 생각을 자주 나누고, 큰 약속은 충분히 이야기한 뒤에 정하면 좋아요.",
          "tags": [
            "year",
            "relationship"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论妻子」 又有妻透成格，或妻宫有用而坐下刑冲"
          },
          {
            "id": "DV-D34",
            "locator": "「论行运」 冲年月则急，冲日时则缓也"
          }
        ],
        "references": []
      },
      {
        "id": "year-relationship-combination",
        "title": "올해 세운 천간이 일간과 합한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "fact": "luck.combination.dayMaster",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이 일간과 합한다. 『命理約言』 「流年赋」은 일간과 합하는 글자는 일간의 바른 짝으로 관 아니면 재라고 하고(合必日助之正配，非官即财), 『滴天髓』 「歲運論」은 합은 어느 쪽이 더 절실한지를 본다고 한다(和好視其孰切). 합으로 생기는 오행이 용신 쪽인지 함께 본다.",
          "easy": "나와 짝을 이루는 기운을 만나서, 먼저 다가오는 사람이 생기기 쉬운 해이기도 해요.",
          "easyNext": "또 나와 짝을 이루는 기운을 만나서, 먼저 다가오는 사람이 생기기 쉬운 해이기도 해요.",
          "detail": "올해는 나와 짝을 이루는 기운이 들어와요. 사람과의 인연이 가까워지기 쉬운 해로 읽기도 해요.",
          "tags": [
            "year",
            "relationship"
          ]
        },
        "sources": [
          {
            "id": "DV-D31",
            "locator": "卷二 「流年赋」: 合必日助之正配，非官即财，正喜相逢"
          },
          {
            "id": "DV-D35",
            "locator": "「歲運論」 和好視其孰切"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "일간과 합하는 세운을 인연이 가까워지는 해로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "year-relationship-peer-favorable",
        "title": "올해 비겁이 용신 쪽으로 들어온다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "any": [
                {
                  "all": [
                    {
                      "fact": "luck.stem.tenGodGroup",
                      "op": "eq",
                      "value": "bigeop"
                    },
                    {
                      "fact": "luck.stem.role",
                      "op": "in",
                      "value": [
                        "yongsin",
                        "huisin"
                      ]
                    }
                  ]
                },
                {
                  "all": [
                    {
                      "fact": "luck.branch.tenGodGroup",
                      "op": "eq",
                      "value": "bigeop"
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
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지가 비겁이고, 그 오행이 억부에서 용신·희신이다. 『子平真詮』 「论行运」은 재가 관을 낳는데 일간이 가벼울 때 운이 일간을 돕는 것을 좋은 운의 예로 들고(财生官而身轻，而运助身), 『命理約言』 「看偏正財法」은 재가 왕할 때 비겁을 쓰는 것은 일간을 돕기 위해서라고 한다(盖爱其助主). 억부 용신은 학파 설정에 따라 달라질 수 있다.",
          "easy": "곁의 사람이 힘이 되어 주는 해라, 함께할 일을 먼저 꺼내 볼 만해요.",
          "easyNext": "둘레 사람의 손길도 힘이 되어 줘서, 함께할 일을 먼저 꺼내 볼 만해요.",
          "detail": "올해는 나와 같은 기운(비겁)이 사주에 필요한 쪽으로 들어와요. 곁의 사람에게서 힘을 얻기 쉬운 해로 읽어요.",
          "tags": [
            "year",
            "relationship"
          ]
        },
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论行运」 财生官而身轻，而运助身"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看偏正財法」: 财神太旺，而用比劫，盖爱其助主，非取其分财"
          }
        ],
        "references": [
          {
            "id": "SJ-B27",
            "note": "비겁 운을 동료·벗의 도움으로 풀어 읽는 방식 (원문 미확인)"
          }
        ]
      },
      {
        "id": "year-health-crowded",
        "title": "올해 몰린 오행이 더 들어온다 (건강 관리)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "fact": "luck.element.crowded",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지 오행이 원국에 이미 4글자 이상 몰린 오행이다. 『滴天髓』 「疾病論」은 오행이 조화로우면 탈이 적고 혈기가 어지러우면 탈이 잦다고 한다(五行和者，一世無災 · 血氣亂者，平生多疾). 『命理約言』 「看流年法」은 세운이 대운만큼 무겁지는 않아도 원국과 대운을 누르거나 도울 수 있다고 한다(虽不若大运之重，然于原柱及大运，亦能抑扶). 같은 장의 장부·병증 대목은 옮기지 않는다.",
          "easy": "이미 많던 기운이 더 들어와서, 생활도 한쪽으로 쏠릴 수 있어요.",
          "easyNext": "생활에서는 이미 많던 기운이 더 들어와서, 한쪽으로 쏠릴 수 있어요.",
          "detail": "올해는 사주에 이미 많은 기운이 더 들어와요. 기운이 한쪽으로 더 치우치기 쉬운 해로 읽어요.",
          "caution": true,
          "remedy": "쉬는 시간을 일부러 챙기면 좋아요. 몸이 불편하면 의료 전문가와 상담하세요.",
          "remedyDetail": "올해는 쉬는 시간을 일부러 챙겨 두면 좋아요. 몸이 불편하면 의료 전문가와 상담하세요.",
          "tags": [
            "year",
            "health"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「疾病論」 五行和者，一世無災 · 血氣亂者，平生多疾"
          },
          {
            "id": "DV-D31",
            "locator": "卷一 「看流年大运法」 看流年法: 虽不若大运之重，然于原柱及大运，亦能抑扶"
          }
        ],
        "references": [],
        "note": "보완 문장은 의료 판단 금지(PRD 7.3)에 따라 생활 습관과 전문가 상담 안내로만 쓴다"
      },
      {
        "id": "year-health-fills",
        "title": "올해 원국에 없는 오행이 들어온다 (건강 관리)",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "luck.year",
              "op": "eq",
              "value": true
            },
            {
              "fact": "luck.element.fillsNeeded",
              "op": "eq",
              "value": true
            }
          ]
        },
        "then": {
          "statement": "그해 세운의 천간이나 지지 오행이 원국에 없는 오행이고, 그 오행이 억부에서 용신·희신이다. 『滴天髓』 「疾病論」은 오행이 조화로우면 탈이 적다고 하고(五行和者，一世無災), 『滴天髓阐微』 원주는 그 조화가 다 갖춤이 아니라 없어야 할 것은 없는 것이라고 한다(不特全而不缺 · 缺者宜缺). 그래서 비어 있던 오행이 필요한 기운일 때만 조화 쪽으로 읽는다(T8.5, RV-018과 같은 전제). 억부 역할은 학파 설정에 따라 달라질 수 있다.",
          "easy": "마침 내 사주에 없던 기운이 들어와서, 모자란 곳을 채우는 데 도움이 돼요. 이럴 때 생활 리듬도 고르게 이어 가면 좋아요.",
          "easyNext": "마침 내 사주에 없던 기운도 더해져서, 모자란 곳을 채우는 데 도움이 돼요. 이럴 때 생활 리듬도 고르게 이어 가면 좋아요.",
          "detail": "올해는 사주에 비어 있던 기운 가운데 필요한 기운이 들어와요. 치우친 기운을 고르는 데 도움이 되는 쪽으로 읽어요. 생활 리듬을 고르게 이어 가면 좋아요.",
          "tags": [
            "year",
            "health"
          ]
        },
        "sources": [
          {
            "id": "DV-D35",
            "locator": "「疾病論」 五行和者，一世無災"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「二十五、疾病」 原注 不特全而不缺 · 缺者宜缺"
          }
        ],
        "references": [],
        "note": "없는 오행이 들어오는 것을 조화로 읽는 것은 원문을 넓혀 읽은 것이라 신뢰도를 낮게 둔다. T8.5부터 필요한 기운일 때만 쓴다"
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
          "easy": "힘을 맞추는 기준과 온도를 맞추는 기준이 서로 반대쪽을 가리켜요. 계절이 아주 치우치면 온도를 먼저 맞추기도 해서, 두 결과를 함께 보여 드려요.",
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
          "easy": "한 기운이 유난히 크게 모인 특별한 사주라 도움이 되는 기운을 하나로 정하지 않았어요. 태어난 계절에 맞는 기운만 참고로 보여 드려요.",
          "detail": "일반적인 방법으로 보기 어려운 특별한 구조라 힘을 맞추는 용신은 확정하지 않았어요. 계절 기준만 참고로 보여 드려요.",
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
          "easy": "힘이 한쪽으로 크게 기울지 않아 도움이 되는 기운을 하나로 정하지 않았어요. 태어난 계절에 맞는 기운만 참고로 보여 드려요.",
          "detail": "힘이 한쪽으로 크게 기울지 않아 힘을 맞추는 용신은 정하지 않았어요. 계절 기준만 참고로 보여 드려요.",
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
