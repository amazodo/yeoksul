// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { RuleCardDocument } from '../schema';

export const ICHING_CARDS: RuleCardDocument[] = [
  {
    "kind": "ruleCards",
    "id": "iching",
    "title": "주역 점 규칙",
    "cards": [
      {
        "id": "iching-read-none",
        "title": "변하는 자리가 없다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changes",
          "op": "eq",
          "value": 0
        },
        "then": {
          "statement": "여섯 효가 모두 변하지 않으면 본괘의 괘사로 읽는다(占本卦彖辭).",
          "easy": "변하는 자리가 없어요. 이 괘 하나로 읽어요.",
          "tags": [
            "iching",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D65",
            "locator": "「考變占」 凡卦六爻皆不變"
          }
        ],
        "references": []
      },
      {
        "id": "iching-read-few",
        "title": "변하는 자리가 한두 곳이다",
        "school": "common",
        "confidence": "low",
        "when": {
          "any": [
            {
              "fact": "iching.changes",
              "op": "eq",
              "value": 1
            },
            {
              "fact": "iching.changes",
              "op": "eq",
              "value": 2
            }
          ]
        },
        "then": {
          "statement": "한 효가 변하면 본괘의 변효로, 두 효가 변하면 본괘의 두 변효로 읽되 위 효를 주로 본다. 여기에는 효사 풀이가 없어 본괘의 괘사로 읽고 변하는 자리의 뜻만 더한다.",
          "easy": "변하는 자리가 한두 곳이에요. 처음 나온 괘를 중심으로 읽고, 바뀐 괘는 나아가는 쪽으로 봐요.",
          "tags": [
            "iching",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D65",
            "locator": "「考變占」 一爻變則以本卦變爻辭占 · 二爻變則以本卦二變爻辭占"
          }
        ],
        "references": []
      },
      {
        "id": "iching-read-half",
        "title": "세 자리가 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changes",
          "op": "eq",
          "value": 3
        },
        "then": {
          "statement": "세 효가 변하면 본괘와 지괘의 괘사를 함께 읽고, 본괘를 바탕(貞), 지괘를 나아가는 쪽(悔)으로 본다.",
          "easy": "여섯 자리 가운데 절반이 변해요. 두 괘를 함께 읽어요. 처음 괘는 지금의 바탕이고, 바뀐 괘는 나아가는 쪽이에요.",
          "tags": [
            "iching",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D65",
            "locator": "「考變占」 三爻變則占本卦及之卦之彖辭"
          }
        ],
        "references": []
      },
      {
        "id": "iching-read-many",
        "title": "변하는 자리가 네다섯 곳이다",
        "school": "common",
        "confidence": "low",
        "when": {
          "any": [
            {
              "fact": "iching.changes",
              "op": "eq",
              "value": 4
            },
            {
              "fact": "iching.changes",
              "op": "eq",
              "value": 5
            }
          ]
        },
        "then": {
          "statement": "네 효가 변하면 지괘의 변하지 않은 두 효로, 다섯 효가 변하면 지괘의 변하지 않은 한 효로 읽는다. 여기에는 효사 풀이가 없어 지괘의 괘사로 읽는다.",
          "easy": "변하는 자리가 많아요. 바뀐 괘를 중심으로 읽고, 처음 괘는 지나온 바탕으로 봐요.",
          "tags": [
            "iching",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D65",
            "locator": "「考變占」 四爻變則以之卦二不變爻占 · 五爻變則以之卦不變爻占"
          }
        ],
        "references": []
      },
      {
        "id": "iching-read-all",
        "title": "여섯 자리가 모두 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "iching.changes",
              "op": "eq",
              "value": 6
            },
            {
              "fact": "iching.hexagram",
              "op": "gte",
              "value": 3
            }
          ]
        },
        "then": {
          "statement": "여섯 효가 모두 변하면 지괘의 괘사로 읽는다(占之卦彖辭).",
          "easy": "여섯 자리가 모두 변해요. 바뀐 괘로 읽어요.",
          "tags": [
            "iching",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D65",
            "locator": "「考變占」 六爻變 · 餘卦占之卦彖辭"
          }
        ],
        "references": []
      },
      {
        "id": "iching-read-all-heaven-earth",
        "title": "건괘·곤괘의 여섯 자리가 모두 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "all": [
            {
              "fact": "iching.changes",
              "op": "eq",
              "value": 6
            },
            {
              "fact": "iching.hexagram",
              "op": "lte",
              "value": 2
            }
          ]
        },
        "then": {
          "statement": "건괘와 곤괘의 여섯 효가 모두 변하면 용구(用九)·용육(用六)으로 읽는다(乾坤占二用). 여기에는 그 풀이가 없어 지괘의 괘사로 읽는다.",
          "easy": "건괘와 곤괘에서 여섯 자리가 모두 변하면 따로 둔 글로 읽으라고 해요. 그 글의 풀이는 아직 없어서, 바뀐 괘로 읽어요.",
          "tags": [
            "iching",
            "method"
          ]
        },
        "sources": [
          {
            "id": "DV-D65",
            "locator": "「考變占」 六爻變則乾坤占二用"
          }
        ],
        "references": []
      },
      {
        "id": "iching-line-first",
        "title": "첫 자리가 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changing.first",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "변하는 효는 첫 자리다. 「繫辭下」는 이 자리를 「其初難知」라고 한다. 효마다의 글(효사)이 아니라 자리의 뜻만 말한 것이다.",
          "easy": "맨 아래 첫 자리가 움직여요. 이제 막 시작된 변화라 아직 또렷하지 않다고 읽어요.",
          "tags": [
            "iching",
            "line"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "「繫辭下」 其初難知"
          }
        ],
        "references": []
      },
      {
        "id": "iching-line-second",
        "title": "둘째 자리가 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changing.second",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "변하는 효는 둘째 자리다. 「繫辭下」는 이 자리를 「二多譽」라고 한다. 효마다의 글(효사)이 아니라 자리의 뜻만 말한 것이다.",
          "easy": "둘째 자리가 움직여요. 안에서 좋은 말을 듣기 쉬운 자리로 읽어요.",
          "tags": [
            "iching",
            "line"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "「繫辭下」 二多譽"
          }
        ],
        "references": []
      },
      {
        "id": "iching-line-third",
        "title": "셋째 자리가 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changing.third",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "변하는 효는 셋째 자리다. 「繫辭下」는 이 자리를 「三多凶」라고 한다. 효마다의 글(효사)이 아니라 자리의 뜻만 말한 것이다.",
          "easy": "셋째 자리가 움직여요. 안에서 밖으로 넘어가는 고비라, 조심할 것이 많은 자리로 읽어요.",
          "tags": [
            "iching",
            "line"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "「繫辭下」 三多凶"
          }
        ],
        "references": []
      },
      {
        "id": "iching-line-fourth",
        "title": "넷째 자리가 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changing.fourth",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "변하는 효는 넷째 자리다. 「繫辭下」는 이 자리를 「四多懼」라고 한다. 효마다의 글(효사)이 아니라 자리의 뜻만 말한 것이다.",
          "easy": "넷째 자리가 움직여요. 윗자리에 가까워 마음 졸일 일이 많은 자리로 읽어요.",
          "tags": [
            "iching",
            "line"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "「繫辭下」 四多懼"
          }
        ],
        "references": []
      },
      {
        "id": "iching-line-fifth",
        "title": "다섯째 자리가 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changing.fifth",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "변하는 효는 다섯째 자리다. 「繫辭下」는 이 자리를 「五多功」라고 한다. 효마다의 글(효사)이 아니라 자리의 뜻만 말한 것이다.",
          "easy": "다섯째 자리가 움직여요. 애쓴 것이 드러나기 쉬운 자리로 읽어요.",
          "tags": [
            "iching",
            "line"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "「繫辭下」 五多功"
          }
        ],
        "references": []
      },
      {
        "id": "iching-line-top",
        "title": "맨 위 자리가 변한다",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.changing.top",
          "op": "eq",
          "value": true
        },
        "then": {
          "statement": "변하는 효는 맨 위 자리다. 「繫辭下」는 이 자리를 「其上易知」라고 한다. 효마다의 글(효사)이 아니라 자리의 뜻만 말한 것이다.",
          "easy": "맨 위 자리가 움직여요. 일이 다 드러나 끝이 보이는 자리로 읽어요.",
          "tags": [
            "iching",
            "line"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "「繫辭下」 其上易知"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-01",
        "title": "건(乾) — 하늘",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 1
        },
        "then": {
          "statement": "건괘(乾卦)의 괘사에 「元，亨，利，貞」, 대상전에 「君子以自強不息」이 있다. 위는 하늘(乾), 아래는 하늘(乾)이다.",
          "easy": "힘차게 뻗어 가는 하늘의 괘예요. 뜻을 세우고 바르게 밀고 나가기 좋은 때로 읽어요.",
          "remedy": "하늘이 쉬지 않고 움직이듯, 하루에 조금씩 꾸준히 이어 가 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第1卦 卦辭 元，亨，利，貞 · 大象傳 君子以自強不息"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-02",
        "title": "곤(坤) — 땅",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 2
        },
        "then": {
          "statement": "곤괘(坤卦)의 괘사에 「利牝馬之貞」, 대상전에 「君子以厚德載物」이 있다. 위는 땅(坤), 아래는 땅(坤)이다.",
          "easy": "모든 것을 받아 싣는 땅의 괘예요. 앞장서기보다 차분히 따르고 받쳐 줄 때 일이 풀리기 쉽다고 읽어요.",
          "remedy": "서두르지 말고, 곁의 사람과 맡은 일을 너그럽게 품어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第2卦 卦辭 利牝馬之貞 · 大象傳 君子以厚德載物"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-03",
        "title": "둔(屯) — 힘든 시작",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 3
        },
        "then": {
          "statement": "둔괘(屯卦)의 괘사에 「利建侯」, 대상전에 「君子以經綸」이 있다. 위는 물(坎), 아래는 우레(震)이다.",
          "easy": "새싹이 언 땅을 뚫고 나오는 괘예요. 시작이라 어수선하고 더딘 것이 자연스럽다고 읽어요.",
          "remedy": "크게 나서기 전에, 할 일의 차례를 정리하고 도와줄 사람을 찾아보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第3卦 卦辭 利建侯 · 大象傳 君子以經綸"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-04",
        "title": "몽(蒙) — 배움",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 4
        },
        "then": {
          "statement": "몽괘(蒙卦)의 괘사에 「匪我求童蒙，童蒙求我」, 대상전에 「君子以果行育德」이 있다. 위는 산(艮), 아래는 물(坎)이다.",
          "easy": "산 아래에서 샘물이 막 솟는 괘예요. 아직 잘 모르는 때라, 배우려는 마음이 길을 열어 준다고 읽어요.",
          "remedy": "모르는 것은 물어보세요. 같은 물음을 되풀이하기보다 들은 답을 한 번 해 보는 편이 좋아요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第4卦 卦辭 匪我求童蒙，童蒙求我 · 大象傳 君子以果行育德"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-05",
        "title": "수(需) — 기다림",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 5
        },
        "then": {
          "statement": "수괘(需卦)의 괘사에 「有孚，光亨，貞吉」, 대상전에 「君子以飲食宴樂」이 있다. 위는 물(坎), 아래는 하늘(乾)이다.",
          "easy": "구름이 하늘에 올랐지만 비는 아직 오지 않은 괘예요. 믿음을 가지고 기다리는 때로 읽어요.",
          "remedy": "조급해하지 말고, 잘 먹고 쉬면서 때를 준비해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第5卦 卦辭 有孚，光亨，貞吉 · 大象傳 君子以飲食宴樂"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-06",
        "title": "송(訟) — 다툼",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 6
        },
        "then": {
          "statement": "송괘(訟卦)의 괘사에 「惕中吉。終凶」, 대상전에 「君子以作事謀始」이 있다. 위는 하늘(乾), 아래는 물(坎)이다.",
          "easy": "뜻이 어긋나 다투기 쉬운 괘예요. 끝까지 이기려 하기보다 중간에서 멈추는 편이 낫다고 읽어요.",
          "remedy": "시작할 때 약속과 역할을 글로 또렷이 해 두고, 믿을 만한 사람에게 중재를 부탁해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第6卦 卦辭 惕中吉。終凶 · 大象傳 君子以作事謀始"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-07",
        "title": "사(師) — 무리를 이끎",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 7
        },
        "then": {
          "statement": "사괘(師卦)의 괘사에 「貞，丈人，吉無咎」, 대상전에 「君子以容民畜眾」이 있다. 위는 땅(坤), 아래는 물(坎)이다.",
          "easy": "여럿을 이끌고 나서는 괘예요. 바른 명분과 경험 있는 사람이 있을 때 잘 풀린다고 읽어요.",
          "remedy": "혼자 끌고 가지 말고, 사람을 모으고 규칙을 먼저 세워 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第7卦 卦辭 貞，丈人，吉無咎 · 大象傳 君子以容民畜眾"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-08",
        "title": "비(比) — 가까워짐",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 8
        },
        "then": {
          "statement": "비괘(比卦)의 괘사에 「不寧方來，後夫凶」, 대상전에 「先王以建萬國，親諸侯」이 있다. 위는 물(坎), 아래는 땅(坤)이다.",
          "easy": "물이 땅에 스미듯 서로 가까워지는 괘예요. 손잡을 마음이 있다면 미루지 않는 편이 좋다고 읽어요.",
          "remedy": "먼저 다가가 보세요. 이 사람과 오래 갈 수 있는지도 스스로 한 번 물어보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第8卦 卦辭 不寧方來，後夫凶 · 大象傳 先王以建萬國，親諸侯"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-09",
        "title": "소축(小畜) — 작은 쌓임",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 9
        },
        "then": {
          "statement": "소축괘(小畜卦)의 괘사에 「密雲不雨，自我西郊」, 대상전에 「君子以懿文德」이 있다. 위는 바람(巽), 아래는 하늘(乾)이다.",
          "easy": "구름은 짙은데 비가 오지 않는 괘예요. 조금 모였지만 아직 크게 움직일 만큼은 아니라고 읽어요.",
          "remedy": "큰일은 잠시 두고, 글과 말과 솜씨처럼 작은 것을 다듬어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第9卦 卦辭 密雲不雨，自我西郊 · 大象傳 君子以懿文德"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-10",
        "title": "리(履) — 조심스러운 걸음",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 10
        },
        "then": {
          "statement": "리괘(履卦)의 괘사에 「履虎尾，不咥人，亨」, 대상전에 「君子以辯上下，定民志」이 있다. 위는 하늘(乾), 아래는 못(兌)이다.",
          "easy": "호랑이 꼬리를 밟는 듯 조심스러운 괘예요. 예의를 지키면 어려운 자리도 잘 지나기 쉽다고 읽어요.",
          "remedy": "순서와 예의를 먼저 챙기고, 말과 행동을 한 박자 늦춰 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第10卦 卦辭 履虎尾，不咥人，亨 · 大象傳 君子以辯上下，定民志"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-11",
        "title": "태(泰) — 통함",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 11
        },
        "then": {
          "statement": "태괘(泰卦)의 괘사에 「小往大來，吉亨」, 대상전에 「輔相天地之宜」이 있다. 위는 땅(坤), 아래는 하늘(乾)이다.",
          "easy": "하늘과 땅이 서로 통하는 괘예요. 막힌 것이 풀리고 마음이 오가기 좋은 때로 읽어요.",
          "remedy": "잘 풀릴 때 주변과 나누고, 다음 어려움에 쓸 여유도 조금 남겨 두세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第11卦 卦辭 小往大來，吉亨 · 大象傳 輔相天地之宜"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-12",
        "title": "비(否) — 막힘",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 12
        },
        "then": {
          "statement": "비괘(否卦)의 괘사에 「大往小來」, 대상전에 「君子以儉德辟難」이 있다. 위는 하늘(乾), 아래는 땅(坤)이다.",
          "easy": "하늘과 땅이 서로 등을 돌린 괘예요. 말이 잘 통하지 않고 애쓴 만큼 돌아오지 않기 쉬운 때로 읽어요.",
          "remedy": "크게 벌이지 말고, 씀씀이와 말을 줄이며 때를 기다려 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第12卦 卦辭 大往小來 · 大象傳 君子以儉德辟難"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-13",
        "title": "동인(同人) — 뜻이 같은 사람",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 13
        },
        "then": {
          "statement": "동인괘(同人卦)의 괘사에 「同人于野，亨」, 대상전에 「君子以類族辨物」이 있다. 위는 하늘(乾), 아래는 불(離)이다.",
          "easy": "뜻이 같은 사람이 넓은 들에 모이는 괘예요. 숨김없이 함께할 때 큰일도 건너기 쉽다고 읽어요.",
          "remedy": "가까운 사람끼리만 모이지 말고, 뜻이 맞는 사람을 넓게 찾아보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第13卦 卦辭 同人于野，亨 · 大象傳 君子以類族辨物"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-14",
        "title": "대유(大有) — 넉넉함",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 14
        },
        "then": {
          "statement": "대유괘(大有卦)의 괘사에 「元亨」, 대상전에 「君子以遏惡揚善」이 있다. 위는 불(離), 아래는 하늘(乾)이다.",
          "easy": "해가 하늘 높이 떠 모두를 비추는 괘예요. 가진 것이 넉넉하고 하는 일이 잘 드러나는 때로 읽어요.",
          "remedy": "좋은 점은 드러내고 잘못은 바로잡으며, 가진 것을 나눠 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第14卦 卦辭 元亨 · 大象傳 君子以遏惡揚善"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-15",
        "title": "겸(謙) — 낮춤",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 15
        },
        "then": {
          "statement": "겸괘(謙卦)의 괘사에 「亨，君子有終」, 대상전에 「君子以裒多益寡」이 있다. 위는 땅(坤), 아래는 산(艮)이다.",
          "easy": "높은 산이 땅 아래로 몸을 낮춘 괘예요. 겸손하게 하면 끝까지 잘 마무리하기 쉽다고 읽어요.",
          "remedy": "많은 곳에서 덜어 모자란 곳에 보태듯, 내 몫과 공을 조금 나눠 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第15卦 卦辭 亨，君子有終 · 大象傳 君子以裒多益寡"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-16",
        "title": "예(豫) — 즐거움",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 16
        },
        "then": {
          "statement": "예괘(豫卦)의 괘사에 「利建侯行師」, 대상전에 「先王以作樂崇德」이 있다. 위는 우레(震), 아래는 땅(坤)이다.",
          "easy": "땅 위로 우레가 울려 퍼지는 즐거운 괘예요. 미리 준비해 둔 일을 시작하기 좋은 때로 읽어요.",
          "remedy": "함께 즐길 자리를 만들어 보세요. 들뜬 마음에 빠뜨린 준비가 없는지도 살펴보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第16卦 卦辭 利建侯行師 · 大象傳 先王以作樂崇德"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-17",
        "title": "수(隨) — 따름",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 17
        },
        "then": {
          "statement": "수괘(隨卦)의 괘사에 「元亨利貞，無咎」, 대상전에 「君子以嚮晦入宴息」이 있다. 위는 못(兌), 아래는 우레(震)이다.",
          "easy": "우레가 못 속에서 쉬는 괘예요. 고집을 내려놓고 때와 사람을 따를 때 편안하다고 읽어요.",
          "remedy": "해가 지면 쉬듯, 지금 흐름에 맞춰 일과 쉼을 나눠 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第17卦 卦辭 元亨利貞，無咎 · 大象傳 君子以嚮晦入宴息"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-18",
        "title": "고(蠱) — 묵은 것을 고침",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 18
        },
        "then": {
          "statement": "고괘(蠱卦)의 괘사에 「先甲三日，後甲三日」, 대상전에 「君子以振民育德」이 있다. 위는 산(艮), 아래는 바람(巽)이다.",
          "easy": "오래 두어 벌레 먹은 그릇을 고치는 괘예요. 묵은 문제를 바로잡기 좋은 때로 읽어요.",
          "remedy": "왜 그렇게 됐는지 먼저 살피고, 고친 뒤에 어떻게 지킬지도 함께 정해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第18卦 卦辭 先甲三日，後甲三日 · 大象傳 君子以振民育德"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-19",
        "title": "림(臨) — 다가감",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 19
        },
        "then": {
          "statement": "림괘(臨卦)의 괘사에 「至于八月有凶」, 대상전에 「君子以教思無窮」이 있다. 위는 땅(坤), 아래는 못(兌)이다.",
          "easy": "높은 땅에서 못을 굽어보는 괘예요. 기운이 자라나는 좋은 때이지만, 늘 이어지지는 않으니 미리 살피라고 읽어요.",
          "remedy": "잘될 때 도와준 사람과 뒷일을 함께 챙겨 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第19卦 卦辭 至于八月有凶 · 大象傳 君子以教思無窮"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-20",
        "title": "관(觀) — 살핌",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 20
        },
        "then": {
          "statement": "관괘(觀卦)의 괘사에 「盥而不薦，有孚顒若」, 대상전에 「觀民設教」이 있다. 위는 바람(巽), 아래는 땅(坤)이다.",
          "easy": "바람이 땅 위를 두루 지나며 살피는 괘예요. 나서기보다 조용히 지켜볼 때로 읽어요.",
          "remedy": "한 걸음 물러나 둘러보고, 남에게 보이는 내 모습도 돌아보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第20卦 卦辭 盥而不薦，有孚顒若 · 大象傳 觀民設教"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-21",
        "title": "서합(噬嗑) — 걸린 것을 끊음",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 21
        },
        "then": {
          "statement": "서합괘(噬嗑卦)의 괘사에 「亨。利用獄」, 대상전에 「先王以明罰敕法」이 있다. 위는 불(離), 아래는 우레(震)이다.",
          "easy": "입안에 걸린 것을 씹어 끊는 괘예요. 가로막는 것이 있으니 또렷하게 풀어야 통한다고 읽어요.",
          "remedy": "미뤄 둔 문제를 하나 골라, 기준을 또렷하게 세우고 정리해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第21卦 卦辭 亨。利用獄 · 大象傳 先王以明罰敕法"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-22",
        "title": "비(賁) — 꾸밈",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 22
        },
        "then": {
          "statement": "비괘(賁卦)의 괘사에 「亨」, 대상전에 「君子以明庶政」이 있다. 위는 산(艮), 아래는 불(離)이다.",
          "easy": "산 아래 불빛이 산을 곱게 비추는 괘예요. 꾸밈이 일을 돋보이게 하지만, 작은 일에 어울린다고 읽어요.",
          "remedy": "겉모습을 다듬되, 속에 든 것이 그만한지도 함께 살펴보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第22卦 卦辭 亨 · 大象傳 君子以明庶政"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-23",
        "title": "박(剝) — 깎여 나감",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 23
        },
        "then": {
          "statement": "박괘(剝卦)의 괘사에 「不利有攸往」, 대상전에 「上以厚下，安宅」이 있다. 위는 산(艮), 아래는 땅(坤)이다.",
          "easy": "산이 깎여 땅에 붙은 괘예요. 하나씩 떨어져 나가는 때라 움직이지 않는 편이 낫다고 읽어요.",
          "remedy": "새 일을 벌이지 말고, 밑바탕이 되는 사람과 생활을 든든히 해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第23卦 卦辭 不利有攸往 · 大象傳 上以厚下，安宅"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-24",
        "title": "복(復) — 돌아옴",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 24
        },
        "then": {
          "statement": "복괘(復卦)의 괘사에 「七日來復」, 대상전에 「先王以至日閉關」이 있다. 위는 땅(坤), 아래는 우레(震)이다.",
          "easy": "땅속에서 우레가 다시 움트는 괘예요. 떠났던 것이 돌아오고 새로 시작하기 좋은 때로 읽어요.",
          "remedy": "처음 마음으로 돌아가 작게 다시 시작해 보세요. 첫걸음은 조용할수록 좋아요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第24卦 卦辭 七日來復 · 大象傳 先王以至日閉關"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-25",
        "title": "무망(無妄) — 꾸밈없음",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 25
        },
        "then": {
          "statement": "무망괘(無妄卦)의 괘사에 「其匪正有眚」, 대상전에 「先王以茂對時，育萬物」이 있다. 위는 하늘(乾), 아래는 우레(震)이다.",
          "easy": "하늘 아래 우레가 치듯 꾸밈없는 괘예요. 욕심 없이 바르게 하면 통하고, 다른 속셈이 있으면 어긋나기 쉽다고 읽어요.",
          "remedy": "바라는 결과를 잠시 내려놓고, 지금 옳다고 여기는 일을 그대로 해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第25卦 卦辭 其匪正有眚 · 大象傳 先王以茂對時，育萬物"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-26",
        "title": "대축(大畜) — 큰 쌓임",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 26
        },
        "then": {
          "statement": "대축괘(大畜卦)의 괘사에 「利貞，不家食吉」, 대상전에 「君子以多識前言往行」이 있다. 위는 산(艮), 아래는 하늘(乾)이다.",
          "easy": "산속에 하늘을 품은 괘예요. 크게 쌓아 둔 것이 있어 밖에서 쓰기 좋은 때로 읽어요.",
          "remedy": "앞선 사람들의 말과 경험을 찾아 읽고, 내 것으로 쌓아 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第26卦 卦辭 利貞，不家食吉 · 大象傳 君子以多識前言往行"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-27",
        "title": "이(頤) — 기름",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 27
        },
        "then": {
          "statement": "이괘(頤卦)의 괘사에 「觀頤，自求口實」, 대상전에 「君子以慎言語，節飲食」이 있다. 위는 산(艮), 아래는 우레(震)이다.",
          "easy": "위아래 턱처럼 생긴, 먹이고 기르는 괘예요. 무엇을 먹고 누구를 돌보는지 살피라고 읽어요.",
          "remedy": "말은 조심하고 먹는 것은 알맞게, 오늘 한 끼부터 챙겨 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第27卦 卦辭 觀頤，自求口實 · 大象傳 君子以慎言語，節飲食"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-28",
        "title": "대과(大過) — 지나치게 무거움",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 28
        },
        "then": {
          "statement": "대과괘(大過卦)의 괘사에 「棟橈，利有攸往」, 대상전에 「君子以獨立不懼」이 있다. 위는 못(兌), 아래는 바람(巽)이다.",
          "easy": "기둥이 휠 만큼 무거운 것을 진 괘예요. 짐이 지나치니 그대로 버티기보다 움직여 풀라고 읽어요.",
          "remedy": "짐을 나누거나 덜 방법을 찾아보세요. 옳다고 보는 일이면 혼자 다른 길을 가도 괜찮아요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第28卦 卦辭 棟橈，利有攸往 · 大象傳 君子以獨立不懼"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-29",
        "title": "감(坎) — 거듭된 물",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 29
        },
        "then": {
          "statement": "감괘(坎卦)의 괘사에 「有孚，維心亨」, 대상전에 「君子以常德行」이 있다. 위는 물(坎), 아래는 물(坎)이다.",
          "easy": "물이 거듭 밀려드는 괘예요. 어려움이 겹쳐도 마음에 믿음이 있으면 통한다고 읽어요.",
          "remedy": "한꺼번에 벗어나려 하지 말고, 하던 일과 익숙한 습관을 그대로 지켜 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第29卦 卦辭 有孚，維心亨 · 大象傳 君子以常德行"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-30",
        "title": "리(離) — 불빛",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 30
        },
        "then": {
          "statement": "리괘(離卦)의 괘사에 「畜牝牛，吉」, 대상전에 「大人以繼明照于四方」이 있다. 위는 불(離), 아래는 불(離)이다.",
          "easy": "밝은 불이 이어서 타오르는 괘예요. 불빛은 기댈 곳이 있어야 오래가니, 부드러움을 기르라고 읽어요.",
          "remedy": "눈에 띄는 일일수록 받쳐 주는 사람과 바탕을 챙겨 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第30卦 卦辭 畜牝牛，吉 · 大象傳 大人以繼明照于四方"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-31",
        "title": "함(咸) — 서로 느낌",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 31
        },
        "then": {
          "statement": "함괘(咸卦)의 괘사에 「亨，利貞」, 대상전에 「君子以虛受人」이 있다. 위는 못(兌), 아래는 산(艮)이다.",
          "easy": "산 위에 못이 있어 서로 느끼고 통하는 괘예요. 마음이 오가기 쉬운 때로 읽어요.",
          "remedy": "내 생각을 잠시 비우고 상대의 말을 끝까지 들어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第31卦 卦辭 亨，利貞 · 大象傳 君子以虛受人"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-32",
        "title": "항(恆) — 오래감",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 32
        },
        "then": {
          "statement": "항괘(恆卦)의 괘사에 「亨，無咎，利貞」, 대상전에 「君子以立不易方」이 있다. 위는 우레(震), 아래는 바람(巽)이다.",
          "easy": "우레와 바람이 늘 함께하는 괘예요. 쉽게 바꾸지 않고 오래 이어 갈 때 좋다고 읽어요.",
          "remedy": "이미 정한 방향을 지키면서, 날마다 할 수 있는 만큼만 이어 가 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第32卦 卦辭 亨，無咎，利貞 · 大象傳 君子以立不易方"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-33",
        "title": "둔(遯) — 물러남",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 33
        },
        "then": {
          "statement": "둔괘(遯卦)의 괘사에 「亨，小利貞」, 대상전에 「不惡而嚴」이 있다. 위는 하늘(乾), 아래는 산(艮)이다.",
          "easy": "산 위로 하늘이 멀어지는 괘예요. 물러나는 것이 지는 것이 아니라 때에 맞는 일이라고 읽어요.",
          "remedy": "맞지 않는 자리에서는 미워하지 말고, 선을 지키며 조용히 거리를 둬 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第33卦 卦辭 亨，小利貞 · 大象傳 不惡而嚴"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-34",
        "title": "대장(大壯) — 큰 힘",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 34
        },
        "then": {
          "statement": "대장괘(大壯卦)의 괘사에 「利貞」, 대상전에 「君子以非禮弗履」이 있다. 위는 우레(震), 아래는 하늘(乾)이다.",
          "easy": "하늘 위에서 우레가 치는 힘찬 괘예요. 힘이 센 때일수록 바르게 써야 이롭다고 읽어요.",
          "remedy": "밀어붙이기 전에, 이것이 예의에 맞는지 한 번 더 살펴보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第34卦 卦辭 利貞 · 大象傳 君子以非禮弗履"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-35",
        "title": "진(晉) — 나아감",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 35
        },
        "then": {
          "statement": "진괘(晉卦)의 괘사에 「晝日三接」, 대상전에 「君子以自昭明德」이 있다. 위는 불(離), 아래는 땅(坤)이다.",
          "easy": "해가 땅 위로 떠오르는 괘예요. 한 걸음씩 나아가며 인정받기 좋은 때로 읽어요.",
          "remedy": "잘하는 것을 숨기지 말고 스스로 드러내 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第35卦 卦辭 晝日三接 · 大象傳 君子以自昭明德"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-36",
        "title": "명이(明夷) — 가려진 밝음",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 36
        },
        "then": {
          "statement": "명이괘(明夷卦)의 괘사에 「利艱貞」, 대상전에 「用晦而明」이 있다. 위는 땅(坤), 아래는 불(離)이다.",
          "easy": "해가 땅속으로 들어간 괘예요. 밝음을 알아주지 않는 때라, 어려워도 속을 바르게 지키라고 읽어요.",
          "remedy": "아는 것을 다 드러내지 말고, 조용히 할 일을 이어 가 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第36卦 卦辭 利艱貞 · 大象傳 用晦而明"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-37",
        "title": "가인(家人) — 집안 사람",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 37
        },
        "then": {
          "statement": "가인괘(家人卦)의 괘사에 「利女貞」, 대상전에 「君子以言有物」이 있다. 위는 바람(巽), 아래는 불(離)이다.",
          "easy": "불에서 바람이 일듯 집안에서 시작되는 괘예요. 가까운 사람끼리 제 몫을 다할 때 편안하다고 읽어요.",
          "remedy": "집에서 하는 말에 알맹이를 담고, 한 말은 꾸준히 지켜 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第37卦 卦辭 利女貞 · 大象傳 君子以言有物"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-38",
        "title": "규(睽) — 어긋남",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 38
        },
        "then": {
          "statement": "규괘(睽卦)의 괘사에 「小事吉」, 대상전에 「君子以同而異」이 있다. 위는 불(離), 아래는 못(兌)이다.",
          "easy": "불은 위로, 못은 아래로 서로 어긋나는 괘예요. 큰일은 맞추기 어려워도 작은 일은 잘 풀린다고 읽어요.",
          "remedy": "다른 점을 없애려 하지 말고, 같은 점 하나를 찾아 거기서 시작해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第38卦 卦辭 小事吉 · 大象傳 君子以同而異"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-39",
        "title": "건(蹇) — 험한 길",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 39
        },
        "then": {
          "statement": "건괘(蹇卦)의 괘사에 「利西南，不利東北」, 대상전에 「君子以反身修德」이 있다. 위는 물(坎), 아래는 산(艮)이다.",
          "easy": "산 위에 물이 있어 걷기 힘든 괘예요. 험한 길을 고집하지 말고 쉬운 쪽으로 돌아가라고 읽어요.",
          "remedy": "막힌 까닭을 남에게서 찾기 전에 나를 먼저 돌아보고, 도와줄 사람을 찾아보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第39卦 卦辭 利西南，不利東北 · 大象傳 君子以反身修德"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-40",
        "title": "해(解) — 풀림",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 40
        },
        "then": {
          "statement": "해괘(解卦)의 괘사에 「其來復吉」, 대상전에 「君子以赦過宥罪」이 있다. 위는 우레(震), 아래는 물(坎)이다.",
          "easy": "우레와 비가 지나며 얼었던 것이 풀리는 괘예요. 어려움이 풀리니 남은 일은 빨리 마치라고 읽어요.",
          "remedy": "지난 잘못은 너그럽게 넘기고, 끝내지 못한 일 하나를 매듭지어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第40卦 卦辭 其來復吉 · 大象傳 君子以赦過宥罪"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-41",
        "title": "손(損) — 덜어 냄",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 41
        },
        "then": {
          "statement": "손괘(損卦)의 괘사에 「有孚，元吉」, 대상전에 「君子以懲忿窒欲」이 있다. 위는 산(艮), 아래는 못(兌)이다.",
          "easy": "산 아래 못이 제 것을 덜어 산을 북돋는 괘예요. 덜어 내는 것이 오히려 이로운 때로 읽어요.",
          "remedy": "화와 욕심을 조금 덜어 보세요. 정성이 있으면 소박해도 넉넉해요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第41卦 卦辭 有孚，元吉 · 大象傳 君子以懲忿窒欲"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-42",
        "title": "익(益) — 보탬",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 42
        },
        "then": {
          "statement": "익괘(益卦)의 괘사에 「利有攸往，利涉大川」, 대상전에 「見善則遷，有過則改」이 있다. 위는 바람(巽), 아래는 우레(震)이다.",
          "easy": "바람과 우레가 서로 힘을 보태는 괘예요. 나아가 움직이기 좋은 때로 읽어요.",
          "remedy": "좋은 것을 보면 바로 따라 하고, 잘못이 있으면 바로 고쳐 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第42卦 卦辭 利有攸往，利涉大川 · 大象傳 見善則遷，有過則改"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-43",
        "title": "쾌(夬) — 결단",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 43
        },
        "then": {
          "statement": "쾌괘(夬卦)의 괘사에 「揚于王庭，孚號」, 대상전에 「君子以施祿及下」이 있다. 위는 못(兌), 아래는 하늘(乾)이다.",
          "easy": "못의 물이 하늘까지 차오른 괘예요. 결단할 때이지만, 힘으로 누르지 말고 드러내 놓고 말하라고 읽어요.",
          "remedy": "결정을 미루지 말되, 까닭을 숨김없이 알리고 이익은 함께 나눠 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第43卦 卦辭 揚于王庭，孚號 · 大象傳 君子以施祿及下"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-44",
        "title": "구(姤) — 뜻밖의 만남",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 44
        },
        "then": {
          "statement": "구괘(姤卦)의 괘사에 「女壯，勿用取女」, 대상전에 「后以施命誥四方」이 있다. 위는 하늘(乾), 아래는 바람(巽)이다.",
          "easy": "하늘 아래 바람이 불어 뜻밖의 만남이 생기는 괘예요. 갑자기 다가온 것은 서둘러 붙잡지 말라고 읽어요.",
          "remedy": "처음의 끌림만으로 정하지 말고, 시간을 두고 지켜보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第44卦 卦辭 女壯，勿用取女 · 大象傳 后以施命誥四方"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-45",
        "title": "췌(萃) — 모임",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 45
        },
        "then": {
          "statement": "췌괘(萃卦)의 괘사에 「用大牲吉」, 대상전에 「戒不虞」이 있다. 위는 못(兌), 아래는 땅(坤)이다.",
          "easy": "못이 땅 위에 물을 모으는 괘예요. 사람과 마음이 모이니 함께 일을 벌이기 좋은 때로 읽어요.",
          "remedy": "사람이 모이면 뜻밖의 일도 생기니, 미리 준비할 것을 적어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第45卦 卦辭 用大牲吉 · 大象傳 戒不虞"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-46",
        "title": "승(升) — 올라감",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 46
        },
        "then": {
          "statement": "승괘(升卦)의 괘사에 「南征吉」, 대상전에 「積小以高大」이 있다. 위는 땅(坤), 아래는 바람(巽)이다.",
          "easy": "땅속에서 나무가 자라 올라오는 괘예요. 조금씩 올라가며 커지는 때로 읽어요.",
          "remedy": "한 번에 오르려 하지 말고, 작은 것을 쌓아 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第46卦 卦辭 南征吉 · 大象傳 積小以高大"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-47",
        "title": "곤(困) — 메마름",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 47
        },
        "then": {
          "statement": "곤괘(困卦)의 괘사에 「有言不信」, 대상전에 「君子以致命遂志」이 있다. 위는 못(兌), 아래는 물(坎)이다.",
          "easy": "못에 물이 말라 버린 괘예요. 지치고, 말을 해도 믿어 주지 않기 쉬운 때로 읽어요. 그래도 뜻을 지키면 통한다고 해요.",
          "remedy": "말로 풀려 하기보다 할 수 있는 작은 일을 해 보세요. 힘들면 쉬고 도움을 청해도 괜찮아요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第47卦 卦辭 有言不信 · 大象傳 君子以致命遂志"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-48",
        "title": "정(井) — 우물",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 48
        },
        "then": {
          "statement": "정괘(井卦)의 괘사에 「改邑不改井」, 대상전에 「君子以勞民勸相」이 있다. 위는 물(坎), 아래는 바람(巽)이다.",
          "easy": "마을은 옮겨도 우물은 그대로인 괘예요. 누구나 쓰는 바탕을 지키되, 거의 다 와서 놓치지 않게 살피라고 읽어요.",
          "remedy": "늘 하던 기본을 손보고, 마무리까지 조심해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第48卦 卦辭 改邑不改井 · 大象傳 君子以勞民勸相"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-49",
        "title": "혁(革) — 바꿈",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 49
        },
        "then": {
          "statement": "혁괘(革卦)의 괘사에 「己日乃孚」, 대상전에 「君子以治歷明時」이 있다. 위는 못(兌), 아래는 불(離)이다.",
          "easy": "못 속의 불처럼 서로 바꾸어 가는 괘예요. 때가 무르익은 뒤에 바꾸면 믿음을 얻는다고 읽어요.",
          "remedy": "바꿀 까닭과 때를 먼저 정리하고, 함께할 사람에게 미리 알려 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第49卦 卦辭 己日乃孚 · 大象傳 君子以治歷明時"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-50",
        "title": "정(鼎) — 솥",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 50
        },
        "then": {
          "statement": "정괘(鼎卦)의 괘사에 「元吉，亨」, 대상전에 「君子以正位凝命」이 있다. 위는 불(離), 아래는 바람(巽)이다.",
          "easy": "솥에 음식을 익혀 여럿을 먹이는 괘예요. 새로 갖춘 것이 자리를 잡아 가는 때로 읽어요.",
          "remedy": "솥이 세 발로 서듯, 일과 사람과 생활의 균형을 맞춰 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第50卦 卦辭 元吉，亨 · 大象傳 君子以正位凝命"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-51",
        "title": "진(震) — 거듭된 우레",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 51
        },
        "then": {
          "statement": "진괘(震卦)의 괘사에 「震驚百里，不喪匕鬯」, 대상전에 「君子以恐懼修身」이 있다. 위는 우레(震), 아래는 우레(震)이다.",
          "easy": "우레가 거듭 치는 괘예요. 깜짝 놀랄 일이 있어도, 조심하며 지나면 웃으며 이야기할 수 있다고 읽어요.",
          "remedy": "놀란 마음에 바로 움직이지 말고, 숨을 고른 뒤 나를 돌아보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第51卦 卦辭 震驚百里，不喪匕鬯 · 大象傳 君子以恐懼修身"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-52",
        "title": "간(艮) — 멈춤",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 52
        },
        "then": {
          "statement": "간괘(艮卦)의 괘사에 「艮其背，不獲其身」, 대상전에 「君子以思不出其位」이 있다. 위는 산(艮), 아래는 산(艮)이다.",
          "easy": "산이 거듭 놓여 멈추는 괘예요. 멈출 때 멈추면 탈이 없다고 읽어요.",
          "remedy": "지금 내 자리에서 할 일만 생각하고, 나머지는 잠시 내려놓아 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第52卦 卦辭 艮其背，不獲其身 · 大象傳 君子以思不出其位"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-53",
        "title": "점(漸) — 차근차근",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 53
        },
        "then": {
          "statement": "점괘(漸卦)의 괘사에 「女歸吉，利貞」, 대상전에 「君子以居賢德，善俗」이 있다. 위는 바람(巽), 아래는 산(艮)이다.",
          "easy": "산 위의 나무가 조금씩 자라는 괘예요. 차례를 밟아 천천히 나아갈 때 좋다고 읽어요.",
          "remedy": "건너뛰고 싶은 단계가 있다면, 그것부터 차근차근 해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第53卦 卦辭 女歸吉，利貞 · 大象傳 君子以居賢德，善俗"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-54",
        "title": "귀매(歸妹) — 앞서는 마음",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 54
        },
        "then": {
          "statement": "귀매괘(歸妹卦)의 괘사에 「征凶，無攸利」, 대상전에 「君子以永終知敝」이 있다. 위는 우레(震), 아래는 못(兌)이다.",
          "easy": "못 위에서 우레가 치듯 마음이 앞서는 괘예요. 순서를 건너뛰고 나아가면 얻는 것이 적다고 읽어요.",
          "remedy": "이 일이 끝까지 가면 어떤 모습일지 먼저 그려 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第54卦 卦辭 征凶，無攸利 · 大象傳 君子以永終知敝"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-55",
        "title": "풍(豐) — 가득 참",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 55
        },
        "then": {
          "statement": "풍괘(豐卦)의 괘사에 「勿憂，宜日中」, 대상전에 「君子以折獄致刑」이 있다. 위는 우레(震), 아래는 불(離)이다.",
          "easy": "우레와 번개가 함께 이르는 넉넉한 괘예요. 한낮의 해처럼 가득 찬 때이니, 걱정하기보다 밝게 쓰라고 읽어요.",
          "remedy": "한낮의 해도 기울기 마련이니, 지금 할 수 있는 일을 오늘 해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第55卦 卦辭 勿憂，宜日中 · 大象傳 君子以折獄致刑"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-56",
        "title": "려(旅) — 나그네",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 56
        },
        "then": {
          "statement": "려괘(旅卦)의 괘사에 「小亨，旅貞吉」, 대상전에 「君子以明慎用刑」이 있다. 위는 불(離), 아래는 산(艮)이다.",
          "easy": "산 위의 불이 옮겨 다니듯 나그네의 괘예요. 낯선 자리에서는 몸을 낮추고 작게 바랄 때 편안하다고 읽어요.",
          "remedy": "오래 머물 곳이 아니라면 짐과 약속을 가볍게 하고, 예의를 지켜 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第56卦 卦辭 小亨，旅貞吉 · 大象傳 君子以明慎用刑"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-57",
        "title": "손(巽) — 스며듦",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 57
        },
        "then": {
          "statement": "손괘(巽卦)의 괘사에 「利見大人」, 대상전에 「君子以申命行事」이 있다. 위는 바람(巽), 아래는 바람(巽)이다.",
          "easy": "바람이 거듭 불어 스며드는 괘예요. 부드럽게 되풀이할 때 조금씩 통한다고 읽어요.",
          "remedy": "한 번에 설득하려 하지 말고, 같은 뜻을 부드럽게 여러 번 전해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第57卦 卦辭 利見大人 · 大象傳 君子以申命行事"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-58",
        "title": "태(兌) — 기쁨",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 58
        },
        "then": {
          "statement": "태괘(兌卦)의 괘사에 「亨，利貞」, 대상전에 「君子以朋友講習」이 있다. 위는 못(兌), 아래는 못(兌)이다.",
          "easy": "못이 나란히 붙어 서로 적셔 주는 기쁨의 괘예요. 함께 나누는 즐거움이 일을 통하게 한다고 읽어요.",
          "remedy": "벗과 함께 배우고 이야기할 자리를 만들어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第58卦 卦辭 亨，利貞 · 大象傳 君子以朋友講習"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-59",
        "title": "환(渙) — 흩어짐",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 59
        },
        "then": {
          "statement": "환괘(渙卦)의 괘사에 「王假有廟，利涉大川」, 대상전에 「先王以享于帝立廟」이 있다. 위는 바람(巽), 아래는 물(坎)이다.",
          "easy": "바람이 물 위에 불어 흩는 괘예요. 굳은 마음과 맺힌 것이 풀리는 때로 읽어요.",
          "remedy": "흩어진 사람과 마음을 다시 모을 자리를 하나 마련해 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第59卦 卦辭 王假有廟，利涉大川 · 大象傳 先王以享于帝立廟"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-60",
        "title": "절(節) — 알맞은 마디",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 60
        },
        "then": {
          "statement": "절괘(節卦)의 괘사에 「苦節不可貞」, 대상전에 「君子以制數度，議德行」이 있다. 위는 물(坎), 아래는 못(兌)이다.",
          "easy": "못에 물이 알맞게 찬 괘예요. 알맞은 규칙은 좋지만, 지나치게 참는 것은 오래가지 못한다고 읽어요.",
          "remedy": "지킬 수 있는 만큼만 규칙을 정하고, 너무 빡빡하면 조금 풀어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第60卦 卦辭 苦節不可貞 · 大象傳 君子以制數度，議德行"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-61",
        "title": "중부(中孚) — 속의 믿음",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 61
        },
        "then": {
          "statement": "중부괘(中孚卦)의 괘사에 「豚魚，吉，利涉大川」, 대상전에 「君子以議獄緩死」이 있다. 위는 바람(巽), 아래는 못(兌)이다.",
          "easy": "못 위로 바람이 불어 속까지 통하는 괘예요. 진심이 있으면 말이 통하지 않을 것 같은 사이도 움직인다고 읽어요.",
          "remedy": "꾸미지 않은 말로 먼저 마음을 보여 주세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第61卦 卦辭 豚魚，吉，利涉大川 · 大象傳 君子以議獄緩死"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-62",
        "title": "소과(小過) — 조금 지나침",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 62
        },
        "then": {
          "statement": "소과괘(小過卦)의 괘사에 「可小事，不可大事」, 대상전에 「君子以行過乎恭」이 있다. 위는 우레(震), 아래는 산(艮)이다.",
          "easy": "산 위로 우레가 지나가는 괘예요. 작은 일은 조금 넘치게 챙겨도 좋지만, 큰일은 벌이지 않는 편이 낫다고 읽어요.",
          "remedy": "평소보다 조금 더 공손하고 검소하게 지내 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第62卦 卦辭 可小事，不可大事 · 大象傳 君子以行過乎恭"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-63",
        "title": "기제(既濟) — 이미 건넘",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 63
        },
        "then": {
          "statement": "기제괘(既濟卦)의 괘사에 「初吉終亂」, 대상전에 「君子以思患而預防之」이 있다. 위는 물(坎), 아래는 불(離)이다.",
          "easy": "물과 불이 제자리를 찾아 일이 이루어진 괘예요. 다 되었을 때 흐트러지기 쉬우니 살피라고 읽어요.",
          "remedy": "끝났다고 손을 놓기 전에, 생길 수 있는 문제를 미리 적어 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第63卦 卦辭 初吉終亂 · 大象傳 君子以思患而預防之"
          }
        ],
        "references": []
      },
      {
        "id": "iching-hexagram-64",
        "title": "미제(未濟) — 아직 건너지 못함",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "iching.hexagram",
          "op": "eq",
          "value": 64
        },
        "then": {
          "statement": "미제괘(未濟卦)의 괘사에 「小狐汔濟，濡其尾」, 대상전에 「君子以慎辨物居方」이 있다. 위는 불(離), 아래는 물(坎)이다.",
          "easy": "아직 강을 건너지 못한 괘예요. 거의 다 와서 꼬리를 적시기 쉬우니, 마지막까지 조심하라고 읽어요.",
          "remedy": "끝나지 않았다는 것은 아직 길이 있다는 뜻이기도 해요. 남은 일을 차례대로 다시 놓아 보세요.",
          "tags": [
            "iching",
            "hexagram"
          ]
        },
        "sources": [
          {
            "id": "DV-D39",
            "locator": "第64卦 卦辭 小狐汔濟，濡其尾 · 大象傳 君子以慎辨物居方"
          }
        ],
        "references": []
      }
    ]
  }
];
