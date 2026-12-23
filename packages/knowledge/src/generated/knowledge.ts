// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { KnowledgeCore } from '../schema';

export const KNOWLEDGE_CORE: KnowledgeCore = {
  "tables": [
    {
      "kind": "table",
      "id": "branch-clashes",
      "variant": "default",
      "title": "지지충",
      "description": "음양이 같은 두 지지가 정반대 방위에서 마주 보며 충한다. 순서상 일곱 번째 지지와 충한다(\"地支取七位爲衝\"). 子午·巳亥는 수화, 寅申·卯酉는 금목이 충하고, 辰戌·丑未는 같은 토끼리 충하는 붕충(朋沖)으로 상대적으로 약하다고 본다.",
      "rows": [
        {
          "pair": [
            "子",
            "午"
          ]
        },
        {
          "pair": [
            "丑",
            "未"
          ]
        },
        {
          "pair": [
            "寅",
            "申"
          ]
        },
        {
          "pair": [
            "卯",
            "酉"
          ]
        },
        {
          "pair": [
            "辰",
            "戌"
          ]
        },
        {
          "pair": [
            "巳",
            "亥"
          ]
        }
      ],
      "sources": [
        {
          "id": "SJ-P38",
          "locator": "p.138~140 (그림2, 『삼명통회』 論衝擊 인용 각주 19)"
        },
        {
          "id": "DV-D29",
          "locator": "卷二 「論衝擊」"
        },
        {
          "id": "CM-D06",
          "locator": "「論衝破」 支衝破"
        },
        {
          "id": "CM-D09",
          "locator": "「組合」 地支相沖"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "branch-destructions",
      "variant": "modern-common",
      "title": "지지 파 (6쌍)",
      "description": "현대에 통용되는 6쌍. 『삼명통회』 「破煞」이 寅申巳亥는 본래 파이나 합이 되어 취하지 않는다고 한 것으로 보아 6쌍을 전제한 개념이 있었다. 다만 6쌍을 그대로 나열한 고전 원문은 아직 찾지 못했다. 『오행대의』 「論衝破」의 파는 충하는 쌍을 나눈 다른 개념이다.",
      "rows": [
        {
          "pair": [
            "子",
            "酉"
          ]
        },
        {
          "pair": [
            "丑",
            "辰"
          ]
        },
        {
          "pair": [
            "寅",
            "亥"
          ]
        },
        {
          "pair": [
            "卯",
            "午"
          ]
        },
        {
          "pair": [
            "巳",
            "申"
          ]
        },
        {
          "pair": [
            "未",
            "戌"
          ]
        }
      ],
      "sources": [
        {
          "id": "CM-D09",
          "locator": "「組合」 地支相破"
        },
        {
          "id": "DV-D29",
          "locator": "卷三 「破煞」 (寅申巳亥는 본래 파)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "branch-destructions",
      "variant": "sammyeong-tonghoe",
      "title": "지지 파 (『삼명통회』 4쌍)",
      "description": "『삼명통회』 「破煞」은 卯午·丑辰·子酉·未戌만 파로 들고, 寅申巳亥는 합이 되므로 취하지 않는다고 했다(\"惟寅申巳亥原破却三合故不取\"). 그래서 육합이기도 한 寅亥·巳申이 빠진다.",
      "rows": [
        {
          "pair": [
            "子",
            "酉"
          ]
        },
        {
          "pair": [
            "丑",
            "辰"
          ]
        },
        {
          "pair": [
            "卯",
            "午"
          ]
        },
        {
          "pair": [
            "未",
            "戌"
          ]
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「總論諸神煞」 破煞"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "branch-directional-combinations",
      "variant": "default",
      "title": "방합",
      "description": "같은 계절·방위의 세 지지가 모여 그 방위의 오행 국을 이룬다(방국, 三會). 행마다 계절 순서(맹·중·계)로 적는다.",
      "rows": [
        {
          "branches": [
            "寅",
            "卯",
            "辰"
          ],
          "element": "wood",
          "direction": "east"
        },
        {
          "branches": [
            "巳",
            "午",
            "未"
          ],
          "element": "fire",
          "direction": "south"
        },
        {
          "branches": [
            "申",
            "酉",
            "戌"
          ],
          "element": "metal",
          "direction": "west"
        },
        {
          "branches": [
            "亥",
            "子",
            "丑"
          ],
          "element": "water",
          "direction": "north"
        }
      ],
      "sources": [
        {
          "id": "SJ-P38",
          "locator": "p.150 표5"
        },
        {
          "id": "CM-D09",
          "locator": "「組合」 地支三會"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "branch-harms",
      "variant": "default",
      "title": "지지 육해",
      "description": "육해는 육합에서 생긴다(\"六害生於六合\"). 육합하는 상대를 충하는 지지와 해가 된다 — 예컨대 丑은 子와 합하는데 子가 午를 충하므로 丑과 午가 해가 된다(『오행대의』 「論害」: 丑與子合 子衝破午).",
      "rows": [
        {
          "pair": [
            "子",
            "未"
          ]
        },
        {
          "pair": [
            "丑",
            "午"
          ]
        },
        {
          "pair": [
            "寅",
            "巳"
          ]
        },
        {
          "pair": [
            "卯",
            "辰"
          ]
        },
        {
          "pair": [
            "申",
            "亥"
          ]
        },
        {
          "pair": [
            "酉",
            "戌"
          ]
        }
      ],
      "sources": [
        {
          "id": "CM-D06",
          "locator": "「論害」"
        },
        {
          "id": "DV-D29",
          "locator": "卷二 「論六害」"
        },
        {
          "id": "CM-D09",
          "locator": "「組合」 地支相害"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "branch-punishments",
      "variant": "default",
      "title": "지지 형",
      "description": "삼합이 방합을 만나 기세가 지나치게 강해지면 같은 자리끼리 형이 된다: 수국(申子辰) + 목방(寅卯辰), 화국(寅午戌) + 화방(巳午未), 금국(巳酉丑) + 금방(申酉戌), 목국(亥卯未) + 수방(亥子丑). from이 to를 형하며, 辰·午·酉·亥는 스스로 형한다(자형). 묶음 이름은 문헌마다 다르다 — 『삼명통회』: 寅巳申 무은지형·丑戌未 시세지형·子卯 무례지형 / 『연해자평』: 寅巳申 시세지형·丑戌未 무은지형 / 그 밖에 寅巳申 지세지형·丑戌未 무례지형·子卯 무은지형으로 보는 설도 있다.",
      "rows": [
        {
          "from": "寅",
          "to": "巳",
          "group": "insasin"
        },
        {
          "from": "巳",
          "to": "申",
          "group": "insasin"
        },
        {
          "from": "申",
          "to": "寅",
          "group": "insasin"
        },
        {
          "from": "丑",
          "to": "戌",
          "group": "chuksulmi"
        },
        {
          "from": "戌",
          "to": "未",
          "group": "chuksulmi"
        },
        {
          "from": "未",
          "to": "丑",
          "group": "chuksulmi"
        },
        {
          "from": "子",
          "to": "卯",
          "group": "jamyo"
        },
        {
          "from": "卯",
          "to": "子",
          "group": "jamyo"
        },
        {
          "from": "辰",
          "to": "辰",
          "group": "jahyeong"
        },
        {
          "from": "午",
          "to": "午",
          "group": "jahyeong"
        },
        {
          "from": "酉",
          "to": "酉",
          "group": "jahyeong"
        },
        {
          "from": "亥",
          "to": "亥",
          "group": "jahyeong"
        }
      ],
      "sources": [
        {
          "id": "SJ-P38",
          "locator": "p.149~155 (표5 형의 생성관계, 표7 지지형의 종류)"
        },
        {
          "id": "CM-D06",
          "locator": "「論刑」"
        },
        {
          "id": "DV-D29",
          "locator": "卷二 「論三刑」"
        },
        {
          "id": "CM-D09",
          "locator": "「組合」 地支相刑"
        }
      ],
      "references": [
        {
          "id": "SJ-B01"
        }
      ]
    },
    {
      "kind": "table",
      "id": "branch-six-combinations",
      "variant": "default",
      "title": "지지 육합",
      "description": "양지와 음지가 짝을 이루어 합한다. 해와 달이 만나는 자리(日月會次)와 그달의 월건이 짝이 된다는 설명이 『오행대의』·『삼명통회』에 있다. 두 고전 원문은 쌍만 들고 합화 오행은 적지 않았으므로 오행은 현대 통용표(CM-D09)를 따른다. 합화의 성립 조건은 원국 분석에서 다룬다.",
      "rows": [
        {
          "pair": [
            "子",
            "丑"
          ],
          "element": "earth"
        },
        {
          "pair": [
            "寅",
            "亥"
          ],
          "element": "wood"
        },
        {
          "pair": [
            "卯",
            "戌"
          ],
          "element": "fire"
        },
        {
          "pair": [
            "辰",
            "酉"
          ],
          "element": "metal"
        },
        {
          "pair": [
            "巳",
            "申"
          ],
          "element": "water"
        },
        {
          "pair": [
            "午",
            "未"
          ],
          "element": "earth",
          "sources": [
            {
              "id": "CM-D09",
              "locator": "「組合」 地支六合"
            }
          ],
          "note": "午未의 오행은 CM-D09(\"午未為陰陽中正合化土\")를 따른다. 역무백서 11권(SJ-B35)은 \"오미합화\"로 적어 견해가 갈린다 (⚠️ 상충, 2026-12-23). 교재 대조(T2.2)에서 다시 확인한다."
        }
      ],
      "sources": [
        {
          "id": "CM-D06",
          "locator": "「論合」 支合 (日月行次之所合)"
        },
        {
          "id": "DV-D29",
          "locator": "卷二 「論支元六合」"
        },
        {
          "id": "CM-D09",
          "locator": "「組合」 地支六合 (합화 오행)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "branch-three-combinations",
      "variant": "default",
      "title": "삼합",
      "description": "세 지지가 모여 한 오행의 국을 이룬다. 행마다 생지(장생)·왕지(제왕)·묘지(묘) 순서로 적는다. 『삼명통회』는 辰戌丑未가 모두 있으면 토국으로 논한다고 했으나 이 표에는 넣지 않았다. 두 지지만 있는 반합 등의 판단은 원국 분석에서 다룬다.",
      "rows": [
        {
          "branches": [
            "亥",
            "卯",
            "未"
          ],
          "element": "wood"
        },
        {
          "branches": [
            "寅",
            "午",
            "戌"
          ],
          "element": "fire"
        },
        {
          "branches": [
            "巳",
            "酉",
            "丑"
          ],
          "element": "metal"
        },
        {
          "branches": [
            "申",
            "子",
            "辰"
          ],
          "element": "water"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷二 「論支元三合」"
        },
        {
          "id": "SJ-P38",
          "locator": "p.150 표5"
        },
        {
          "id": "CM-D09",
          "locator": "「組合」 地支三合"
        },
        {
          "id": "SJ-P17",
          "locator": "p.264 (삼합의 생·왕·묘)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "branch-wonjin",
      "variant": "default",
      "title": "원진",
      "description": "충하는 지지의 바로 다음 지지와 원진이 된다. 양지는 충한 뒤 순행하여, 음지는 역행하여 바로 만나는 지지다(子는 午를 충하고 순행해 未, 丑은 未를 충하고 역행해 午). 한국 민간에서 띠 궁합 등에 널리 쓰는 대칭 6쌍이다. 다른 견해: 『삼명통회』 「論元辰」은 양남음녀면 충 앞 한 자리, 음남양녀면 충 뒤 한 자리로 성별에 따라 달리 보며, 이는 신살(T0.10)에서 다룬다.",
      "rows": [
        {
          "pair": [
            "子",
            "未"
          ]
        },
        {
          "pair": [
            "丑",
            "午"
          ]
        },
        {
          "pair": [
            "寅",
            "酉"
          ]
        },
        {
          "pair": [
            "卯",
            "申"
          ]
        },
        {
          "pair": [
            "辰",
            "亥"
          ]
        },
        {
          "pair": [
            "巳",
            "戌"
          ]
        }
      ],
      "sources": [
        {
          "id": "SJ-P38",
          "locator": "p.145~147 (표4 지지의 충과 원진, 『삼명통회』 論元辰 인용 각주 47)"
        },
        {
          "id": "SJ-P23",
          "locator": "초록 (생일 지지의 삼합과 지지충의 관계에서 도출)"
        },
        {
          "id": "DV-D29",
          "locator": "卷三 「論元辰」 (다른 견해)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "earthly-branches",
      "variant": "default",
      "title": "지지",
      "description": "지지 12개. 월 순서는 절기 기준으로 寅월(입춘~)이 1이다. 그 달을 여는 절기는 《칠정산내편》의 12절-월 대응(CM-D05)과 음력월-지지 대응(CM-D02)을 맞춘 것이다.",
      "rows": [
        {
          "order": 1,
          "branch": "子",
          "korean": "자",
          "animal": "쥐",
          "yinYang": "yang",
          "element": "water",
          "hourStart": "23:00",
          "hourEnd": "01:00",
          "monthOrder": 11,
          "monthStartTerm": "daeseol"
        },
        {
          "order": 2,
          "branch": "丑",
          "korean": "축",
          "animal": "소",
          "yinYang": "yin",
          "element": "earth",
          "hourStart": "01:00",
          "hourEnd": "03:00",
          "monthOrder": 12,
          "monthStartTerm": "sohan"
        },
        {
          "order": 3,
          "branch": "寅",
          "korean": "인",
          "animal": "호랑이",
          "yinYang": "yang",
          "element": "wood",
          "hourStart": "03:00",
          "hourEnd": "05:00",
          "monthOrder": 1,
          "monthStartTerm": "ipchun"
        },
        {
          "order": 4,
          "branch": "卯",
          "korean": "묘",
          "animal": "토끼",
          "yinYang": "yin",
          "element": "wood",
          "hourStart": "05:00",
          "hourEnd": "07:00",
          "monthOrder": 2,
          "monthStartTerm": "gyeongchip"
        },
        {
          "order": 5,
          "branch": "辰",
          "korean": "진",
          "animal": "용",
          "yinYang": "yang",
          "element": "earth",
          "hourStart": "07:00",
          "hourEnd": "09:00",
          "monthOrder": 3,
          "monthStartTerm": "cheongmyeong"
        },
        {
          "order": 6,
          "branch": "巳",
          "korean": "사",
          "animal": "뱀",
          "yinYang": "yin",
          "element": "fire",
          "hourStart": "09:00",
          "hourEnd": "11:00",
          "monthOrder": 4,
          "monthStartTerm": "ipha"
        },
        {
          "order": 7,
          "branch": "午",
          "korean": "오",
          "animal": "말",
          "yinYang": "yang",
          "element": "fire",
          "hourStart": "11:00",
          "hourEnd": "13:00",
          "monthOrder": 5,
          "monthStartTerm": "mangjong"
        },
        {
          "order": 8,
          "branch": "未",
          "korean": "미",
          "animal": "양",
          "yinYang": "yin",
          "element": "earth",
          "hourStart": "13:00",
          "hourEnd": "15:00",
          "monthOrder": 6,
          "monthStartTerm": "soseo"
        },
        {
          "order": 9,
          "branch": "申",
          "korean": "신",
          "animal": "원숭이",
          "yinYang": "yang",
          "element": "metal",
          "hourStart": "15:00",
          "hourEnd": "17:00",
          "monthOrder": 7,
          "monthStartTerm": "ipchu"
        },
        {
          "order": 10,
          "branch": "酉",
          "korean": "유",
          "animal": "닭",
          "yinYang": "yin",
          "element": "metal",
          "hourStart": "17:00",
          "hourEnd": "19:00",
          "monthOrder": 8,
          "monthStartTerm": "baengno"
        },
        {
          "order": 11,
          "branch": "戌",
          "korean": "술",
          "animal": "개",
          "yinYang": "yang",
          "element": "earth",
          "hourStart": "19:00",
          "hourEnd": "21:00",
          "monthOrder": 9,
          "monthStartTerm": "hallo"
        },
        {
          "order": 12,
          "branch": "亥",
          "korean": "해",
          "animal": "돼지",
          "yinYang": "yin",
          "element": "water",
          "hourStart": "21:00",
          "hourEnd": "23:00",
          "monthOrder": 10,
          "monthStartTerm": "ipdong"
        }
      ],
      "sources": [
        {
          "id": "CM-D02",
          "locator": "「지지가 나타내는 의미」 표"
        },
        {
          "id": "SJ-P18",
          "locator": "p.207~208 (『명리약언』 인용: 지지별 오행)"
        },
        {
          "id": "SJ-P17",
          "locator": "p.263 (寅月 = 正月)"
        },
        {
          "id": "CM-D05",
          "locator": "「무중치윤법」 절의 《칠정산내편》 인용 (12절과 1~12월)"
        },
        {
          "id": "CM-P04",
          "locator": "초록 (자시 초각 23시)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "eokbu-yongsin",
      "variant": "default",
      "title": "억부 용신 규칙",
      "description": "신약하면 일간을 돕는 인성·비겁을, 신강하면 일간의 힘을 빼는 식상·관성·재성을 용신으로 쓴다(旺则宜抑, 衰则宜扶). 강약이 같은 행 가운데 위에서부터 조건이 모두 맞는 첫 행을 쓴다. 가장 센 묶음이 같으면 신약은 관성·식상·재성, 신강은 비겁·인성 순으로 앞을 고른다. 중화(경계)이면 용신을 정하지 않는다.",
      "rows": [
        {
          "id": "weak-official",
          "strength": "weak",
          "dominant": "gwanseong",
          "yongsin": "inseong",
          "description": "신약한데 관살이 가장 세면 인성으로 관살의 힘을 일간에게 돌린다 (살인상생)",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十三、体用」 任氏曰 (日主弱, 官杀旺, 则以印绶为用)"
            },
            {
              "id": "DV-D33",
              "locator": "通神论 「九、干支总论」 任氏曰 (杀强身弱, 则以印绶化杀)"
            }
          ]
        },
        {
          "id": "weak-output",
          "strength": "weak",
          "dominant": "siksang",
          "yongsin": "inseong",
          "description": "신약한데 식상이 가장 세면 인성으로 식상을 누르고 일간을 생한다",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「二十二、伤官」 任氏曰 (日主弱, 伤官旺, 宜用印)"
            },
            {
              "id": "DV-D31",
              "locator": "「看傷官法」 (日主衰弱则喜印)"
            }
          ]
        },
        {
          "id": "weak-wealth",
          "strength": "weak",
          "dominant": "jaeseong",
          "yongsin": "bigeop",
          "description": "신약한데 재성이 가장 세면 비겁으로 재성을 나눠 갖는다 (인성은 재성에 깨진다)",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十、形象」 任氏曰 (日主衰弱, 柱中财星重叠, 印绶助之反坏, 帮则去财星之有余)"
            },
            {
              "id": "DV-D31",
              "locator": "「看比劫祿刃法」 (比与劫, 身弱财多则用之)"
            }
          ]
        },
        {
          "id": "strong-resource",
          "strength": "strong",
          "dominant": "inseong",
          "yongsin": "jaeseong",
          "description": "신강한데 인성이 비겁보다 세면 재성으로 인성을 누른다",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十三、体用」 任氏曰 (日主旺, 印绶多, 必要财星为用)"
            },
            {
              "id": "DV-D33",
              "locator": "通神论 「十二、八格」 任氏曰 (印旺泄官宜财星)"
            },
            {
              "id": "DV-D31",
              "locator": "「看正偏印法」 (局印太多须以财运制之)"
            }
          ]
        },
        {
          "id": "strong-month",
          "strength": "strong",
          "monthDraining": true,
          "yongsin": "month",
          "description": "신강하고 월령이 식상·재성·관성이면 그 월령을 쓴다",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十三、体用」 任氏曰 (如日主旺, 提纲或官或财或食伤, 皆可为用)"
            }
          ]
        },
        {
          "id": "strong-output",
          "strength": "strong",
          "present": "siksang",
          "yongsin": "siksang",
          "description": "신강하면 먼저 식상으로 남는 힘을 흘려보낸다 (설기)",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十七、衰旺」 原注 (旺则宜泄宜伤)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「五、何知章」 任氏曰 (身旺财弱无官者, 必要有食伤)"
            }
          ]
        },
        {
          "id": "strong-officer",
          "strength": "strong",
          "present": "gwanseong",
          "yongsin": "gwanseong",
          "description": "식상이 없으면 관살로 일간을 누른다 (극제)",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十七、衰旺」 原注 (旺则宜泄宜伤)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「五、何知章」 任氏曰 (身旺财旺无食伤者, 必须有官有杀)"
            }
          ]
        },
        {
          "id": "strong-wealth",
          "strength": "strong",
          "present": "jaeseong",
          "yongsin": "jaeseong",
          "description": "식상·관살이 없으면 재성으로 힘을 뺀다",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十三、体用」 任氏曰 (如日主旺, 提纲或官或财或食伤, 皆可为用)"
            }
          ]
        },
        {
          "id": "strong-default",
          "strength": "strong",
          "yongsin": "siksang",
          "description": "빼는 글자가 원국에 없으면 식상을 용신으로 둔다. 종왕·종강 여부는 판단 보류(T3.7)에서 본다",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十七、衰旺」 原注 (旺则宜泄宜伤)"
            }
          ]
        }
      ],
      "sources": [
        {
          "id": "DV-D33",
          "locator": "通神论 「十二、八格」 任氏曰 (旺则宜抑, 衰则宜扶)"
        },
        {
          "id": "DV-D31",
          "locator": "「看日主法」 (木日弱, 则用水生之, 用木助之)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "five-elements",
      "variant": "default",
      "title": "오행",
      "description": "상생은 목→화→토→금→수→목, 상극은 목→토→수→화→금→목 순서다.",
      "rows": [
        {
          "element": "wood",
          "korean": "목",
          "hanja": "木",
          "generates": "fire",
          "controls": "earth"
        },
        {
          "element": "fire",
          "korean": "화",
          "hanja": "火",
          "generates": "earth",
          "controls": "metal"
        },
        {
          "element": "earth",
          "korean": "토",
          "hanja": "土",
          "generates": "metal",
          "controls": "water"
        },
        {
          "element": "metal",
          "korean": "금",
          "hanja": "金",
          "generates": "water",
          "controls": "wood"
        },
        {
          "element": "water",
          "korean": "수",
          "hanja": "水",
          "generates": "wood",
          "controls": "fire"
        }
      ],
      "sources": [
        {
          "id": "CM-D04",
          "locator": "「구성」 절"
        },
        {
          "id": "CM-D06",
          "locator": "卷二 「論相生」·「論相剋」"
        }
      ],
      "references": [
        {
          "id": "CM-B01"
        }
      ]
    },
    {
      "kind": "table",
      "id": "gyeokguk-outcomes",
      "variant": "default",
      "title": "격국 성패",
      "description": "격마다 성격(formed)·패격(broken)·구응(rescue) 조건. 적은 조건은 모두 맞아야 한다. 투간은 연·월·시 천간(일간 제외)에 드러난 것, 무겁고 가벼움은 강약(T3.3) 기여 점수의 십신 묶음 합이다. 패격 행이 하나라도 구응 없이 맞으면 패격, 맞은 패격이 모두 구응되면 구응(패중유구), 패격이 없고 성격 행이 맞으면 성격, 아무 행도 맞지 않으면 판단하지 않는다.",
      "rows": [
        {
          "id": "gwan-broken-sanggwan",
          "gyeokguk": [
            "jeonggwan"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "sanggwan"
            ]
          ],
          "quote": "官逢伤克刑冲，官格败也",
          "description": "상관이 투간해 정관을 극한다."
        },
        {
          "id": "gwan-rescue-in",
          "gyeokguk": [
            "jeonggwan"
          ],
          "kind": "rescue",
          "rescues": "gwan-broken-sanggwan",
          "revealedAll": [
            [
              "jeongin",
              "pyeonin"
            ]
          ],
          "quote": "官逢伤而透印以解之",
          "description": "인성이 투간해 상관을 누른다."
        },
        {
          "id": "gwan-formed",
          "gyeokguk": [
            "jeonggwan"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae",
              "jeongin",
              "pyeonin"
            ]
          ],
          "quote": "如官逢财印，又无刑冲破害，官格成也",
          "description": "재성이나 인성이 투간해 정관을 돕는다."
        },
        {
          "id": "jae-broken-sal",
          "gyeokguk": [
            "jeongjae",
            "pyeonjae"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "pyeongwan"
            ]
          ],
          "quote": "财透七煞，财格败也",
          "description": "편관이 투간해 재가 칠살을 생한다."
        },
        {
          "id": "jae-rescue-siksin",
          "gyeokguk": [
            "jeongjae",
            "pyeonjae"
          ],
          "kind": "rescue",
          "rescues": "jae-broken-sal",
          "revealedAll": [
            [
              "siksin"
            ]
          ],
          "quote": "逢煞而食神制煞以生财",
          "description": "식신이 투간해 칠살을 누른다."
        },
        {
          "id": "jae-broken-bigeop",
          "gyeokguk": [
            "jeongjae",
            "pyeonjae"
          ],
          "kind": "broken",
          "lighter": {
            "group": "jaeseong",
            "than": "bigeop"
          },
          "quote": "财轻比重 … 财格败也",
          "description": "재성이 비겁보다 가볍다."
        },
        {
          "id": "jae-rescue-siksang",
          "gyeokguk": [
            "jeongjae",
            "pyeonjae"
          ],
          "kind": "rescue",
          "rescues": "jae-broken-bigeop",
          "revealedAll": [
            [
              "siksin",
              "sanggwan"
            ]
          ],
          "quote": "财逢劫而透食以化之",
          "description": "식상이 투간해 비겁의 힘을 재로 돌린다."
        },
        {
          "id": "jae-rescue-gwan",
          "gyeokguk": [
            "jeongjae",
            "pyeonjae"
          ],
          "kind": "rescue",
          "rescues": "jae-broken-bigeop",
          "revealedAll": [
            [
              "jeonggwan"
            ]
          ],
          "quote": "生官以制之",
          "description": "정관이 투간해 비겁을 누른다."
        },
        {
          "id": "jae-formed-gwan",
          "gyeokguk": [
            "jeongjae",
            "pyeonjae"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeonggwan"
            ]
          ],
          "quote": "财生官旺 … 财格成也",
          "description": "재가 정관을 생한다."
        },
        {
          "id": "jae-formed-siksang",
          "gyeokguk": [
            "jeongjae",
            "pyeonjae"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "siksin",
              "sanggwan"
            ],
            [
              "bigyeon",
              "geopjae"
            ]
          ],
          "strength": "strong",
          "quote": "或财逢食生而身强带比",
          "description": "신강하고 비겁이 있으며 식상이 재를 생한다."
        },
        {
          "id": "in-broken-jae",
          "gyeokguk": [
            "jeongin",
            "pyeonin"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ]
          ],
          "lighter": {
            "group": "inseong",
            "than": "jaeseong"
          },
          "quote": "印轻逢财 … 印格败也",
          "description": "인성이 재성보다 가벼운데 재성이 투간했다."
        },
        {
          "id": "in-rescue-bigeop",
          "gyeokguk": [
            "jeongin",
            "pyeonin"
          ],
          "kind": "rescue",
          "rescues": "in-broken-jae",
          "revealedAll": [
            [
              "bigyeon",
              "geopjae"
            ]
          ],
          "quote": "印逢财而劫财以解之",
          "description": "비겁이 투간해 재성을 누른다."
        },
        {
          "id": "in-broken-sal",
          "gyeokguk": [
            "jeongin",
            "pyeonin"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "pyeongwan"
            ]
          ],
          "strength": "strong",
          "quote": "或身强印重而透煞，印格败也",
          "description": "신강한데 편관까지 투간했다."
        },
        {
          "id": "in-formed-gwan",
          "gyeokguk": [
            "jeongin",
            "pyeonin"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeonggwan"
            ]
          ],
          "quote": "或官印双全 … 印格成也",
          "description": "정관과 인성이 함께 있다."
        },
        {
          "id": "in-formed-sal",
          "gyeokguk": [
            "jeongin",
            "pyeonin"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "pyeongwan"
            ]
          ],
          "lighter": {
            "group": "inseong",
            "than": "gwanseong"
          },
          "quote": "印轻逢煞",
          "description": "인성이 관살보다 가벼운데 편관이 인성을 생한다."
        },
        {
          "id": "in-formed-siksang",
          "gyeokguk": [
            "jeongin",
            "pyeonin"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "siksin",
              "sanggwan"
            ]
          ],
          "strength": "strong",
          "quote": "或身印两旺而用食伤泄气",
          "description": "신강하고 식상이 투간해 기운을 뺀다."
        },
        {
          "id": "sik-broken-hyo",
          "gyeokguk": [
            "siksin"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "pyeonin"
            ]
          ],
          "quote": "食神逢枭 … 食神格败也",
          "description": "편인(효신)이 투간해 식신을 극한다."
        },
        {
          "id": "sik-rescue-sal",
          "gyeokguk": [
            "siksin"
          ],
          "kind": "rescue",
          "rescues": "sik-broken-hyo",
          "revealedAll": [
            [
              "pyeongwan"
            ]
          ],
          "quote": "食逢枭而就煞以成格",
          "description": "편관이 투간해 효신을 편관 쪽으로 쓴다."
        },
        {
          "id": "sik-rescue-jae",
          "gyeokguk": [
            "siksin"
          ],
          "kind": "rescue",
          "rescues": "sik-broken-hyo",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ]
          ],
          "quote": "或生财以护食",
          "description": "재성이 투간해 효신을 누르고 식신을 지킨다."
        },
        {
          "id": "sik-broken-jae-sal",
          "gyeokguk": [
            "siksin"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ],
            [
              "pyeongwan"
            ]
          ],
          "quote": "或生财露煞，食神格败也",
          "description": "식신이 생한 재가 다시 칠살을 생한다."
        },
        {
          "id": "sik-formed-jae",
          "gyeokguk": [
            "siksin"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ]
          ],
          "quote": "食神生财",
          "description": "식신이 재를 생한다."
        },
        {
          "id": "sik-formed-sal",
          "gyeokguk": [
            "siksin"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "pyeongwan"
            ]
          ],
          "revealedNone": [
            "jeongjae",
            "pyeonjae"
          ],
          "quote": "或食带煞而无财",
          "description": "재 없이 식신이 칠살을 누른다."
        },
        {
          "id": "sal-broken-jae",
          "gyeokguk": [
            "pyeongwan"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ]
          ],
          "revealedNone": [
            "siksin",
            "sanggwan"
          ],
          "quote": "七煞逢财无制，七煞格败也",
          "description": "누르는 식상 없이 재가 칠살을 생한다."
        },
        {
          "id": "sal-formed",
          "gyeokguk": [
            "pyeongwan"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "siksin",
              "sanggwan"
            ]
          ],
          "strength": "strong",
          "quote": "身强七煞逢制，煞格成也",
          "description": "신강하고 식상이 칠살을 누른다."
        },
        {
          "id": "sang-broken-gwan",
          "gyeokguk": [
            "sanggwan"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "jeonggwan"
            ]
          ],
          "dayElementNot": [
            "metal"
          ],
          "quote": "伤官非金水而见官 … 伤官格败也",
          "description": "금수상관이 아닌데 정관이 투간했다."
        },
        {
          "id": "sang-broken-jae-sal",
          "gyeokguk": [
            "sanggwan"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ],
            [
              "pyeongwan"
            ]
          ],
          "quote": "或生财生带煞",
          "description": "상관이 생한 재가 칠살을 생한다."
        },
        {
          "id": "sang-broken-in",
          "gyeokguk": [
            "sanggwan"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "jeongin",
              "pyeonin"
            ]
          ],
          "strength": "strong",
          "lighter": {
            "group": "siksang",
            "than": "inseong"
          },
          "quote": "或佩印而伤轻身旺",
          "description": "신강하고 상관이 인성보다 가벼운데 인성이 투간했다."
        },
        {
          "id": "sang-formed-jae",
          "gyeokguk": [
            "sanggwan"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ]
          ],
          "quote": "伤官生财",
          "description": "상관이 재를 생한다."
        },
        {
          "id": "sang-formed-in",
          "gyeokguk": [
            "sanggwan"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeongin",
              "pyeonin"
            ]
          ],
          "lighter": {
            "group": "inseong",
            "than": "siksang"
          },
          "quote": "或伤官佩印而伤官旺",
          "description": "상관이 인성보다 무거운데 인성을 찼다."
        },
        {
          "id": "sang-formed-sal",
          "gyeokguk": [
            "sanggwan"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "pyeongwan"
            ]
          ],
          "revealedNone": [
            "jeongjae",
            "pyeonjae"
          ],
          "quote": "或伤官带煞而无财",
          "description": "재 없이 상관이 칠살을 누른다."
        },
        {
          "id": "yangin-broken",
          "gyeokguk": [
            "yangin"
          ],
          "kind": "broken",
          "revealedNone": [
            "jeonggwan",
            "pyeongwan"
          ],
          "quote": "阳刃无官煞，刃格败也",
          "description": "관살이 투간하지 않아 양인을 누르지 못한다."
        },
        {
          "id": "yangin-formed",
          "gyeokguk": [
            "yangin"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeonggwan",
              "pyeongwan"
            ],
            [
              "jeongjae",
              "pyeonjae",
              "jeongin",
              "pyeonin"
            ]
          ],
          "revealedNone": [
            "sanggwan"
          ],
          "quote": "阳刃透官煞而露财印，不见伤官，阳刃格成也",
          "description": "관살과 재인이 투간하고 상관이 없다."
        },
        {
          "id": "rok-broken",
          "gyeokguk": [
            "geollok"
          ],
          "kind": "broken",
          "revealedAll": [
            [
              "pyeongwan",
              "jeongin",
              "pyeonin"
            ]
          ],
          "revealedNone": [
            "jeongjae",
            "pyeonjae",
            "jeonggwan"
          ],
          "quote": "建禄月劫，无财官，透煞印，建禄月劫之格败也",
          "description": "재와 정관 없이 편관이나 인성만 투간했다."
        },
        {
          "id": "rok-formed-gwan",
          "gyeokguk": [
            "geollok"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeonggwan"
            ],
            [
              "jeongjae",
              "pyeonjae",
              "jeongin",
              "pyeonin"
            ]
          ],
          "quote": "透官而逢财印",
          "description": "정관이 투간하고 재인이 따른다."
        },
        {
          "id": "rok-formed-jae",
          "gyeokguk": [
            "geollok"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "jeongjae",
              "pyeonjae"
            ],
            [
              "siksin",
              "sanggwan"
            ]
          ],
          "quote": "透财而逢食伤",
          "description": "재가 투간하고 식상이 생한다."
        },
        {
          "id": "rok-formed-sal",
          "gyeokguk": [
            "geollok"
          ],
          "kind": "formed",
          "revealedAll": [
            [
              "pyeongwan"
            ],
            [
              "siksin",
              "sanggwan"
            ]
          ],
          "quote": "透煞而遇制伏",
          "description": "편관이 투간하고 식상이 누른다."
        }
      ],
      "sources": [
        {
          "id": "DV-D34",
          "locator": "「论用神成败救应」(9) — 행마다 quote"
        }
      ],
      "references": [],
      "note": "원문 가운데 형충파해, 합으로 구함(合煞·合财·伤被合), 위치(位置妥贴), 뿌리(印有根) 같은 조건은 아직 따지지 않는다. 그런 조건만 있는 원문 구절은 행으로 넣지 않았다."
    },
    {
      "kind": "table",
      "id": "gyeokguk-selection",
      "variant": "default",
      "title": "격국 취격 단계",
      "description": "월지(월령)로 격을 잡는 순서. 기준(basis)이 같은 행을 위에서부터 보고 처음 격을 낸 단계를 쓴다. 투간은 연·월·시 천간(일간 제외)에 드러난 것이다. 비견은 건록, 겁재는 양간의 양인 지지이면 양인, 아니면 월겁(건록과 같은 격)으로 부른다. 사령 기준인데 절입 후 경과 일수를 모르면 투간 기준으로 잡는다.",
      "rows": [
        {
          "basis": "tugan",
          "step": "combination",
          "description": "월지가 삼합을 온전히 이루면 그 국의 오행으로 격이 바뀐다. 그 오행 천간이 투간했으면 그 천간, 아니면 국의 가운데 지지 본기로 십신을 정한다. 국이 비겁인데 월지 본기가 투간했으면 본래 격을 지킨다.",
          "sources": [
            {
              "id": "DV-D34",
              "locator": "「论用神变化」 故若丁生亥月，本为正官，支全卯未，则化为印 … 乙生寅月，月劫秉令，会午会戌，则劫化为食伤 … 丙生寅月，午戌会劫，而又或透甲 … 则仍为印而格不破"
            }
          ]
        },
        {
          "basis": "tugan",
          "step": "rok",
          "description": "월지가 일간의 녹(12운성 건록 자리)이면 건록격이다. 녹이 투간해도 그것을 용신으로 삼지 않고 다른 투간·회지에서 재관살식을 찾는다.",
          "sources": [
            {
              "id": "DV-D34",
              "locator": "「论用神」 然亦有月令无用神者 … 是建禄月劫之格 / 「论建禄月劫」 建禄者，月建逢禄堂也，禄即是劫 … 或以禄堂透出，即可依以用者，非也"
            }
          ]
        },
        {
          "basis": "tugan",
          "step": "yangin",
          "description": "양간의 월지가 양인 지지(녹 다음 자리)이면 양인격이다. 양인은 양간에만 있다.",
          "sources": [
            {
              "id": "DV-D34",
              "locator": "「论阳刃」 阳刃者，劫我正财之神 … 禄前一位，惟五阳有之"
            }
          ]
        },
        {
          "basis": "tugan",
          "step": "wolgeop",
          "description": "음간의 월지 본기가 겁재이면 월겁이고 건록과 같은 격으로 본다.",
          "sources": [
            {
              "id": "DV-D34",
              "locator": "「论建禄月劫」 故建禄与月劫，可同一格，不必加分"
            }
          ]
        },
        {
          "basis": "tugan",
          "step": "revealed-main",
          "description": "월지 본기가 투간했으면 본기의 십신으로 격을 잡는다.",
          "sources": [
            {
              "id": "DV-D34",
              "locator": "「论用神」 八字用神，专求月令 / 「论用神变化」 即以寅论，甲为本主，如郡之有府"
            }
          ]
        },
        {
          "basis": "tugan",
          "step": "revealed-other",
          "description": "본기가 투간하지 않았으면 중기, 여기 순으로 투간한 지장간을 쓴다. 子午卯酉는 본기만 본다. 辰戌丑未(잡기)에서 비겁이 투간하면 월겁이다.",
          "sources": [
            {
              "id": "DV-D34",
              "locator": "「论用神变化」 除子午卯酉外，余皆有藏 … 不透甲而透丙，则如知府不临郡，而同知得以作主 … 己生申月，本属伤官。藏庚透壬，则化为财 / 「论杂气如何取用」 如甲生辰月，透戊则用偏财，透癸则用正印，透乙则用月劫是也"
            }
          ]
        },
        {
          "basis": "tugan",
          "step": "unrevealed-main",
          "description": "월지 지장간이 하나도 투간하지 않았으면 본기로 격을 잡는다.",
          "sources": [
            {
              "id": "DV-D31",
              "locator": "卷一 「看月令法」 (本支為主: 월지는 본기 천간을 먼저 본다)"
            },
            {
              "id": "DV-D34",
              "locator": "「论用神」 八字用神，专求月令"
            }
          ]
        },
        {
          "basis": "saryeong",
          "step": "saryeong",
          "description": "절입 후 경과 일수로 정한 사령 천간의 십신으로 격을 잡는다 (사령파).",
          "sources": [
            {
              "id": "SJ-P18",
              "locator": "p.203·p.210 (인원용사: 사령 천간으로 격을 잡는 쪽)"
            }
          ]
        }
      ],
      "sources": [
        {
          "id": "DV-D34",
          "locator": "「论用神」(8)·「论用神变化」(10)·「论杂气如何取用」(16)·「论阳刃」(43)·「论建禄月劫」(45)"
        },
        {
          "id": "SJ-P18",
          "locator": "p.203·p.210 (투간·회합으로 취격하는 쪽과 사령으로 취격하는 쪽)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "heavenly-stems",
      "variant": "default",
      "title": "천간",
      "description": "천간 10개. 양간(甲丙戊庚壬)과 음간(乙丁己辛癸)이 번갈아 오고, 두 개씩 같은 오행을 이룬다.",
      "rows": [
        {
          "order": 1,
          "stem": "甲",
          "korean": "갑",
          "yinYang": "yang",
          "element": "wood"
        },
        {
          "order": 2,
          "stem": "乙",
          "korean": "을",
          "yinYang": "yin",
          "element": "wood"
        },
        {
          "order": 3,
          "stem": "丙",
          "korean": "병",
          "yinYang": "yang",
          "element": "fire"
        },
        {
          "order": 4,
          "stem": "丁",
          "korean": "정",
          "yinYang": "yin",
          "element": "fire"
        },
        {
          "order": 5,
          "stem": "戊",
          "korean": "무",
          "yinYang": "yang",
          "element": "earth"
        },
        {
          "order": 6,
          "stem": "己",
          "korean": "기",
          "yinYang": "yin",
          "element": "earth"
        },
        {
          "order": 7,
          "stem": "庚",
          "korean": "경",
          "yinYang": "yang",
          "element": "metal"
        },
        {
          "order": 8,
          "stem": "辛",
          "korean": "신",
          "yinYang": "yin",
          "element": "metal"
        },
        {
          "order": 9,
          "stem": "壬",
          "korean": "임",
          "yinYang": "yang",
          "element": "water"
        },
        {
          "order": 10,
          "stem": "癸",
          "korean": "계",
          "yinYang": "yin",
          "element": "water"
        }
      ],
      "sources": [
        {
          "id": "CM-D01",
          "locator": "「각 요소와의 관련」 표, 「십간표」"
        },
        {
          "id": "SJ-P17",
          "locator": "p.271~272 (양간·음간 구분)"
        },
        {
          "id": "SJ-P18",
          "locator": "p.207~208 (『명리약언』 인용: 천간별 오행)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "hidden-stems",
      "variant": "modern-common",
      "title": "지장간 (현대 보편표)",
      "description": "현대에 보편적으로 쓰이는 지장간 날짜 배속. 달마다 30일, 1년 360일. 앞 천간부터 사령하며 마지막(정기)이 남은 기간을 맡는다.",
      "rows": [
        {
          "branch": "子",
          "stems": [
            {
              "stem": "壬",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "癸",
              "role": "jeonggi",
              "days": 20
            }
          ],
          "note": "지장간 구성 원리로는 본기 癸만 둔다는 설명도 있다 (SJ-P17 p.272)."
        },
        {
          "branch": "丑",
          "stems": [
            {
              "stem": "癸",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "辛",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "己",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "寅",
          "stems": [
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 7
            },
            {
              "stem": "丙",
              "role": "junggi",
              "days": 7
            },
            {
              "stem": "甲",
              "role": "jeonggi",
              "days": 16
            }
          ],
          "note": "앞 달이 丑이므로 여기는 己土가 더 논리적이라는 주장이 있다 (SJ-P18 p.210)."
        },
        {
          "branch": "卯",
          "stems": [
            {
              "stem": "甲",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "乙",
              "role": "jeonggi",
              "days": 20
            }
          ]
        },
        {
          "branch": "辰",
          "stems": [
            {
              "stem": "乙",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "癸",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "戊",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "巳",
          "stems": [
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 7
            },
            {
              "stem": "庚",
              "role": "junggi",
              "days": 7
            },
            {
              "stem": "丙",
              "role": "jeonggi",
              "days": 16
            }
          ]
        },
        {
          "branch": "午",
          "stems": [
            {
              "stem": "丙",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "己",
              "role": "junggi",
              "days": 10
            },
            {
              "stem": "丁",
              "role": "jeonggi",
              "days": 10
            }
          ],
          "note": "己는 화토동궁설로 설명되나(SJ-P17 p.271) 근거가 미약하다는 비판이 있다 (SJ-P18 p.210)."
        },
        {
          "branch": "未",
          "stems": [
            {
              "stem": "丁",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "乙",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "己",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "申",
          "stems": [
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 7
            },
            {
              "stem": "壬",
              "role": "junggi",
              "days": 7
            },
            {
              "stem": "庚",
              "role": "jeonggi",
              "days": 16
            }
          ],
          "note": "앞 달이 未이므로 여기는 己土가 더 논리적이라는 주장이 있다 (SJ-P18 p.210)."
        },
        {
          "branch": "酉",
          "stems": [
            {
              "stem": "庚",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "辛",
              "role": "jeonggi",
              "days": 20
            }
          ]
        },
        {
          "branch": "戌",
          "stems": [
            {
              "stem": "辛",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "丁",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "戊",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "亥",
          "stems": [
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 7
            },
            {
              "stem": "甲",
              "role": "junggi",
              "days": 7
            },
            {
              "stem": "壬",
              "role": "jeonggi",
              "days": 16
            }
          ],
          "note": "『연해자평』 「우지지장둔가」·『자평삼명통변연원』 「지지조화도」는 亥에 戊를 두지 않는다 (SJ-P17 p.260, p.271)."
        }
      ],
      "sources": [
        {
          "id": "SJ-P18",
          "locator": "<표Ⅱ-1> p.209 (보편적으로 쓰이는 지장간의 날짜)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "hidden-stems",
      "variant": "yeonhae-japyeong",
      "title": "지장간 (『연해자평』 월률분야지도)",
      "description": "『연해자평』 「월률분야지도」의 지장간과 사령 일수를 일 단위로 정리한 표. 원문은 분(分) 단위까지 있어 달마다 31일(1년 372일)이지만(SJ-P18 p.206), 여기서는 일 단위 정리표를 쓴다. 앞 천간부터 사령하며 마지막(정기)이 남은 기간을 맡는다.",
      "rows": [
        {
          "branch": "子",
          "stems": [
            {
              "stem": "壬",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "癸",
              "role": "jeonggi",
              "days": 20
            }
          ]
        },
        {
          "branch": "丑",
          "stems": [
            {
              "stem": "癸",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "辛",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "己",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "寅",
          "stems": [
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 7
            },
            {
              "stem": "丙",
              "role": "junggi",
              "days": 7
            },
            {
              "stem": "甲",
              "role": "jeonggi",
              "days": 16
            }
          ]
        },
        {
          "branch": "卯",
          "stems": [
            {
              "stem": "甲",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "乙",
              "role": "jeonggi",
              "days": 20
            }
          ]
        },
        {
          "branch": "辰",
          "stems": [
            {
              "stem": "乙",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "癸",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "戊",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "巳",
          "stems": [
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 5
            },
            {
              "stem": "庚",
              "role": "junggi",
              "days": 9
            },
            {
              "stem": "丙",
              "role": "jeonggi",
              "days": 16
            }
          ]
        },
        {
          "branch": "午",
          "stems": [
            {
              "stem": "丙",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "己",
              "role": "junggi",
              "days": 10
            },
            {
              "stem": "丁",
              "role": "jeonggi",
              "days": 10
            }
          ],
          "note": "같은 논문의 표1(p.259)은 己를 九日二分半으로, 정리표인 표4(p.263)는 10일로 적었다. 표4를 따른다."
        },
        {
          "branch": "未",
          "stems": [
            {
              "stem": "丁",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "乙",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "己",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "申",
          "stems": [
            {
              "stem": "己",
              "role": "yeogi",
              "days": 7
            },
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 3
            },
            {
              "stem": "壬",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "庚",
              "role": "jeonggi",
              "days": 17
            }
          ],
          "note": "지장간이 넷이다. 원문에 역할 표기가 없어 己·戊를 여기, 壬을 중기(申子辰 삼합 수), 庚을 정기로 둔다."
        },
        {
          "branch": "酉",
          "stems": [
            {
              "stem": "庚",
              "role": "yeogi",
              "days": 10
            },
            {
              "stem": "辛",
              "role": "jeonggi",
              "days": 20
            }
          ]
        },
        {
          "branch": "戌",
          "stems": [
            {
              "stem": "辛",
              "role": "yeogi",
              "days": 9
            },
            {
              "stem": "丁",
              "role": "junggi",
              "days": 3
            },
            {
              "stem": "戊",
              "role": "jeonggi",
              "days": 18
            }
          ]
        },
        {
          "branch": "亥",
          "stems": [
            {
              "stem": "戊",
              "role": "yeogi",
              "days": 7
            },
            {
              "stem": "甲",
              "role": "junggi",
              "days": 5
            },
            {
              "stem": "壬",
              "role": "jeonggi",
              "days": 18
            }
          ],
          "note": "본문 p.271도 \"亥月에 戊土가 30일 중 7일\"(戊7·甲5·壬18)로 적었다. 같은 『연해자평』의 「우지지장둔가」는 亥에 戊를 두지 않는다."
        }
      ],
      "sources": [
        {
          "id": "SJ-P17",
          "locator": "표4 p.263 (월률분야지도의 지장간), 표1 p.259 (월률분야지도)"
        }
      ],
      "references": [
        {
          "id": "SJ-B01"
        },
        {
          "id": "SJ-B02"
        }
      ]
    },
    {
      "kind": "table",
      "id": "johu-yongsin",
      "variant": "default",
      "title": "조후 용신",
      "description": "일간과 월지(태어난 달)로 정하는 조후 용신 120칸. primary는 으뜸으로 쓰는 천간, auxiliary는 다음으로 쓰거나 돕는 천간이고 원문 순서를 지킨다. 원문이 조건(若·如·或…)을 붙여 든 천간은 넣지 않고 note에 적는다. 쓰라는 말 없이 좋은 조합만 든 칸은 unranked이다. scope가 season이면 그 달 단락이 없거나 계절 단락에서 그 달을 든 것이다. 그달 중기(中氣) 앞뒤로 용신을 나눠 든 3칸(乙 午·酉월, 癸 辰월)은 halves에 보름별 값을 두고, 날짜를 모르면 primary·auxiliary를 쓴다(T3.8).",
      "rows": [
        {
          "dayStem": "甲",
          "monthBranch": "寅",
          "primary": [
            "丙",
            "癸"
          ],
          "auxiliary": [],
          "unranked": true,
          "scope": "month",
          "locator": "論甲木 · 三春甲木 · 正月甲木",
          "quote": "得丙癸逢，富貴雙全 … 癸藏丙透，名寒木向陽",
          "note": "쓰라는 말 없이 좋은 조합만 든다. 丙이 드러나고 癸가 감춰진 것을 寒木向陽이라 한다."
        },
        {
          "dayStem": "甲",
          "monthBranch": "卯",
          "primary": [
            "庚"
          ],
          "auxiliary": [
            "戊"
          ],
          "unranked": true,
          "scope": "month",
          "locator": "論甲木 · 三春甲木 · 二月甲木",
          "quote": "庚金得所，名陽刃駕殺 … 總之正二月甲木，有庚戊者上命",
          "note": "丁이 드러나면 크게 귀하다(조건)."
        },
        {
          "dayStem": "甲",
          "monthBranch": "辰",
          "primary": [
            "庚"
          ],
          "auxiliary": [
            "壬"
          ],
          "scope": "month",
          "locator": "論甲木 · 三春甲木 · 三月甲木",
          "quote": "先取庚金，次用壬水",
          "note": "庚이 한둘 보이면 壬만 쓰고, 지지가 金局이면 丁을 쓴다(조건)."
        },
        {
          "dayStem": "甲",
          "monthBranch": "巳",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丁"
          ],
          "scope": "month",
          "locator": "論甲木 · 三夏甲木 · 四月甲木",
          "quote": "四月甲木退氣，丙火司權，先癸後丁"
        },
        {
          "dayStem": "甲",
          "monthBranch": "午",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丁",
            "庚"
          ],
          "scope": "month",
          "locator": "論甲木 · 三夏甲木 · 五六月甲木",
          "quote": "五月先癸後丁庚金次之",
          "note": "癸가 없으면 丁을 써도 된다(조건)."
        },
        {
          "dayStem": "甲",
          "monthBranch": "未",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論甲木 · 三夏甲木 · 五六月甲木",
          "quote": "六月三伏生寒，丁火退氣。先丁後庚，無癸亦可"
        },
        {
          "dayStem": "甲",
          "monthBranch": "申",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "庚",
            "戊"
          ],
          "scope": "month",
          "locator": "論甲木 · 三秋甲木 · 七月甲木",
          "quote": "丁火為尊，庚金次之，庚金不可少 … 但須見戊土，方可制水存火"
        },
        {
          "dayStem": "甲",
          "monthBranch": "酉",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "丙",
            "庚"
          ],
          "scope": "month",
          "locator": "論甲木 · 三秋甲木 · 八月甲木",
          "quote": "丁火為先，次用丙火，庚金再次",
          "note": "지지가 木局이고 비겁이 드러나면 庚 먼저, 丁 다음(조건)."
        },
        {
          "dayStem": "甲",
          "monthBranch": "戌",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "壬",
            "癸"
          ],
          "scope": "month",
          "locator": "論甲木 · 三秋甲木 · 九月甲木",
          "quote": "獨愛丁火，壬癸滋扶",
          "note": "같은 달 다른 단락은 丁癸를 쓰고 戊가 드러나면 귀하다고 한다. 木이 많으면 庚(조건)."
        },
        {
          "dayStem": "甲",
          "monthBranch": "亥",
          "primary": [
            "庚",
            "丁"
          ],
          "auxiliary": [
            "丙",
            "戊"
          ],
          "scope": "month",
          "locator": "論甲木 · 三冬甲木 · 十月甲木",
          "quote": "庚丁為要，丙火次之 … 忌壬水泛身，須戊土製之"
        },
        {
          "dayStem": "甲",
          "monthBranch": "子",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "庚",
            "丙"
          ],
          "scope": "month",
          "locator": "論甲木 · 三冬甲木 · 十一月甲木",
          "quote": "丁先庚後，丙火佐之"
        },
        {
          "dayStem": "甲",
          "monthBranch": "丑",
          "primary": [
            "庚"
          ],
          "auxiliary": [
            "丁"
          ],
          "scope": "month",
          "locator": "論甲木 · 三冬甲木 · 十二月甲木",
          "quote": "先用庚噼甲，方引丁火 … 故丁次之"
        },
        {
          "dayStem": "乙",
          "monthBranch": "寅",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "癸"
          ],
          "scope": "month",
          "locator": "論乙木 · 三春乙木 · 正月乙木",
          "quote": "故以丙火為先，癸水次之"
        },
        {
          "dayStem": "乙",
          "monthBranch": "卯",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "癸"
          ],
          "scope": "month",
          "locator": "論乙木 · 三春乙木 · 二月乙木",
          "quote": "以丙為君，癸為臣"
        },
        {
          "dayStem": "乙",
          "monthBranch": "辰",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論乙木 · 三春乙木 · 三月乙木",
          "quote": "陽氣愈熾，先癸後丙"
        },
        {
          "dayStem": "乙",
          "monthBranch": "巳",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙",
            "庚",
            "辛"
          ],
          "scope": "month",
          "locator": "論乙木 · 三夏乙木 · 四月乙木",
          "quote": "耑取癸水為尊 … 丙火酌用 … 雖以庚辛佐癸"
        },
        {
          "dayStem": "乙",
          "monthBranch": "午",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙",
            "庚",
            "辛"
          ],
          "scope": "month",
          "locator": "論乙木 · 三夏乙木 · 五月乙木",
          "quote": "上半月屬陽，仍用癸水 … 下半月屬陰，三伏生寒，丙癸齊用",
          "halves": {
            "early": {
              "primary": [
                "癸"
              ],
              "auxiliary": [
                "丙",
                "庚",
                "辛"
              ],
              "quote": "上半月屬陽，仍用癸水"
            },
            "late": {
              "primary": [
                "丙",
                "癸"
              ],
              "auxiliary": [
                "庚",
                "辛"
              ],
              "quote": "下半月屬陰，三伏生寒，丙癸齊用"
            }
          },
          "note": "앞 보름은 癸, 뒤 보름은 丙癸를 함께 쓴다. 庚辛은 三夏乙木 끝 줄(耑用癸水，丙火酌用，庚辛次之)에서 붙였다."
        },
        {
          "dayStem": "乙",
          "monthBranch": "未",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "癸",
            "庚",
            "辛"
          ],
          "scope": "month",
          "locator": "論乙木 · 三夏乙木 · 六月乙木",
          "quote": "六月乙木，木性且寒，柱多金水，丙火為尊",
          "note": "癸가 드러나면 크게 귀하고 없으면 평범하다고 한다. 癸·庚辛은 三夏乙木 끝 줄에서 붙였다(끝 줄은 여름 乙木 전체에 癸를 먼저 든다)."
        },
        {
          "dayStem": "乙",
          "monthBranch": "申",
          "primary": [
            "己"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論乙木 · 三秋乙木 · 七月乙木",
          "quote": "七月喜己土為用 … 己土必不可少",
          "note": "己가 드러나고 丙이 더해지면 좋고, 金으로 化하면 戊가 용신(조건)."
        },
        {
          "dayStem": "乙",
          "monthBranch": "酉",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論乙木 · 三秋乙木 · 八月乙木",
          "quote": "耑用癸水以滋桂萼",
          "halves": {
            "early": {
              "primary": [
                "癸"
              ],
              "auxiliary": [],
              "quote": "在白露之後，桂蕊未開，耑用癸水以滋桂萼"
            },
            "late": {
              "primary": [
                "丙"
              ],
              "auxiliary": [
                "癸"
              ],
              "quote": "若秋分後，桂花已開，卻喜向陽，又宜用丙，癸水次之"
            }
          },
          "note": "秋分 뒤에는 丙을 먼저, 癸를 다음에 쓴다. 앞 보름에 癸가 없으면 壬(조건)."
        },
        {
          "dayStem": "乙",
          "monthBranch": "戌",
          "primary": [
            "癸"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論乙木 · 三秋乙木 · 九月乙木",
          "quote": "根枯葉落，必賴癸水滋養",
          "note": "癸에 辛이 더해지면 과거 급제(조건)."
        },
        {
          "dayStem": "乙",
          "monthBranch": "亥",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "戊"
          ],
          "scope": "month",
          "locator": "論乙木 · 三冬乙木 · 十月乙木",
          "quote": "取丙為用，戊土次之"
        },
        {
          "dayStem": "乙",
          "monthBranch": "子",
          "primary": [
            "丙"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論乙木 · 三冬乙木 · 十一月乙木",
          "quote": "不宜用癸以凍花木，故耑用丙火"
        },
        {
          "dayStem": "乙",
          "monthBranch": "丑",
          "primary": [
            "丙"
          ],
          "auxiliary": [],
          "scope": "season",
          "locator": "論乙木 · 三冬乙木 (十一月乙木 뒤 단락, 十二月乙木 단락 없음)",
          "quote": "冬月之木，雖取戊制水，不可作用，耑取丙火則可",
          "note": "원문에 十二月乙木 단락이 없어 三冬乙木의 겨울 단락을 쓴다."
        },
        {
          "dayStem": "丙",
          "monthBranch": "寅",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論丙火 · 三春丙火 · 正月丙火",
          "quote": "取壬為尊，庚金佐之"
        },
        {
          "dayStem": "丙",
          "monthBranch": "卯",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論丙火 · 三春丙火 · 二月丙火",
          "quote": "耑用壬水",
          "note": "壬이 없으면 己를 임시로 쓴다(조건)."
        },
        {
          "dayStem": "丙",
          "monthBranch": "辰",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論丙火 · 三春丙火 · 三月丙火",
          "quote": "用壬水 … 壬不可離",
          "note": "土局을 이루면 甲으로 돕고, 甲이 없으면 庚(조건)."
        },
        {
          "dayStem": "丙",
          "monthBranch": "巳",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論丙火 · 三夏丙火 · 四月丙火",
          "quote": "宜專用壬水，解炎威之力",
          "note": "壬이 없으면 癸(조건). 壬庚이 함께 드러나면 좋다고 한다."
        },
        {
          "dayStem": "丙",
          "monthBranch": "午",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "unranked": true,
          "scope": "month",
          "locator": "論丙火 · 三夏丙火 · 五月丙火",
          "quote": "得壬高透，方為上命",
          "note": "庚이 없이 壬 하나여도 괜찮고, 庚癸가 드러나면 먹고살 만하다(조건)."
        },
        {
          "dayStem": "丙",
          "monthBranch": "未",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論丙火 · 三夏丙火 · 六月丙火",
          "quote": "壬水為用，取庚輔佐"
        },
        {
          "dayStem": "丙",
          "monthBranch": "申",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論丙火 · 三秋丙火 · 七月丙火",
          "quote": "仍用壬水，輔映光輝",
          "note": "壬이 많으면 戊로 누른다(조건)."
        },
        {
          "dayStem": "丙",
          "monthBranch": "酉",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論丙火 · 三秋丙火 · 八月丙火",
          "quote": "仍用壬水輔映",
          "note": "壬이 없으면 癸(조건)."
        },
        {
          "dayStem": "丙",
          "monthBranch": "戌",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "壬"
          ],
          "scope": "month",
          "locator": "論丙火 · 三秋丙火 · 九月丙火",
          "quote": "必須先用甲木，次取壬水"
        },
        {
          "dayStem": "丙",
          "monthBranch": "亥",
          "primary": [
            "甲",
            "戊",
            "庚"
          ],
          "auxiliary": [],
          "unranked": true,
          "scope": "month",
          "locator": "論丙火 · 三冬丙火 · 十月丙火",
          "quote": "得見甲戊庚出干，可雲科甲",
          "note": "끝 줄은 木이 왕하면 庚, 水가 왕하면 戊, 火가 왕하면 壬을 형편 따라 쓰라고 한다(조건)."
        },
        {
          "dayStem": "丙",
          "monthBranch": "子",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "戊"
          ],
          "scope": "month",
          "locator": "論丙火 · 三冬丙火 · 十一月丙火",
          "quote": "壬水為最，戊土佐之"
        },
        {
          "dayStem": "丙",
          "monthBranch": "丑",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論丙火 · 三冬丙火 · 十二月丙火",
          "quote": "喜壬為用 … 土多又不可少甲"
        },
        {
          "dayStem": "丁",
          "monthBranch": "寅",
          "primary": [
            "庚"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論丁火 · 三春丁火 · 正月丁火",
          "quote": "非庚不能噼甲，何以引丁，姑用庚金",
          "note": "庚으로 甲을 쪼개 丁을 끌어온다. 甲은 그 재료라 보조로 둔다."
        },
        {
          "dayStem": "丁",
          "monthBranch": "卯",
          "primary": [
            "庚"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論丁火 · 三春丁火 · 二月丁火",
          "quote": "先庚後甲，非庚不能去乙，非甲不能引丁"
        },
        {
          "dayStem": "丁",
          "monthBranch": "辰",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論丁火 · 三春丁火 · 三月丁火",
          "quote": "先用甲木引丁制土，次看庚金"
        },
        {
          "dayStem": "丁",
          "monthBranch": "巳",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論丁火 · 三夏丁火 · 四月丁火",
          "quote": "雖取甲引丁，必用庚噼甲",
          "note": "甲이 많으면 庚을 먼저 쓴다(조건)."
        },
        {
          "dayStem": "丁",
          "monthBranch": "午",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "甲"
          ],
          "unranked": true,
          "scope": "month",
          "locator": "論丁火 · 三夏丁火 · 五月丁火",
          "quote": "五月丁火，時歸建祿，不宜亂用甲木 … 用壬者，金妻水子。用甲者，水妻木子",
          "note": "순위 말이 없다. 첫 단락은 甲을 함부로 쓰지 말라 하고, 뒤 단락들이 壬을 쓰는 경우와 甲(庚으로 쪼갬)을 쓰는 경우를 나눈다."
        },
        {
          "dayStem": "丁",
          "monthBranch": "未",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "壬"
          ],
          "scope": "month",
          "locator": "論丁火 · 三夏丁火 · 六月之丁",
          "quote": "專取甲木，壬水次之"
        },
        {
          "dayStem": "丁",
          "monthBranch": "申",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論丁火 · 三秋丁火 · 七月丁火",
          "quote": "端用甲木 … 仍取庚劈甲，為引火之物",
          "note": "丙으로 金을 데우고 甲을 말리기도 한다(조건)."
        },
        {
          "dayStem": "丁",
          "monthBranch": "酉",
          "primary": [
            "甲",
            "丙",
            "庚"
          ],
          "auxiliary": [],
          "scope": "season",
          "locator": "論丁火 · 三秋丁火 (첫 단락)",
          "quote": "八月甲丙庚皆用",
          "note": "첫 단락은 三秋甲庚丙並用이라고도 한다. 八月 단락은 없다."
        },
        {
          "dayStem": "丁",
          "monthBranch": "戌",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "season",
          "locator": "論丁火 · 三秋丁火 (첫 단락) · 九月丁火",
          "quote": "九月耑用甲庚 … 用甲者，庚不可少"
        },
        {
          "dayStem": "丁",
          "monthBranch": "亥",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚",
            "癸",
            "戊"
          ],
          "scope": "season",
          "locator": "論丁火 · 三冬丁火 (끝 줄, 十月丁火 단락 없음)",
          "quote": "三冬丁火，甲木為尊，庚金佐之，癸戊權宜酌用可也",
          "note": "첫 단락은 三冬丁火微寒，耑用庚甲이라 한다."
        },
        {
          "dayStem": "丁",
          "monthBranch": "子",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚",
            "癸",
            "戊"
          ],
          "scope": "season",
          "locator": "論丁火 · 三冬丁火 (끝 줄)",
          "quote": "三冬丁火，甲木為尊，庚金佐之，癸戊權宜酌用可也",
          "note": "十一月丁火 단락은 水가 많아 棄命從殺하는 경우만 다룬다(T3.7)."
        },
        {
          "dayStem": "丁",
          "monthBranch": "丑",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚",
            "癸",
            "戊"
          ],
          "scope": "season",
          "locator": "論丁火 · 三冬丁火 (끝 줄, 十二月丁火 단락 없음)",
          "quote": "三冬丁火，甲木為尊，庚金佐之，癸戊權宜酌用可也"
        },
        {
          "dayStem": "戊",
          "monthBranch": "寅",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲",
            "癸"
          ],
          "scope": "season",
          "locator": "論戊土 · 三春戊土 (첫 단락)",
          "quote": "正二月先丙後甲，癸又次之"
        },
        {
          "dayStem": "戊",
          "monthBranch": "卯",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲",
            "癸"
          ],
          "scope": "season",
          "locator": "論戊土 · 三春戊土 (첫 단락)",
          "quote": "正二月先丙後甲，癸又次之"
        },
        {
          "dayStem": "戊",
          "monthBranch": "辰",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "丙",
            "癸"
          ],
          "scope": "season",
          "locator": "論戊土 · 三春戊土 (첫 단락)",
          "quote": "三月先甲後丙，癸又次之"
        },
        {
          "dayStem": "戊",
          "monthBranch": "巳",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "丙",
            "癸"
          ],
          "scope": "month",
          "locator": "論戊土 · 三夏戊土 · 四月戊土",
          "quote": "先用甲疏噼，次取丙癸為佐"
        },
        {
          "dayStem": "戊",
          "monthBranch": "午",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "甲",
            "丙"
          ],
          "scope": "month",
          "locator": "論戊土 · 三夏戊土 · 五月戊土",
          "quote": "先看壬水，次取甲木，丙火酌用"
        },
        {
          "dayStem": "戊",
          "monthBranch": "未",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙",
            "甲"
          ],
          "scope": "month",
          "locator": "論戊土 · 三夏戊土 · 六月戊土",
          "quote": "先看癸水，次用丙火甲木"
        },
        {
          "dayStem": "戊",
          "monthBranch": "申",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "癸",
            "甲"
          ],
          "scope": "month",
          "locator": "論戊土 · 三秋戊土 · 七月戊土",
          "quote": "先丙後癸，甲木次之"
        },
        {
          "dayStem": "戊",
          "monthBranch": "酉",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "癸",
            "丁"
          ],
          "scope": "month",
          "locator": "論戊土 · 三秋戊土 · 八月戊土",
          "quote": "先丙後癸，不必木疏 … 須丙火丁火出干方妙"
        },
        {
          "dayStem": "戊",
          "monthBranch": "戌",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "癸"
          ],
          "scope": "month",
          "locator": "論戊土 · 三秋戊土 · 九月戊土",
          "quote": "不可專用丙，先看甲木，次取癸水",
          "note": "金이 보이면 癸를 먼저, 丙을 뒤에 쓴다(조건). 丙만 쓰지는 않는다."
        },
        {
          "dayStem": "戊",
          "monthBranch": "亥",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論戊土 · 三冬戊土 · 十月戊土",
          "quote": "先用甲木，次取丙火"
        },
        {
          "dayStem": "戊",
          "monthBranch": "子",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論戊土 · 三冬戊土 · 十一二月",
          "quote": "十一二月嚴寒冰凍，丙火為專，甲木為佐"
        },
        {
          "dayStem": "戊",
          "monthBranch": "丑",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論戊土 · 三冬戊土 · 十一二月",
          "quote": "十一二月嚴寒冰凍，丙火為專，甲木為佐"
        },
        {
          "dayStem": "己",
          "monthBranch": "寅",
          "primary": [
            "丙"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論己土 · 三春己土 · 正月己土",
          "quote": "非丙暖不生 … 故丙為尊",
          "note": "甲이 많고 庚이 없으면 丁으로 설기한다(조건)."
        },
        {
          "dayStem": "己",
          "monthBranch": "卯",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "癸"
          ],
          "scope": "month",
          "locator": "論己土 · 三春己土 · 二月己土",
          "quote": "先取甲木疏之，忌合 … 次取癸水潤之"
        },
        {
          "dayStem": "己",
          "monthBranch": "辰",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "癸",
            "甲"
          ],
          "scope": "month",
          "locator": "論己土 · 三春己土 · 三月己土",
          "quote": "先丙後癸，土暖而潤，隨用甲疏"
        },
        {
          "dayStem": "己",
          "monthBranch": "巳",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "season",
          "locator": "論己土 · 三夏己土",
          "quote": "取癸為要，次用丙火"
        },
        {
          "dayStem": "己",
          "monthBranch": "午",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "season",
          "locator": "論己土 · 三夏己土",
          "quote": "取癸為要，次用丙火"
        },
        {
          "dayStem": "己",
          "monthBranch": "未",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "season",
          "locator": "論己土 · 三夏己土",
          "quote": "取癸為要，次用丙火"
        },
        {
          "dayStem": "己",
          "monthBranch": "申",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙",
            "辛"
          ],
          "scope": "season",
          "locator": "論己土 · 三秋己土 (끝 단락)",
          "quote": "總之，三秋己土，先癸後丙，取辛輔癸"
        },
        {
          "dayStem": "己",
          "monthBranch": "酉",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "丙",
            "辛"
          ],
          "scope": "season",
          "locator": "論己土 · 三秋己土 (끝 단락)",
          "quote": "總之，三秋己土，先癸後丙，取辛輔癸"
        },
        {
          "dayStem": "己",
          "monthBranch": "戌",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "癸",
            "丙",
            "辛"
          ],
          "scope": "season",
          "locator": "論己土 · 三秋己土 (끝 단락)",
          "quote": "九月土盛，宜甲木疏之，余皆酌用",
          "note": "나머지(癸丙辛)는 三秋 총론 순서로 붙였다."
        },
        {
          "dayStem": "己",
          "monthBranch": "亥",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲",
            "戊"
          ],
          "scope": "season",
          "locator": "論己土 · 三冬己土",
          "quote": "取丙為尊，甲木參酌 … 惟初冬壬旺，取戊制之",
          "note": "戊·癸는 쓰지 않는다고 하되, 초겨울(亥월)은 壬이 왕해 戊로 누른다."
        },
        {
          "dayStem": "己",
          "monthBranch": "子",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲",
            "丁"
          ],
          "scope": "season",
          "locator": "論己土 · 三冬己土",
          "quote": "取丙為尊，甲木參酌 … 余皆用丙丁，但丁不能解凍除寒",
          "note": "丁은 쓰되 언 것을 풀지는 못한다고 한다. 庚辛이 많으면 丙에 丁을 더한다(조건)."
        },
        {
          "dayStem": "己",
          "monthBranch": "丑",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲",
            "丁"
          ],
          "scope": "season",
          "locator": "論己土 · 三冬己土",
          "quote": "取丙為尊，甲木參酌 … 余皆用丙丁，但丁不能解凍除寒",
          "note": "丁은 쓰되 언 것을 풀지는 못한다고 한다. 庚辛이 많으면 丙에 丁을 더한다(조건)."
        },
        {
          "dayStem": "庚",
          "monthBranch": "寅",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "甲",
            "丁"
          ],
          "scope": "month",
          "locator": "論庚金 · 三春庚金 · 正月庚金",
          "quote": "先用丙暖庚性 … 須甲疏洩 … 總之，正月庚金，丙甲為上，丁火次之",
          "note": "SJ-P12 초록이 본문과 <희용제요>가 다른 예로 든 칸이다."
        },
        {
          "dayStem": "庚",
          "monthBranch": "卯",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "甲",
            "庚"
          ],
          "scope": "month",
          "locator": "論庚金 · 三春庚金 · 二月庚金",
          "quote": "專用丁火，借甲引丁，借庚噼甲"
        },
        {
          "dayStem": "庚",
          "monthBranch": "辰",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "丁"
          ],
          "scope": "month",
          "locator": "論庚金 · 三春庚金 · 三月庚金",
          "quote": "故先甲後丁，不用庚噼甲"
        },
        {
          "dayStem": "庚",
          "monthBranch": "巳",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "戊",
            "丙"
          ],
          "scope": "month",
          "locator": "論庚金 · 三夏庚金 · 四月庚金",
          "quote": "但先壬水，方得中和 … 次取戊土，丙火佐之",
          "note": "같은 단락 끝은 四月庚金，須用壬丙戊라 한다."
        },
        {
          "dayStem": "庚",
          "monthBranch": "午",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "癸"
          ],
          "scope": "month",
          "locator": "論庚金 · 三夏庚金 · 五月庚金",
          "quote": "專用壬水，癸又次之",
          "note": "壬癸가 없으면 戊己로 金을 돕는다(조건)."
        },
        {
          "dayStem": "庚",
          "monthBranch": "未",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論庚金 · 三夏庚金 · 六月庚金",
          "quote": "先用丁火，次取甲木",
          "note": "지지가 土局이면 甲 먼저(조건)."
        },
        {
          "dayStem": "庚",
          "monthBranch": "申",
          "primary": [
            "丁"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論庚金 · 三秋庚金 · 七月庚金",
          "quote": "專用丁火煅煉，次取甲木引丁",
          "note": "지지가 土局이면 甲 먼저(조건)."
        },
        {
          "dayStem": "庚",
          "monthBranch": "酉",
          "primary": [
            "丁",
            "甲"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論庚金 · 三秋庚金 · 八月庚金",
          "quote": "用丁用甲，丙不可少"
        },
        {
          "dayStem": "庚",
          "monthBranch": "戌",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "壬"
          ],
          "scope": "month",
          "locator": "論庚金 · 三秋庚金 · 九月庚金",
          "quote": "宜先用甲疏，後用壬洗",
          "note": "지지가 水局이면 丙으로 구한다(조건)."
        },
        {
          "dayStem": "庚",
          "monthBranch": "亥",
          "primary": [
            "丁",
            "丙"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論庚金 · 三冬庚金 · 十月庚金",
          "quote": "非丁莫造，非丙不暖",
          "note": "丁甲이 함께 드러나면 좋다고 한다."
        },
        {
          "dayStem": "庚",
          "monthBranch": "子",
          "primary": [
            "丁",
            "甲"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論庚金 · 三冬庚金 · 十一月庚金",
          "quote": "仍取丁甲，次取丙火照暖"
        },
        {
          "dayStem": "庚",
          "monthBranch": "丑",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "丁",
            "甲"
          ],
          "scope": "month",
          "locator": "論庚金 · 三冬庚金 · 十二月庚金",
          "quote": "先取丙火解凍，次取丁火煉金，甲亦不可少"
        },
        {
          "dayStem": "辛",
          "monthBranch": "寅",
          "primary": [
            "己"
          ],
          "auxiliary": [
            "壬",
            "庚"
          ],
          "scope": "month",
          "locator": "論辛金 · 三春辛金 · 正月辛金",
          "quote": "故正月辛金，先己後壬 … 己為君，庚為佐"
        },
        {
          "dayStem": "辛",
          "monthBranch": "卯",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論辛金 · 三春辛金 · 二月辛金",
          "quote": "壬水為尊，見戊己為病 … 得甲制伏",
          "note": "甲은 戊己를 눌러 辛이 묻히지 않게 한다."
        },
        {
          "dayStem": "辛",
          "monthBranch": "辰",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論辛金 · 三春辛金 · 三月辛金",
          "quote": "先壬後甲"
        },
        {
          "dayStem": "辛",
          "monthBranch": "巳",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論辛金 · 三夏辛金 · 四月辛金",
          "quote": "喜壬水之洗淘",
          "note": "지지가 金局이면 水가 드러나고 木이 戊를 눌러야 한다(조건)."
        },
        {
          "dayStem": "辛",
          "monthBranch": "午",
          "primary": [
            "己",
            "壬"
          ],
          "auxiliary": [
            "癸"
          ],
          "scope": "month",
          "locator": "論辛金 · 三夏辛金 · 五月辛金",
          "quote": "須己壬兼用 … 五月辛金，壬、癸、己、三者皆用",
          "note": "壬이 없으면 癸도 쓴다(조건)고 해 癸는 보조로 둔다."
        },
        {
          "dayStem": "辛",
          "monthBranch": "未",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論辛金 · 三夏辛金 · 六月辛金",
          "quote": "先用壬水，取庚佐之"
        },
        {
          "dayStem": "辛",
          "monthBranch": "申",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "甲",
            "戊"
          ],
          "scope": "month",
          "locator": "論辛金 · 三秋辛金 · 七月辛金",
          "quote": "壬水為尊，甲戊酌用可也",
          "note": "癸는 쓰지 않는다."
        },
        {
          "dayStem": "辛",
          "monthBranch": "酉",
          "primary": [
            "壬"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論辛金 · 三秋辛金 · 八月辛金",
          "quote": "專用壬水淘洗",
          "note": "甲으로 土를 누르면 좋다(조건)."
        },
        {
          "dayStem": "辛",
          "monthBranch": "戌",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論辛金 · 三秋辛金 · 九月辛金",
          "quote": "須甲疏土，壬洩旺金，先壬後甲"
        },
        {
          "dayStem": "辛",
          "monthBranch": "亥",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論辛金 · 三冬辛金 · 十月辛金",
          "quote": "先用壬水，次取丙火"
        },
        {
          "dayStem": "辛",
          "monthBranch": "子",
          "primary": [
            "壬",
            "丙"
          ],
          "auxiliary": [],
          "unranked": true,
          "scope": "month",
          "locator": "論辛金 · 三冬辛金 · 十一月辛金",
          "quote": "壬丙兩透，不見戊癸，衣錦腰金",
          "note": "癸가 드러나면 金이 언다고 꺼린다."
        },
        {
          "dayStem": "辛",
          "monthBranch": "丑",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "壬",
            "戊",
            "己"
          ],
          "scope": "month",
          "locator": "論辛金 · 三冬辛金 · 十二月辛金",
          "quote": "十二月辛金，丙先壬後，戊己次之"
        },
        {
          "dayStem": "壬",
          "monthBranch": "寅",
          "primary": [
            "庚"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論壬水 · 三春壬水 · 正月壬水",
          "quote": "專用庚金，以丙為佐",
          "note": "비견·양인이 없으면 戊는 쓰지 않는다."
        },
        {
          "dayStem": "壬",
          "monthBranch": "卯",
          "primary": [
            "戊"
          ],
          "auxiliary": [
            "辛",
            "庚"
          ],
          "scope": "month",
          "locator": "論壬水 · 三春壬水 · 二月壬水",
          "quote": "二月壬水，先戊後辛，庚金次之"
        },
        {
          "dayStem": "壬",
          "monthBranch": "辰",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論壬水 · 三春壬水 · 三月壬水",
          "quote": "先用甲疏季土，次取庚金"
        },
        {
          "dayStem": "壬",
          "monthBranch": "巳",
          "primary": [
            "壬"
          ],
          "auxiliary": [
            "辛",
            "庚"
          ],
          "scope": "month",
          "locator": "論壬水 · 三夏壬水 · 四月壬水",
          "quote": "專取壬水比肩為助，次取辛金髮源 … 庚金為佐"
        },
        {
          "dayStem": "壬",
          "monthBranch": "午",
          "primary": [
            "癸"
          ],
          "auxiliary": [
            "庚",
            "辛"
          ],
          "scope": "month",
          "locator": "論壬水 · 三夏壬水 · 五月壬水",
          "quote": "取癸為用，取庚為佐 … 辛癸亦可參用"
        },
        {
          "dayStem": "壬",
          "monthBranch": "未",
          "primary": [
            "辛"
          ],
          "auxiliary": [
            "甲",
            "癸"
          ],
          "scope": "month",
          "locator": "論壬水 · 三夏壬水 · 六月壬水",
          "quote": "六月壬水，先辛後甲，次取癸水"
        },
        {
          "dayStem": "壬",
          "monthBranch": "申",
          "primary": [
            "戊"
          ],
          "auxiliary": [
            "丁"
          ],
          "scope": "month",
          "locator": "論壬水 · 三秋壬水 · 七月壬水",
          "quote": "專用戊土，次取丁火佐戊制庚"
        },
        {
          "dayStem": "壬",
          "monthBranch": "酉",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論壬水 · 三秋壬水 · 八月壬水",
          "quote": "八月壬水，專用甲木，庚金次之"
        },
        {
          "dayStem": "壬",
          "monthBranch": "戌",
          "primary": [
            "甲"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論壬水 · 三秋壬水 · 九月壬水",
          "quote": "九月壬水，專用甲木，次用丙火"
        },
        {
          "dayStem": "壬",
          "monthBranch": "亥",
          "primary": [
            "戊"
          ],
          "auxiliary": [
            "丙",
            "庚"
          ],
          "scope": "month",
          "locator": "論壬水 · 三冬壬水 · 十月壬水",
          "quote": "取戊為用 … 十月壬水、專用戊丙，次取庚金"
        },
        {
          "dayStem": "壬",
          "monthBranch": "子",
          "primary": [
            "戊"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論壬水 · 三冬壬水 · 十一月壬水",
          "quote": "先取戊土，次用丙火",
          "note": "같은 단락에 丙戊並用이라는 말도 있다."
        },
        {
          "dayStem": "壬",
          "monthBranch": "丑",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "丁",
            "甲"
          ],
          "scope": "month",
          "locator": "論壬水 · 三冬壬水 · 十二月壬水",
          "quote": "臘月壬水，先取丙火，丁甲為佐"
        },
        {
          "dayStem": "癸",
          "monthBranch": "寅",
          "primary": [
            "辛"
          ],
          "auxiliary": [
            "庚",
            "丙"
          ],
          "scope": "month",
          "locator": "論癸水 · 三春癸水 · 正月癸水",
          "quote": "正月癸水，辛金為主，庚金次之，丙亦不可少"
        },
        {
          "dayStem": "癸",
          "monthBranch": "卯",
          "primary": [
            "庚"
          ],
          "auxiliary": [
            "辛"
          ],
          "scope": "month",
          "locator": "論癸水 · 三春癸水 · 二月癸水",
          "quote": "專以庚金為用，辛金次之"
        },
        {
          "dayStem": "癸",
          "monthBranch": "辰",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "辛",
            "甲"
          ],
          "scope": "month",
          "locator": "論癸水 · 三春癸水 · 三月癸水",
          "quote": "清明後、火氣未熾，專用丙火 … 穀雨後，雖用丙火，尚宜辛甲佐之",
          "halves": {
            "early": {
              "primary": [
                "丙"
              ],
              "auxiliary": [],
              "quote": "清明後、火氣未熾，專用丙火"
            },
            "late": {
              "primary": [
                "丙"
              ],
              "auxiliary": [
                "辛",
                "甲"
              ],
              "quote": "穀雨後，雖用丙火，尚宜辛甲佐之"
            }
          },
          "note": "清明 뒤(앞 보름)는 丙만, 穀雨 뒤는 辛甲으로 돕는다."
        },
        {
          "dayStem": "癸",
          "monthBranch": "巳",
          "primary": [
            "辛"
          ],
          "auxiliary": [
            "庚"
          ],
          "scope": "month",
          "locator": "論癸水 · 三夏癸水 · 四月癸水",
          "quote": "喜辛金為用，無辛用庚"
        },
        {
          "dayStem": "癸",
          "monthBranch": "午",
          "primary": [
            "庚",
            "辛"
          ],
          "auxiliary": [
            "壬"
          ],
          "scope": "month",
          "locator": "論癸水 · 三夏癸水 · 五月癸水",
          "quote": "五月癸水，庚辛壬參酌並用可也 … 必須庚辛為生身之本"
        },
        {
          "dayStem": "癸",
          "monthBranch": "未",
          "primary": [
            "庚",
            "辛"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論癸水 · 三夏癸水 · 六月癸水",
          "quote": "所以專用庚辛",
          "note": "丁이 드러나는 것을 꺼린다."
        },
        {
          "dayStem": "癸",
          "monthBranch": "申",
          "primary": [
            "丁"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論癸水 · 三秋癸水 · 七月癸水",
          "quote": "必取丁火為用"
        },
        {
          "dayStem": "癸",
          "monthBranch": "酉",
          "primary": [
            "辛"
          ],
          "auxiliary": [
            "丙"
          ],
          "scope": "month",
          "locator": "論癸水 · 三秋癸水 · 八月癸水",
          "quote": "故取辛金為用，丙火佐之"
        },
        {
          "dayStem": "癸",
          "monthBranch": "戌",
          "primary": [
            "辛"
          ],
          "auxiliary": [
            "甲"
          ],
          "scope": "month",
          "locator": "論癸水 · 三秋癸水 · 九月癸水",
          "quote": "專用辛金髮水之源 … 九月癸水，辛甲並用"
        },
        {
          "dayStem": "癸",
          "monthBranch": "亥",
          "primary": [
            "庚",
            "辛"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論癸水 · 三冬癸水 · 十月癸水",
          "quote": "宜用庚辛為妙"
        },
        {
          "dayStem": "癸",
          "monthBranch": "子",
          "primary": [
            "丙"
          ],
          "auxiliary": [
            "辛"
          ],
          "scope": "month",
          "locator": "論癸水 · 三冬癸水 · 十一月癸水",
          "quote": "專用丙火解凍，庶不致成冰 … 又要辛金滋扶"
        },
        {
          "dayStem": "癸",
          "monthBranch": "丑",
          "primary": [
            "丙"
          ],
          "auxiliary": [],
          "scope": "month",
          "locator": "論癸水 · 三冬癸水 · 十二月癸水",
          "quote": "宜丙火解凍",
          "note": "丁이 드러나면 꽤 좋다(조건)."
        }
      ],
      "sources": [
        {
          "id": "DV-D32",
          "locator": "十干分論 (維基文庫 oldid=2294674, 2023-06-14 편집본). 칸마다 locator·quote"
        }
      ],
      "references": [],
      "note": "주·보조 나누기: 先·為尊·為先·為主·為君·專用·耑用·為用은 주, 後·次之·佐·輔·為臣·酌用·參用·不可少·須는 보조. 순위 없이 함께 든 것(並用·兼用·皆用·為要·為上)은 모두 주로 두되, 같은 단락의 다른 구절이 순위를 매기면 그것을 따른다. 그 달 단락에 없는 천간을 계절 끝 줄(總之)이 들면 보조 끝에 붙인다. SJ-P12 초록은 본문과 <희용제요>가 다른 곳이 15곳이라 한다. 이 표는 본문을 따른다."
    },
    {
      "kind": "table",
      "id": "sinsal-baekho",
      "variant": "default",
      "title": "백호",
      "description": "백호는 甲辰·乙未·丙戌·丁丑·戊辰·壬戌·癸丑 일곱 간지다. 후천팔괘에 중궁(5)을 더한 구궁과 육십갑자의 배속 관계에서 도출된다는 연구가 있으며(SJ-P23 초록), 甲子부터 차례로 구궁 1~9에 놓을 때 중궁에 드는 간지가 이 일곱이다. 네 기둥 어디에 있어도 본다. 『삼명통회』의 \"白虎煞\"은 재살의 별칭이거나 오행 태신(胎神)을 가리키는 다른 개념이다.",
      "rows": [
        {
          "stem": "甲",
          "branch": "辰"
        },
        {
          "stem": "乙",
          "branch": "未"
        },
        {
          "stem": "丙",
          "branch": "戌"
        },
        {
          "stem": "丁",
          "branch": "丑"
        },
        {
          "stem": "戊",
          "branch": "辰"
        },
        {
          "stem": "壬",
          "branch": "戌"
        },
        {
          "stem": "癸",
          "branch": "丑"
        }
      ],
      "sources": [
        {
          "id": "SJ-P23",
          "locator": "초록 (구궁과 육십갑자의 배속 관계에서 도출)"
        },
        {
          "id": "SJ-L06",
          "note": "甲辰·戊辰·丙戌·丁丑 \"등\"으로 일부만 나열"
        }
      ],
      "references": [
        {
          "id": "SJ-B19"
        },
        {
          "id": "SJ-P31"
        }
      ],
      "note": "일곱 간지 전체를 나열한 확인 가능한 자료는 아직 카페 글·계산기 사이트뿐이다. SJ-P23 본문이나 『사주첩경』(SJ-B19)을 확보하면 다시 확인한다."
    },
    {
      "kind": "table",
      "id": "sinsal-by-three-combination",
      "variant": "default",
      "title": "삼합 기준 신살 (역마·도화·화개)",
      "description": "기준 지지(기본 일지, 병기 연지)가 속한 삼합 국에서 찾는다. 역마는 삼합 생지를 충하는 지지, 도화(함지)는 그 오행이 목욕하는 지지(\"五行沐浴之地名咸池\"), 화개는 삼합의 묘지(고)다(\"三合底處得庫謂之華葢\"). 셋 모두 삼합 오행의 12운성과 연관되어 역마는 병(病), 도화는 목욕, 화개는 묘 자리에 놓인다. element는 삼합 국의 오행(branch-three-combinations).",
      "rows": [
        {
          "element": "wood",
          "yeokma": "巳",
          "dohwa": "子",
          "hwagae": "未"
        },
        {
          "element": "fire",
          "yeokma": "申",
          "dohwa": "卯",
          "hwagae": "戌"
        },
        {
          "element": "metal",
          "yeokma": "亥",
          "dohwa": "午",
          "hwagae": "丑"
        },
        {
          "element": "water",
          "yeokma": "寅",
          "dohwa": "酉",
          "hwagae": "辰"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論驛馬」(申子辰人馬在寅 등), 卷二 「論咸池」, 卷二 「論將星華葢」"
        },
        {
          "id": "SJ-P23",
          "locator": "초록 (삼합과 십이운성의 관계에서 도출)"
        },
        {
          "id": "SJ-P07",
          "locator": "p.65 (寅申巳亥조 역마, 子午卯酉조 도화, 辰戌丑未조 화개)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal-cheondeok",
      "variant": "default",
      "title": "천덕귀인",
      "description": "태어난 달의 지지(월지)로 찾는다. 寅월 丁, 卯월 申, 辰월 壬, 巳월 辛, 午월 亥, 未월 甲, 申월 癸, 酉월 寅, 戌월 丙, 亥월 乙, 子월 巳, 丑월 庚이며, 子卯午酉월은 천간 대신 지지(괘의 坤·乾·艮·巽 자리)다. 월별 표는 DV-D17 한 곳에만 있다(근거 한 곳). 『삼명통회』 「論天月德」은 월별 표 없이 원리만 적었고, 天德合 문장(정월 丁, 2월 坤, 3월 壬, 4월 辛)이 앞 넉 달을 맞춰 준다.",
      "rows": [
        {
          "monthBranch": "寅",
          "stem": "丁"
        },
        {
          "monthBranch": "卯",
          "branch": "申"
        },
        {
          "monthBranch": "辰",
          "stem": "壬"
        },
        {
          "monthBranch": "巳",
          "stem": "辛"
        },
        {
          "monthBranch": "午",
          "branch": "亥"
        },
        {
          "monthBranch": "未",
          "stem": "甲"
        },
        {
          "monthBranch": "申",
          "stem": "癸"
        },
        {
          "monthBranch": "酉",
          "branch": "寅"
        },
        {
          "monthBranch": "戌",
          "stem": "丙"
        },
        {
          "monthBranch": "亥",
          "stem": "乙"
        },
        {
          "monthBranch": "子",
          "branch": "巳"
        },
        {
          "monthBranch": "丑",
          "stem": "庚"
        }
      ],
      "sources": [
        {
          "id": "DV-D17",
          "locator": "src/pysaju/constants.py (『오행정기』 권13 인용)"
        }
      ],
      "references": [
        {
          "id": "DV-D29"
        }
      ]
    },
    {
      "kind": "table",
      "id": "sinsal-cheoneul-gwiin",
      "variant": "default",
      "title": "천을귀인",
      "description": "천간마다 귀인 지지가 둘이다(甲戊庚 丑未, 乙己 子申, 丙丁 亥酉, 辛 寅午, 壬癸 卯巳). 『삼명통회』는 구결 \"甲戊庚牛羊 … 六辛逢馬虎\"를 들고, 先天坤의 子에서 시작하는 양귀(陽貴)와 後天坤의 申에서 시작하는 음귀(陰貴)로 나누어 설명한다. 이 서비스는 두 지지를 모두 표시한다. 양귀·음귀를 낮·밤이나 동지·하지로 나누어 하나만 쓰는 설도 소개되어 있다. 선후천팔괘와 천간합의 관계에서 도출된다는 연구가 있다.",
      "rows": [
        {
          "stem": "甲",
          "yangBranch": "未",
          "yinBranch": "丑"
        },
        {
          "stem": "乙",
          "yangBranch": "申",
          "yinBranch": "子"
        },
        {
          "stem": "丙",
          "yangBranch": "酉",
          "yinBranch": "亥"
        },
        {
          "stem": "丁",
          "yangBranch": "亥",
          "yinBranch": "酉"
        },
        {
          "stem": "戊",
          "yangBranch": "丑",
          "yinBranch": "未"
        },
        {
          "stem": "己",
          "yangBranch": "子",
          "yinBranch": "申"
        },
        {
          "stem": "庚",
          "yangBranch": "丑",
          "yinBranch": "未",
          "note": "庚을 寅午(馬虎)로 보는 구현(DV-D17 옵션)이 있으나 그 근거 문헌은 확인하지 못했다. 『삼명통회』 구결은 \"甲戊庚牛羊\"이다."
        },
        {
          "stem": "辛",
          "yangBranch": "寅",
          "yinBranch": "午"
        },
        {
          "stem": "壬",
          "yangBranch": "卯",
          "yinBranch": "巳"
        },
        {
          "stem": "癸",
          "yangBranch": "巳",
          "yinBranch": "卯",
          "note": "『삼명통회』 원문의 癸 음귀 부분은 판독되지 않는 글자가 있어 확인하지 못했다. 짝은 壬과 같은 卯巳이다."
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論天乙貴人」 (구결, 陽貴·陰貴, 晝夜貴 이설)"
        },
        {
          "id": "SJ-P23",
          "locator": "초록 (선후천팔괘와 천간합에서 도출)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal-eumchak-yangcha",
      "variant": "default",
      "title": "음착양차",
      "description": "일주로 본다. 『삼명통회』 「總論諸神煞」의 陰陽差錯煞 열두 날이다. 산출표 근거가 한 곳뿐이다. SJ-P07은 子午卯酉조의 신살로 이름만 든다.",
      "rows": [
        {
          "stem": "丙",
          "branch": "子"
        },
        {
          "stem": "丁",
          "branch": "丑"
        },
        {
          "stem": "戊",
          "branch": "寅"
        },
        {
          "stem": "辛",
          "branch": "卯"
        },
        {
          "stem": "壬",
          "branch": "辰"
        },
        {
          "stem": "癸",
          "branch": "巳"
        },
        {
          "stem": "丙",
          "branch": "午"
        },
        {
          "stem": "丁",
          "branch": "未"
        },
        {
          "stem": "戊",
          "branch": "申"
        },
        {
          "stem": "辛",
          "branch": "酉"
        },
        {
          "stem": "壬",
          "branch": "戌"
        },
        {
          "stem": "癸",
          "branch": "亥"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「總論諸神煞」 (陰陽差錯煞)"
        }
      ],
      "references": [
        {
          "id": "SJ-P07"
        }
      ]
    },
    {
      "kind": "table",
      "id": "sinsal-geumyeo",
      "variant": "default",
      "title": "금여록",
      "description": "기준 천간(기본 일간, 병기 연간)으로 찾는다. 건록에서 두 자리 뒤 지지다(\"金輿常居禄前二辰\").",
      "rows": [
        {
          "stem": "甲",
          "branch": "辰"
        },
        {
          "stem": "乙",
          "branch": "巳"
        },
        {
          "stem": "丙",
          "branch": "未"
        },
        {
          "stem": "丁",
          "branch": "申"
        },
        {
          "stem": "戊",
          "branch": "未"
        },
        {
          "stem": "己",
          "branch": "申"
        },
        {
          "stem": "庚",
          "branch": "戌"
        },
        {
          "stem": "辛",
          "branch": "亥"
        },
        {
          "stem": "壬",
          "branch": "丑"
        },
        {
          "stem": "癸",
          "branch": "寅"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論金輿」"
        },
        {
          "id": "DV-D17",
          "locator": "src/pysaju/constants.py"
        }
      ],
      "references": [
        {
          "id": "SJ-P32"
        }
      ]
    },
    {
      "kind": "table",
      "id": "sinsal-goegang",
      "variant": "default",
      "title": "괴강",
      "description": "괴강은 庚辰·壬辰·戊戌·庚戌 네 일주다(\"此格有四日庚辰壬辰戊戌庚戌\", \"壬辰庚戌與庚辰戊戌魁罡四座神\"). 辰은 천강(天罡), 戌은 하괴(河魁)로 음양이 끊어지는 자리라 그렇게 부르며, 천간의 으뜸인 甲은 뺀다. 壬戌·戊辰을 넣어 5~6일주로 보는 설도 있으나 문헌 근거를 확인하지 못했고, 『삼명통회』는 壬戌·戊辰을 괴강이 아니라 일덕(日德)에 넣는다.",
      "rows": [
        {
          "stem": "庚",
          "branch": "辰"
        },
        {
          "stem": "壬",
          "branch": "辰"
        },
        {
          "stem": "戊",
          "branch": "戌"
        },
        {
          "stem": "庚",
          "branch": "戌"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷六 「魁罡」, 「日德」"
        },
        {
          "id": "SJ-L06"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal-gojin-gwasuk",
      "variant": "default",
      "title": "고진·과숙",
      "description": "기준 지지(기본 일지, 병기 연지)가 속한 방합에서 찾는다. 방합 다음 지지가 고진(孤辰), 방합 앞 지지가 과숙(寡宿)이다(亥子丑은 \"进前一辰见寅为孤, 退后一辰见戌为寡\"). 고법은 연지, 신법은 일지를 기준으로 본다(SJ-P07). element는 방합의 오행(branch-directional-combinations).",
      "rows": [
        {
          "element": "wood",
          "gojin": "巳",
          "gwasuk": "丑"
        },
        {
          "element": "fire",
          "gojin": "申",
          "gwasuk": "辰"
        },
        {
          "element": "metal",
          "gojin": "亥",
          "gwasuk": "未"
        },
        {
          "element": "water",
          "gojin": "寅",
          "gwasuk": "戌"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論孤辰寡宿」"
        },
        {
          "id": "SJ-B35",
          "locator": "1권 고신과숙 (연지 또는 월지 기준)"
        },
        {
          "id": "SJ-P07",
          "locator": "p.70 (연지 → 일지)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal-gwimungwan",
      "variant": "default",
      "title": "귀문관",
      "description": "기준 지지(기본 일지, 병기 연지)와 짝이 되는 지지다. 원진(branch-wonjin)과 네 쌍(丑午·卯申·辰亥·巳戌)이 같고 子酉·寅未 두 쌍만 다르다. 산출표 근거가 SJ-B35 한 곳뿐이다. 『삼명통회』 卷一~九와 DV-D17에서는 찾지 못했다.",
      "rows": [
        {
          "pair": [
            "子",
            "酉"
          ]
        },
        {
          "pair": [
            "丑",
            "午"
          ]
        },
        {
          "pair": [
            "寅",
            "未"
          ]
        },
        {
          "pair": [
            "卯",
            "申"
          ]
        },
        {
          "pair": [
            "辰",
            "亥"
          ]
        },
        {
          "pair": [
            "巳",
            "戌"
          ]
        }
      ],
      "sources": [
        {
          "id": "SJ-B35",
          "locator": "11권 귀문관 (연지 또는 일지 기준)"
        }
      ],
      "references": [
        {
          "id": "SJ-P32"
        }
      ]
    },
    {
      "kind": "table",
      "id": "sinsal-munchang",
      "variant": "default",
      "title": "문창귀인",
      "description": "기준 천간(기본 일간, 병기 연간)으로 찾는다. 천간의 건록에서 세 자리 뒤 지지이며, 식신의 건록과 같다. 다른 견해: DV-D17의 기본값은 『성학대성』(\"獨辛不以生而以戌為文昌\")을 따라 辛을 戌로 본다. 『삼명통회』 卷三 「論太極貴」의 문창 구결은 이와 다른 표다.",
      "rows": [
        {
          "stem": "甲",
          "branch": "巳"
        },
        {
          "stem": "乙",
          "branch": "午"
        },
        {
          "stem": "丙",
          "branch": "申"
        },
        {
          "stem": "丁",
          "branch": "酉"
        },
        {
          "stem": "戊",
          "branch": "申"
        },
        {
          "stem": "己",
          "branch": "酉"
        },
        {
          "stem": "庚",
          "branch": "亥"
        },
        {
          "stem": "辛",
          "branch": "子",
          "note": "『성학대성』을 따르는 DV-D17 기본값은 戌"
        },
        {
          "stem": "壬",
          "branch": "寅"
        },
        {
          "stem": "癸",
          "branch": "卯"
        }
      ],
      "sources": [
        {
          "id": "DV-D18",
          "locator": "SinSal.kt (문창귀인)"
        },
        {
          "id": "DV-D17",
          "locator": "src/pysaju/constants.py (辛 子 선택값, 기본값 戌)"
        }
      ],
      "references": [
        {
          "id": "DV-D29"
        },
        {
          "id": "SJ-P32"
        }
      ]
    },
    {
      "kind": "table",
      "id": "sinsal-sibak-daepae",
      "variant": "default",
      "title": "십악대패",
      "description": "일주로 본다. 『삼명통회』 「論十惡大敗」의 규칙은 일간의 녹(건록)이 그 일주가 속한 순(旬)의 공망에 드는 날이다(\"六甲旬中十个日值禄人空亡\"). 이 규칙에 맞는 날은 천간마다 하나씩 모두 열 날이다. ⚠️ 원문 목록은 己丑 대신 乙丑을 적었다. 乙丑은 규칙에 맞지 않고(乙의 녹 卯는 甲子旬 공망 戌亥가 아니다), 己丑은 맞는다(己의 녹 午가 甲申旬 공망 午未에 든다). 그래서 규칙이 가리키는 己丑을 쓰고 원문 표기와 다름을 적어 둔다. 산출표 근거가 한 곳뿐이다. SJ-B35 5권의 대패는 생년 천간과 생월로 보는 다른 표다.",
      "rows": [
        {
          "stem": "甲",
          "branch": "辰"
        },
        {
          "stem": "乙",
          "branch": "巳"
        },
        {
          "stem": "丙",
          "branch": "申"
        },
        {
          "stem": "丁",
          "branch": "亥"
        },
        {
          "stem": "戊",
          "branch": "戌"
        },
        {
          "stem": "己",
          "branch": "丑",
          "note": "원문 목록은 乙丑. 같은 단락의 규칙(녹이 공망에 든 날)을 따라 己丑으로 적는다"
        },
        {
          "stem": "庚",
          "branch": "辰"
        },
        {
          "stem": "辛",
          "branch": "巳"
        },
        {
          "stem": "壬",
          "branch": "申"
        },
        {
          "stem": "癸",
          "branch": "亥"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論十惡大敗」"
        }
      ],
      "references": [
        {
          "id": "SJ-P23"
        }
      ]
    },
    {
      "kind": "table",
      "id": "sinsal-twelve-spirits",
      "variant": "default",
      "title": "12신살",
      "description": "기준 지지(기본 일지, 병기 연지)가 속한 삼합 국에서 찾는다. 삼합 묘지(화개) 다음 지지에서 겁살로 시작해 재살·천살·지살·년살·월살·망신·장성·반안·역마·육해·화개 순으로 한 칸씩 간다. 장성은 삼합의 가운데(왕지), 재살은 장성을 충하는 지지, 년살은 도화(함지)와 같은 자리다. 역마·도화·화개는 1군(sinsal-by-three-combination)과 같다. 고법은 연지 삼합으로, 신법은 네 지지로 본다(SJ-P07). 『삼명통회』 卷三 「論月煞」의 月煞은 태어난 달의 삼합으로 보는 다른 개념이다. element는 삼합 국의 오행(branch-three-combinations).",
      "rows": [
        {
          "element": "wood",
          "geopsal": "申",
          "jaesal": "酉",
          "cheonsal": "戌",
          "jisal": "亥",
          "nyeonsal": "子",
          "wolsal": "丑",
          "mangsin": "寅",
          "jangseong": "卯",
          "banan": "辰",
          "yeokma": "巳",
          "yukhae": "午",
          "hwagae": "未"
        },
        {
          "element": "fire",
          "geopsal": "亥",
          "jaesal": "子",
          "cheonsal": "丑",
          "jisal": "寅",
          "nyeonsal": "卯",
          "wolsal": "辰",
          "mangsin": "巳",
          "jangseong": "午",
          "banan": "未",
          "yeokma": "申",
          "yukhae": "酉",
          "hwagae": "戌"
        },
        {
          "element": "metal",
          "geopsal": "寅",
          "jaesal": "卯",
          "cheonsal": "辰",
          "jisal": "巳",
          "nyeonsal": "午",
          "wolsal": "未",
          "mangsin": "申",
          "jangseong": "酉",
          "banan": "戌",
          "yeokma": "亥",
          "yukhae": "子",
          "hwagae": "丑"
        },
        {
          "element": "water",
          "geopsal": "巳",
          "jaesal": "午",
          "cheonsal": "未",
          "jisal": "申",
          "nyeonsal": "酉",
          "wolsal": "戌",
          "mangsin": "亥",
          "jangseong": "子",
          "banan": "丑",
          "yeokma": "寅",
          "yukhae": "卯",
          "hwagae": "辰"
        }
      ],
      "sources": [
        {
          "id": "SJ-B35",
          "locator": "1권 12신살 조견표 (연지 기준)"
        },
        {
          "id": "DV-D17",
          "locator": "src/pysaju/features/twelve_spirits.py (격치총서 「馬前神殺」 순서)"
        },
        {
          "id": "DV-D29",
          "locator": "卷三 「論劫煞亡神」(申子辰以巳為劫煞, 以亥為亡神), 卷三 「論灾煞」, 卷二 「論將星華葢」(三合中位)"
        },
        {
          "id": "SJ-P07",
          "locator": "p.70 (고법 연지 삼합 → 신법 네 지지)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal-woldeok",
      "variant": "default",
      "title": "월덕귀인",
      "description": "월지가 속한 삼합 국에서 찾는다: 申子辰 壬, 亥卯未 甲, 寅午戌 丙, 巳酉丑 庚. 모두 그 국 오행의 양간이다. 『삼명통회』 「論天月德」의 입원(入垣) 구절은 壬·甲·丙·庚인데, 같은 단락의 요약 문장은 \"壬甲丙癸\"라 적어 맞지 않는다. 입원 구절과 DV-D17을 따른다. element는 삼합 국의 오행(branch-three-combinations).",
      "rows": [
        {
          "element": "wood",
          "stem": "甲"
        },
        {
          "element": "fire",
          "stem": "丙"
        },
        {
          "element": "metal",
          "stem": "庚"
        },
        {
          "element": "water",
          "stem": "壬"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論天月德」 (申子辰会酉出，庚入垣于壬 등)"
        },
        {
          "id": "DV-D17",
          "locator": "src/pysaju/constants.py"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal-yangin",
      "variant": "all-stems",
      "title": "양인 (음간 포함)",
      "description": "음간에도 녹 바로 다음 지지에 양인을 둔다. 『삼명통회』 「論羊刃」은 卯를 甲, 辰을 乙, 午를 丙, 未를 丁, 酉를 庚, 戌을 辛, 子를 壬, 丑을 癸의 정위(正位)라 했다.",
      "rows": [
        {
          "stem": "甲",
          "branch": "卯"
        },
        {
          "stem": "乙",
          "branch": "辰"
        },
        {
          "stem": "丙",
          "branch": "午"
        },
        {
          "stem": "丁",
          "branch": "未"
        },
        {
          "stem": "戊",
          "branch": "午"
        },
        {
          "stem": "己",
          "branch": "未",
          "note": "원문에 己의 정위가 따로 없어 \"祿前一辰\"(己의 녹 午의 다음 지지)으로 정했다."
        },
        {
          "stem": "庚",
          "branch": "酉"
        },
        {
          "stem": "辛",
          "branch": "戌"
        },
        {
          "stem": "壬",
          "branch": "子"
        },
        {
          "stem": "癸",
          "branch": "丑"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論羊刃」 (正位, 祿前一辰), 「論十干祿」 (戊午伏羊刃)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal-yangin",
      "variant": "yang-stems",
      "title": "양인 (양간만)",
      "description": "양인은 녹(건록) 바로 다음 지지에 있다(\"羊刃常居祿前一辰\"). 양간에서는 12운성의 제왕 자리와 같다. 『삼명통회』가 전하는 자평의 설은 다섯 양간에만 양인이 있고 음간에는 없다고 한다(\"陽干有刃 陰干無刃\").",
      "rows": [
        {
          "stem": "甲",
          "branch": "卯"
        },
        {
          "stem": "丙",
          "branch": "午"
        },
        {
          "stem": "戊",
          "branch": "午"
        },
        {
          "stem": "庚",
          "branch": "酉"
        },
        {
          "stem": "壬",
          "branch": "子"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷三 「論羊刃」 (祿前一辰, 子平 설, 正位), 「論十干祿」 (戊午伏羊刃)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "sinsal",
      "variant": "default",
      "title": "신살 정의 (1군·2군)",
      "description": "원국 참고 정보로 표시하는 신살. 1군 8종은 기본으로, 2군 18종은 전문가 모드 \"전체 신살\"에서만 보인다(Q6). 2군 가운데 산출표 근거가 한 곳뿐인 신살은 singleSource로 표시한다. 기준은 일간·일지를 기본으로 하고 연간·연지를 병기한다(Q6). 고법은 천을귀인을 연간, 12신살을 연지 삼합으로 보았고 신법에서 일간·일지로 옮겨 갔다. 『연해자평』·『명리정종』·『삼명통회』는 신살을 긍정했고 『명리약언』·『자평진전』·『적천수천미』는 부정했으므로, 신살은 핵심 해석과 분리된 보조 지표로만 쓴다. 길흉 분류의 mixed는 조건에 따라 길흉이 갈리거나 문헌끼리 분류가 다른 경우다.",
      "rows": [
        {
          "id": "cheoneul-gwiin",
          "group": 1,
          "korean": "천을귀인",
          "hanja": "天乙貴人",
          "nature": "auspicious",
          "basis": "day-stem",
          "alternateBasis": "year-stem",
          "table": "sinsal-cheoneul-gwiin",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論天乙貴人」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.69 (길신류), p.70 (연간 → 일간)"
            }
          ],
          "note": "『삼명통회』: 명리에서 가장 길한 신(三命中最吉之神). 공망·사절이면 힘을 잃는다."
        },
        {
          "id": "yeokma",
          "group": 1,
          "korean": "역마",
          "hanja": "驛馬",
          "nature": "mixed",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-by-three-combination",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論驛馬」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "note": "『삼명통회』는 기쁜 일을 일으키는 신(喜慶之神)이라 하되 사절·충이면 떠돌게 된다고 했다. SJ-P07은 寅申巳亥조의 길신으로, SJ-P23은 흔한 흉살로 꼽았다."
        },
        {
          "id": "dohwa",
          "group": 1,
          "korean": "도화(함지)",
          "hanja": "桃花·咸池",
          "nature": "inauspicious",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-by-three-combination",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷二 「論咸池」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65, p.70"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "note": "『삼명통회』: 일명 패신·도화살, 길한 징조가 아니다(非為吉兆). 현대에는 일지를 기준으로 다른 지지의 도화를 찾는다(SJ-P07 p.70)."
        },
        {
          "id": "hwagae",
          "group": 1,
          "korean": "화개",
          "hanja": "華蓋",
          "nature": "mixed",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-by-three-combination",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷二 「論將星華葢」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "note": "『삼명통회』는 외로움·승도(孤寡·僧道)와 맑고 귀함(清貴)·술예를 함께 들어 조건에 따라 나누었다."
        },
        {
          "id": "yangin",
          "group": 1,
          "korean": "양인",
          "hanja": "羊刃",
          "nature": "mixed",
          "basis": "day-stem",
          "table": "sinsal-yangin",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論羊刃」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65, p.68"
            }
          ],
          "note": "『삼명통회』는 녹이 지나쳐 생긴 날(刃)로 다치게 하는 기운이라 하면서도, 관인이 도우면 길하다고 했다."
        },
        {
          "id": "goegang",
          "group": 1,
          "korean": "괴강",
          "hanja": "魁罡",
          "nature": "mixed",
          "basis": "day-pillar",
          "table": "sinsal-goegang",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷六 「魁罡」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68~69"
            }
          ],
          "note": "SJ-P07은 흉살류로 분류했다. 『삼명통회』는 괴강일이 신왕하면 크게 귀하고, 재관을 보거나 형충이 겹치면 흉하다고 했다."
        },
        {
          "id": "baekho",
          "group": 1,
          "korean": "백호",
          "hanja": "白虎",
          "nature": "inauspicious",
          "basis": "each-pillar",
          "table": "sinsal-baekho",
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.65"
            },
            {
              "id": "SJ-L06"
            }
          ],
          "references": [
            {
              "id": "SJ-P31"
            },
            {
              "id": "SJ-P32"
            }
          ],
          "note": "辰戌丑未조의 신살로, 흉살로 분류된다."
        },
        {
          "id": "wonjin",
          "group": 1,
          "korean": "원진",
          "hanja": "怨嗔·元辰",
          "nature": "inauspicious",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "branch-wonjin",
          "sources": [
            {
              "id": "SJ-P38",
              "locator": "p.145~147"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "note": "민간에서는 띠(연지) 궁합으로 많이 보지만, 일지의 원진이 더 영향이 크다고 유추하는 연구가 있다(SJ-P38 p.147)."
        },
        {
          "id": "geopsal",
          "group": 2,
          "korean": "겁살",
          "hanja": "劫煞",
          "nature": "inauspicious",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論劫煞亡神」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "references": [
            {
              "id": "SJ-P32"
            }
          ],
          "note": "12신살의 첫째 자리(삼합 오행의 절지). SJ-P07은 寅申巳亥조에 넣었다."
        },
        {
          "id": "jaesal",
          "group": 2,
          "korean": "재살",
          "hanja": "災煞",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論灾煞」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "note": "장성을 충하는 자리. SJ-P07은 子午卯酉조에 넣었다."
        },
        {
          "id": "cheonsal",
          "group": 2,
          "korean": "천살",
          "hanja": "天煞",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "SJ-B35",
              "locator": "1권 12신살 조견표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "note": "SJ-P07은 辰戌丑未조에 넣었다. 『삼명통회』 卷一~九에서는 찾지 못했다."
        },
        {
          "id": "jisal",
          "group": 2,
          "korean": "지살",
          "hanja": "地煞",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "SJ-B35",
              "locator": "1권 12신살 조견표"
            },
            {
              "id": "DV-D17",
              "locator": "twelve_spirits.py"
            }
          ],
          "note": "삼합의 생지 자리. 『삼명통회』 卷一~九에서는 찾지 못했다."
        },
        {
          "id": "wolsal",
          "group": 2,
          "korean": "월살",
          "hanja": "月煞",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "SJ-B35",
              "locator": "1권 12신살 조견표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "note": "SJ-P07은 辰戌丑未조에 넣었다. 『삼명통회』의 月煞(생월 삼합 기준)과는 다른 개념이다."
        },
        {
          "id": "mangsin",
          "group": 2,
          "korean": "망신",
          "hanja": "亡神",
          "nature": "inauspicious",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論劫煞亡神」"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "references": [
            {
              "id": "SJ-P32"
            }
          ],
          "note": "SJ-P23은 흔히 꼽는 흉살의 하나로 들었고, SJ-P07은 寅申巳亥조에 넣었다."
        },
        {
          "id": "jangseong",
          "group": 2,
          "korean": "장성",
          "hanja": "將星",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷二 「論將星華葢」"
            },
            {
              "id": "SJ-B35",
              "locator": "1권 12신살 조견표"
            }
          ],
          "note": "삼합의 가운데(왕지) 자리(\"以三合中位\")."
        },
        {
          "id": "banan",
          "group": 2,
          "korean": "반안",
          "hanja": "攀鞍",
          "nature": "auspicious",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "SJ-B35",
              "locator": "1권 12신살 조견표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "references": [
            {
              "id": "SJ-P32"
            }
          ],
          "note": "SJ-P32는 길신으로 분류했다. SJ-P07은 辰戌丑未조에 넣었다."
        },
        {
          "id": "yukhae",
          "group": 2,
          "korean": "육해",
          "hanja": "六害",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-twelve-spirits",
          "sources": [
            {
              "id": "SJ-B35",
              "locator": "1권 12신살 조견표"
            },
            {
              "id": "DV-D17",
              "locator": "twelve_spirits.py"
            }
          ],
          "note": "12신살의 열한째 자리. 지지 관계의 해(branch-harms)와는 다른 것이다."
        },
        {
          "id": "cheondeok-gwiin",
          "group": 2,
          "korean": "천덕귀인",
          "hanja": "天德貴人",
          "nature": "auspicious",
          "basis": "month-branch",
          "table": "sinsal-cheondeok",
          "singleSource": true,
          "sources": [
            {
              "id": "DV-D17",
              "locator": "constants.py"
            },
            {
              "id": "DV-D29",
              "locator": "卷三 「論天月德」"
            }
          ],
          "note": "『삼명통회』는 천덕을 흉을 돌려 선으로 만드는 자리(能回凶作善)라 했다. 월별 표는 한 곳(DV-D17)에만 있다."
        },
        {
          "id": "woldeok-gwiin",
          "group": 2,
          "korean": "월덕귀인",
          "hanja": "月德貴人",
          "nature": "auspicious",
          "basis": "month-branch",
          "table": "sinsal-woldeok",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論天月德」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "note": "천덕과 함께 천월이덕(天月二德)이라 부른다. 서자평이 고른 신살에 들어 있다(SJ-P07)."
        },
        {
          "id": "gojin",
          "group": 2,
          "korean": "고진",
          "hanja": "孤辰",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-gojin-gwasuk",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論孤辰寡宿」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68, p.70"
            }
          ],
          "note": "방합 다음 지지. 서자평이 고른 신살에 들어 있다(SJ-P07)."
        },
        {
          "id": "gwasuk",
          "group": 2,
          "korean": "과숙",
          "hanja": "寡宿",
          "nature": "unclassified",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-gojin-gwasuk",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論孤辰寡宿」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68, p.70"
            }
          ],
          "note": "방합 앞 지지. 서자평이 고른 신살에 들어 있다(SJ-P07)."
        },
        {
          "id": "munchang-gwiin",
          "group": 2,
          "korean": "문창귀인",
          "hanja": "文昌貴人",
          "nature": "auspicious",
          "basis": "day-stem",
          "alternateBasis": "year-stem",
          "table": "sinsal-munchang",
          "sources": [
            {
              "id": "DV-D18",
              "locator": "SinSal.kt"
            },
            {
              "id": "DV-D17",
              "locator": "constants.py"
            }
          ],
          "references": [
            {
              "id": "SJ-P32"
            }
          ],
          "note": "SJ-P32는 길신으로 분류했다. 辛의 자리는 子와 戌 두 견해가 있다."
        },
        {
          "id": "geumyeo",
          "group": 2,
          "korean": "금여록",
          "hanja": "金輿祿",
          "nature": "auspicious",
          "basis": "day-stem",
          "alternateBasis": "year-stem",
          "table": "sinsal-geumyeo",
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論金輿」"
            },
            {
              "id": "DV-D17",
              "locator": "constants.py"
            }
          ],
          "references": [
            {
              "id": "SJ-P32"
            }
          ],
          "note": "SJ-P32는 길신으로 분류했다."
        },
        {
          "id": "gwimungwan",
          "group": 2,
          "korean": "귀문관",
          "hanja": "鬼門關",
          "nature": "inauspicious",
          "basis": "day-branch",
          "alternateBasis": "year-branch",
          "table": "sinsal-gwimungwan",
          "singleSource": true,
          "sources": [
            {
              "id": "SJ-B35",
              "locator": "11권"
            }
          ],
          "references": [
            {
              "id": "SJ-P32"
            }
          ],
          "note": "SJ-P32는 흉살로 분류했다. 산출표 근거가 한 곳(SJ-B35)뿐이다."
        },
        {
          "id": "eumchak-yangcha",
          "group": 2,
          "korean": "음착양차",
          "hanja": "陰錯陽差",
          "nature": "inauspicious",
          "basis": "day-pillar",
          "table": "sinsal-eumchak-yangcha",
          "singleSource": true,
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「總論諸神煞」"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "note": "『삼명통회』는 陰陽差錯煞이라 불렀다. SJ-P07은 子午卯酉조에 넣었다. 산출표 근거가 한 곳뿐이다."
        },
        {
          "id": "sibak-daepae",
          "group": 2,
          "korean": "십악대패",
          "hanja": "十惡大敗",
          "nature": "inauspicious",
          "basis": "day-pillar",
          "table": "sinsal-sibak-daepae",
          "singleSource": true,
          "sources": [
            {
              "id": "DV-D29",
              "locator": "卷三 「論十惡大敗」"
            },
            {
              "id": "SJ-P23",
              "locator": "초록 (주요 신살)"
            }
          ],
          "note": "일간의 녹이 그 순의 공망에 드는 열 날. 산출표 근거가 한 곳뿐이고, 원문 목록의 乙丑을 규칙에 따라 己丑으로 적었다."
        }
      ],
      "sources": [
        {
          "id": "SJ-P07",
          "locator": "p.65 (지지 조별 대표 신살), p.68 (서자평의 신살), p.69~70 (길신류·흉살류, 고법→신법의 기준 변화)"
        },
        {
          "id": "SJ-P24",
          "locator": "초록 (고전별 입장, 보조 역할)"
        },
        {
          "id": "SJ-P23",
          "locator": "초록 (주요 신살과 도출 원리)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "solar-terms",
      "variant": "default",
      "title": "24절기",
      "description": "입춘(315°)부터 15°마다 하나씩. 절(節)은 그 달의 시작이고, 중기(中氣)는 앞 절기와 같은 달에 속한다. 사주의 연주는 입춘, 월주는 12절로 나눈다(PRD FR-CAL-05·06).",
      "rows": [
        {
          "order": 1,
          "id": "ipchun",
          "korean": "입춘",
          "hanja": "立春",
          "longitude": 315,
          "kind": "jeol",
          "monthBranch": "寅"
        },
        {
          "order": 2,
          "id": "usu",
          "korean": "우수",
          "hanja": "雨水",
          "longitude": 330,
          "kind": "junggi",
          "monthBranch": "寅"
        },
        {
          "order": 3,
          "id": "gyeongchip",
          "korean": "경칩",
          "hanja": "驚蟄",
          "longitude": 345,
          "kind": "jeol",
          "monthBranch": "卯"
        },
        {
          "order": 4,
          "id": "chunbun",
          "korean": "춘분",
          "hanja": "春分",
          "longitude": 0,
          "kind": "junggi",
          "monthBranch": "卯"
        },
        {
          "order": 5,
          "id": "cheongmyeong",
          "korean": "청명",
          "hanja": "淸明",
          "longitude": 15,
          "kind": "jeol",
          "monthBranch": "辰"
        },
        {
          "order": 6,
          "id": "gogu",
          "korean": "곡우",
          "hanja": "穀雨",
          "longitude": 30,
          "kind": "junggi",
          "monthBranch": "辰"
        },
        {
          "order": 7,
          "id": "ipha",
          "korean": "입하",
          "hanja": "立夏",
          "longitude": 45,
          "kind": "jeol",
          "monthBranch": "巳"
        },
        {
          "order": 8,
          "id": "soman",
          "korean": "소만",
          "hanja": "小滿",
          "longitude": 60,
          "kind": "junggi",
          "monthBranch": "巳"
        },
        {
          "order": 9,
          "id": "mangjong",
          "korean": "망종",
          "hanja": "芒種",
          "longitude": 75,
          "kind": "jeol",
          "monthBranch": "午"
        },
        {
          "order": 10,
          "id": "haji",
          "korean": "하지",
          "hanja": "夏至",
          "longitude": 90,
          "kind": "junggi",
          "monthBranch": "午"
        },
        {
          "order": 11,
          "id": "soseo",
          "korean": "소서",
          "hanja": "小暑",
          "longitude": 105,
          "kind": "jeol",
          "monthBranch": "未"
        },
        {
          "order": 12,
          "id": "daeseo",
          "korean": "대서",
          "hanja": "大暑",
          "longitude": 120,
          "kind": "junggi",
          "monthBranch": "未"
        },
        {
          "order": 13,
          "id": "ipchu",
          "korean": "입추",
          "hanja": "立秋",
          "longitude": 135,
          "kind": "jeol",
          "monthBranch": "申"
        },
        {
          "order": 14,
          "id": "cheoseo",
          "korean": "처서",
          "hanja": "處暑",
          "longitude": 150,
          "kind": "junggi",
          "monthBranch": "申"
        },
        {
          "order": 15,
          "id": "baengno",
          "korean": "백로",
          "hanja": "白露",
          "longitude": 165,
          "kind": "jeol",
          "monthBranch": "酉"
        },
        {
          "order": 16,
          "id": "chubun",
          "korean": "추분",
          "hanja": "秋分",
          "longitude": 180,
          "kind": "junggi",
          "monthBranch": "酉"
        },
        {
          "order": 17,
          "id": "hallo",
          "korean": "한로",
          "hanja": "寒露",
          "longitude": 195,
          "kind": "jeol",
          "monthBranch": "戌"
        },
        {
          "order": 18,
          "id": "sanggang",
          "korean": "상강",
          "hanja": "霜降",
          "longitude": 210,
          "kind": "junggi",
          "monthBranch": "戌"
        },
        {
          "order": 19,
          "id": "ipdong",
          "korean": "입동",
          "hanja": "立冬",
          "longitude": 225,
          "kind": "jeol",
          "monthBranch": "亥"
        },
        {
          "order": 20,
          "id": "soseol",
          "korean": "소설",
          "hanja": "小雪",
          "longitude": 240,
          "kind": "junggi",
          "monthBranch": "亥"
        },
        {
          "order": 21,
          "id": "daeseol",
          "korean": "대설",
          "hanja": "大雪",
          "longitude": 255,
          "kind": "jeol",
          "monthBranch": "子"
        },
        {
          "order": 22,
          "id": "dongji",
          "korean": "동지",
          "hanja": "冬至",
          "longitude": 270,
          "kind": "junggi",
          "monthBranch": "子"
        },
        {
          "order": 23,
          "id": "sohan",
          "korean": "소한",
          "hanja": "小寒",
          "longitude": 285,
          "kind": "jeol",
          "monthBranch": "丑"
        },
        {
          "order": 24,
          "id": "daehan",
          "korean": "대한",
          "hanja": "大寒",
          "longitude": 300,
          "kind": "junggi",
          "monthBranch": "丑"
        }
      ],
      "sources": [
        {
          "id": "CM-D05",
          "locator": "「24절기」 표, 「무중치윤법」 절의 《칠정산내편》 인용"
        },
        {
          "id": "DV-D02",
          "locator": "활용가이드 응답 예시 (경칩 345°, 춘분 0°)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "special-structures",
      "variant": "default",
      "title": "특수 구조 (판단 보류)",
      "description": "일반 억부로 보기 어려운 구조를 찾는 조건. 하나라도 맞으면 억부 용신 대신 판단 보류와 이유를 낸다 (v1은 특수격의 용신을 정하지 않는다). 돕는 힘 비율은 강약(T3.3)의 supportRatio, 십신 묶음 점수는 강약 기여 점수의 합이다. 투간은 연·월·시 천간(일간 제외), 지지 오행은 본기로 본다.",
      "rows": [
        {
          "id": "follow-weak",
          "rule": "follow-weak",
          "name": "从财·从官杀·从儿·从势",
          "maxSupportRatio": 0.2,
          "minDominantShare": 0.5,
          "quote": "日主孤立无气，无地人元，绝无一毫生扶之意，财官强甚，乃为真从也",
          "description": "일간을 돕는 힘이 2할 이하이고 비겁·인성에 녹왕·장생 뿌리가 없다. 빼는 힘 가운데 가장 센 묶음이 절반 이상이면 그 묶음을 따르고(종아·종재·종살), 아니면 셋이 함께 왕한 종세다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「从象」 原注 (真从)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「从象」 任氏曰 (从势: 日主无根，四柱财官食伤并旺)"
            }
          ]
        },
        {
          "id": "follow-child",
          "rule": "follow-child",
          "name": "从儿",
          "maxSupportRatio": 0.4,
          "minDominantShare": 0.75,
          "quote": "不论身强弱者，四柱虽有比劫仍去生助食伤也",
          "description": "식상이 빼는 힘의 4분의 3 이상이고 관성·인성이 없다. 일간을 돕는 힘이 4할 이하이면 비겁 뿌리가 있어도 식상을 생하므로 종아로 본다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「顺局」 原注 (只取我生者为儿)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「顺局」 任氏曰 (不论身强弱)"
            }
          ]
        },
        {
          "id": "follow-strong",
          "rule": "follow-strong",
          "name": "从旺·从强",
          "minSupportRatio": 0.85,
          "quote": "四柱皆比劫，无官杀之制，有印绶之生，旺之极者 / 四柱印绶重重，比劫叠叠，日主又当令。绝无一毫财星官杀之气",
          "description": "일간을 돕는 힘이 8.5할 이상이고 관성이 없다. 월지 본기가 인성이면 종강(印绶重重), 아니면 종왕(四柱皆比劫)이다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「从象」 任氏曰 (从旺, 从强)"
            }
          ]
        },
        {
          "id": "jeonwang-wood",
          "rule": "jeonwang",
          "name": "曲直",
          "element": "wood",
          "quote": "木日，或方或局全，不杂金为曲直",
          "description": "목 일간이 월지를 넣은 방·국을 갖추고, 천간·지지 본기에 금이 없다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十、形象」 任氏曰 (独象, 必要得时当令)"
            }
          ]
        },
        {
          "id": "jeonwang-fire",
          "rule": "jeonwang",
          "name": "炎上",
          "element": "fire",
          "quote": "不杂水为炎上",
          "description": "화 일간이 월지를 넣은 방·국을 갖추고, 천간·지지 본기에 수가 없다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十、形象」 任氏曰 (独象, 必要得时当令)"
            }
          ]
        },
        {
          "id": "jeonwang-earth",
          "rule": "jeonwang",
          "name": "稼穑",
          "element": "earth",
          "allBranches": [
            "辰",
            "戌",
            "丑",
            "未"
          ],
          "quote": "土日，四库皆全，不杂木为稼穑",
          "description": "토 일간이 辰戌丑未를 모두 갖추고, 천간·지지 본기에 목이 없다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十、形象」 任氏曰 (独象)"
            }
          ]
        },
        {
          "id": "jeonwang-metal",
          "rule": "jeonwang",
          "name": "从革",
          "element": "metal",
          "quote": "不杂火为从革",
          "description": "금 일간이 월지를 넣은 방·국을 갖추고, 천간·지지 본기에 화가 없다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十、形象」 任氏曰 (独象, 必要得时当令)"
            }
          ]
        },
        {
          "id": "jeonwang-water",
          "rule": "jeonwang",
          "name": "润下",
          "element": "water",
          "quote": "不杂土为润下",
          "description": "수 일간이 월지를 넣은 방·국을 갖추고, 천간·지지 본기에 토가 없다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「十、形象」 任氏曰 (独象, 必要得时当令)"
            }
          ]
        },
        {
          "id": "hwagi-earth",
          "rule": "hwagi",
          "name": "甲己化土",
          "element": "earth",
          "stems": [
            "甲",
            "己"
          ],
          "months": [
            "辰",
            "戌",
            "丑",
            "未"
          ],
          "notStrong": true,
          "quote": "甲日主生于四季，单遇一位己土，在月时上合",
          "description": "甲·己 일간이 월간이나 시간의 합신 하나와 합하고, 辰戌丑未월에 났으며, 신강하지 않다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「化象」 原注 (化得真)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「假化」 原注 (日主孤弱而遇合神真)"
            }
          ]
        },
        {
          "id": "hwagi-metal",
          "rule": "hwagi",
          "name": "乙庚化金",
          "element": "metal",
          "stems": [
            "乙",
            "庚"
          ],
          "months": [
            "申",
            "酉",
            "戌"
          ],
          "notStrong": true,
          "quote": "乙庚生于秋月…独自相合",
          "description": "乙·庚 일간이 월간이나 시간의 합신 하나와 합하고, 申酉戌월에 났으며, 신강하지 않다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「化象」 原注 (化得真)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「假化」 原注 (日主孤弱而遇合神真)"
            }
          ]
        },
        {
          "id": "hwagi-water",
          "rule": "hwagi",
          "name": "丙辛化水",
          "element": "water",
          "stems": [
            "丙",
            "辛"
          ],
          "months": [
            "亥",
            "子",
            "丑"
          ],
          "notStrong": true,
          "quote": "丙辛生于冬月…独自相合",
          "description": "丙·辛 일간이 월간이나 시간의 합신 하나와 합하고, 亥子丑월에 났으며, 신강하지 않다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「化象」 原注 (化得真)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「假化」 原注 (日主孤弱而遇合神真)"
            }
          ]
        },
        {
          "id": "hwagi-wood",
          "rule": "hwagi",
          "name": "丁壬化木",
          "element": "wood",
          "stems": [
            "丁",
            "壬"
          ],
          "months": [
            "寅",
            "卯",
            "辰"
          ],
          "notStrong": true,
          "quote": "丁壬生于春月…独自相合",
          "description": "丁·壬 일간이 월간이나 시간의 합신 하나와 합하고, 寅卯辰월에 났으며, 신강하지 않다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「化象」 原注 (化得真)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「假化」 原注 (日主孤弱而遇合神真)"
            }
          ]
        },
        {
          "id": "hwagi-fire",
          "rule": "hwagi",
          "name": "戊癸化火",
          "element": "fire",
          "stems": [
            "戊",
            "癸"
          ],
          "months": [
            "巳",
            "午",
            "未"
          ],
          "notStrong": true,
          "quote": "戊癸生于夏月…独自相合",
          "description": "戊·癸 일간이 월간이나 시간의 합신 하나와 합하고, 巳午未월에 났으며, 신강하지 않다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "六亲论 「化象」 原注 (化得真)"
            },
            {
              "id": "DV-D33",
              "locator": "六亲论 「假化」 原注 (日主孤弱而遇合神真)"
            }
          ]
        },
        {
          "id": "hwagi-fire-revealed",
          "rule": "hwagi",
          "name": "戊癸化火",
          "element": "fire",
          "stems": [
            "戊",
            "癸"
          ],
          "revealedAny": [
            "丙",
            "丁"
          ],
          "quote": "凡戊癸得丙丁透者，不论衰旺，秋冬皆能化火",
          "description": "戊·癸 일간이 월간이나 시간의 합신 하나와 합하고 丙·丁이 투간했다. 이때는 달과 강약을 따지지 않는다.",
          "sources": [
            {
              "id": "DV-D33",
              "locator": "通神论 「七、天干」 原注 (戊癸得丙丁透)"
            }
          ]
        }
      ],
      "sources": [
        {
          "id": "DV-D33",
          "locator": "通神论 「十二、八格」 任氏曰 (从财、从官杀、从食伤、从强、从弱、从势、一行得气)"
        }
      ],
      "references": [],
      "note": "비율 문턱(0.2·0.4·0.85, 묶음 몫 0.5·0.75)은 원문 수치가 아니라 고전 명조 테스트셋(T3.2)으로 맞춘 값이다. 화기의 辰(龙以运之), 진종·가종과 진화·가화의 구분, 两气成形은 아직 따지지 않고 모두 보류로 묶는다."
    },
    {
      "kind": "table",
      "id": "stem-clashes",
      "variant": "default",
      "title": "천간충",
      "description": "동(甲乙)과 서(庚辛), 남(丙丁)과 북(壬癸)으로 마주 보는 음양이 같은 두 천간이 충한다. 戊己는 중앙에 있어 마주 보는 것이 없으므로 충이 없고, 丙庚·丁辛·戊甲·己乙·壬戊·癸己처럼 마주 보지 않는 관계는 충이 아니라 극으로 본다(『명리약언』 干衝論). 다른 견해: 『오행대의』 「論衝破」는 戊壬·甲戊·乙己도 衝破에 넣었다.",
      "rows": [
        {
          "pair": [
            "甲",
            "庚"
          ]
        },
        {
          "pair": [
            "乙",
            "辛"
          ]
        },
        {
          "pair": [
            "丙",
            "壬"
          ]
        },
        {
          "pair": [
            "丁",
            "癸"
          ]
        }
      ],
      "sources": [
        {
          "id": "SJ-P38",
          "locator": "p.137~138 (그림1, 『명리약언』 干衝論 인용 각주 12)"
        },
        {
          "id": "CM-D10",
          "locator": "「組合」 天干相沖"
        },
        {
          "id": "CM-D06",
          "locator": "「論衝破」 干衝破 (다른 견해)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "stem-combinations",
      "variant": "default",
      "title": "천간합",
      "description": "음양이 다른 두 천간이 부부처럼 합한다(『오행대의』: 己爲甲妻). 조건이 맞으면 합화 오행으로 바뀌며, 합화의 성립 조건(월령 등)은 원국 분석에서 다룬다. 『삼명통회』는 甲己를 중정지합(中正之合), 乙庚을 인의지합(仁義之合), 丙辛을 위제지합(威制之合), 丁壬을 음닉지합(淫慝之合), 戊癸를 무정지합(無情之合)이라 했다.",
      "rows": [
        {
          "pair": [
            "甲",
            "己"
          ],
          "element": "earth"
        },
        {
          "pair": [
            "乙",
            "庚"
          ],
          "element": "metal"
        },
        {
          "pair": [
            "丙",
            "辛"
          ],
          "element": "water"
        },
        {
          "pair": [
            "丁",
            "壬"
          ],
          "element": "wood"
        },
        {
          "pair": [
            "戊",
            "癸"
          ],
          "element": "fire"
        }
      ],
      "sources": [
        {
          "id": "DV-D29",
          "locator": "卷二 「論十干合」(합의 이름), 「論十干化氣」(甲己化土·乙庚化金·丙辛化水·丁壬化木·戊癸化火)"
        },
        {
          "id": "CM-D10",
          "locator": "「組合」 天干化合"
        },
        {
          "id": "CM-D06",
          "locator": "「論合」 干合 (오행 표기 없음)"
        },
        {
          "id": "CM-D01",
          "locator": "「간 사이의 상호작용」 간합 5조"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "ten-gods",
      "variant": "default",
      "title": "십신(십성)",
      "description": "일간을 기준으로 다른 글자와의 오행 관계(같음·일간이 생함·일간이 극함·일간을 극함·일간을 생함)와 음양이 같은지에 따라 열 가지로 나눈다. 음양이 같으면 비견·식신·편재·편관·편인, 다르면 겁재·상관·정재·정관·정인이다.",
      "rows": [
        {
          "id": "bigyeon",
          "korean": "비견",
          "hanja": "比肩",
          "group": "bigeop",
          "groupKorean": "비겁",
          "relation": "same",
          "samePolarity": true,
          "aliases": []
        },
        {
          "id": "geopjae",
          "korean": "겁재",
          "hanja": "劫財",
          "group": "bigeop",
          "groupKorean": "비겁",
          "relation": "same",
          "samePolarity": false,
          "aliases": []
        },
        {
          "id": "siksin",
          "korean": "식신",
          "hanja": "食神",
          "group": "siksang",
          "groupKorean": "식상",
          "relation": "iGenerate",
          "samePolarity": true,
          "aliases": []
        },
        {
          "id": "sanggwan",
          "korean": "상관",
          "hanja": "傷官",
          "group": "siksang",
          "groupKorean": "식상",
          "relation": "iGenerate",
          "samePolarity": false,
          "aliases": []
        },
        {
          "id": "pyeonjae",
          "korean": "편재",
          "hanja": "偏財",
          "group": "jaeseong",
          "groupKorean": "재성",
          "relation": "iControl",
          "samePolarity": true,
          "aliases": []
        },
        {
          "id": "jeongjae",
          "korean": "정재",
          "hanja": "正財",
          "group": "jaeseong",
          "groupKorean": "재성",
          "relation": "iControl",
          "samePolarity": false,
          "aliases": []
        },
        {
          "id": "pyeongwan",
          "korean": "편관",
          "hanja": "偏官",
          "group": "gwanseong",
          "groupKorean": "관성",
          "relation": "controlsMe",
          "samePolarity": true,
          "aliases": [
            "칠살(七殺)"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27 (십성의 개념과 성립)"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68 (팔정격의 칠살격)"
            },
            {
              "id": "DV-D15",
              "locator": "lunar.js LunarUtil.SHI_SHEN의 qiSha 항목"
            }
          ]
        },
        {
          "id": "jeonggwan",
          "korean": "정관",
          "hanja": "正官",
          "group": "gwanseong",
          "groupKorean": "관성",
          "relation": "controlsMe",
          "samePolarity": false,
          "aliases": []
        },
        {
          "id": "pyeonin",
          "korean": "편인",
          "hanja": "偏印",
          "group": "inseong",
          "groupKorean": "인성",
          "relation": "generatesMe",
          "samePolarity": true,
          "aliases": []
        },
        {
          "id": "jeongin",
          "korean": "정인",
          "hanja": "正印",
          "group": "inseong",
          "groupKorean": "인성",
          "relation": "generatesMe",
          "samePolarity": false,
          "aliases": []
        }
      ],
      "sources": [
        {
          "id": "SJ-P36",
          "locator": "p.26~27 (십성의 개념과 성립)"
        },
        {
          "id": "CM-D07",
          "locator": "「십성의 분류」 표"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "twelve-stage-names",
      "variant": "default",
      "title": "12운성 단계",
      "description": "천간의 기운이 지지를 만나 장생에서 양까지 열두 단계로 성하고 쇠하기를 거듭한다. 만물의 생성 과정과 사람의 성장·노쇠에 빗댄 것이다.",
      "rows": [
        {
          "order": 1,
          "id": "jangsaeng",
          "korean": "장생",
          "hanja": "長生",
          "aliases": []
        },
        {
          "order": 2,
          "id": "mogyok",
          "korean": "목욕",
          "hanja": "沐浴",
          "aliases": []
        },
        {
          "order": 3,
          "id": "gwandae",
          "korean": "관대",
          "hanja": "冠帶",
          "aliases": []
        },
        {
          "order": 4,
          "id": "geollok",
          "korean": "건록",
          "hanja": "建祿",
          "aliases": [
            "임관(臨官)"
          ],
          "note": "위키백과(CM-D08)는 乾祿으로 적었으나 SJ-P22 원문 인용과 DV-D15는 臨官(临官), SJ-P22 본문은 建祿이다."
        },
        {
          "order": 5,
          "id": "jewang",
          "korean": "제왕",
          "hanja": "帝旺",
          "aliases": []
        },
        {
          "order": 6,
          "id": "soe",
          "korean": "쇠",
          "hanja": "衰",
          "aliases": []
        },
        {
          "order": 7,
          "id": "byeong",
          "korean": "병",
          "hanja": "病",
          "aliases": []
        },
        {
          "order": 8,
          "id": "sa",
          "korean": "사",
          "hanja": "死",
          "aliases": []
        },
        {
          "order": 9,
          "id": "myo",
          "korean": "묘",
          "hanja": "墓",
          "aliases": [
            "장"
          ]
        },
        {
          "order": 10,
          "id": "jeol",
          "korean": "절",
          "hanja": "絶",
          "aliases": [
            "포"
          ]
        },
        {
          "order": 11,
          "id": "tae",
          "korean": "태",
          "hanja": "胎",
          "aliases": []
        },
        {
          "order": 12,
          "id": "yang",
          "korean": "양",
          "hanja": "養",
          "aliases": []
        }
      ],
      "sources": [
        {
          "id": "SJ-P22",
          "locator": "p.141 (단계 이름·순서·다른 이름)"
        },
        {
          "id": "CM-D08",
          "locator": "「종류」 절"
        },
        {
          "id": "DV-D15",
          "locator": "lunar.js LunarUtil.CHANG_SHENG 배열 순서"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "twelve-stages",
      "variant": "same-birth-death",
      "title": "12운성 (음양동생동사)",
      "description": "『정선명리약언』의 음양동생동사설: 음양을 나누지 않고 오행만으로 생왕사절을 보므로, 음간도 같은 오행의 양간과 같은 지지에서 장생하고 순행한다. 토는 신법 다수설인 화토동궁(丙과 같음)을 적용한다 — 『정선명리약언』의 토 배속은 원문으로 확인하지 못했다.",
      "rows": [
        {
          "stem": "甲",
          "birthBranch": "亥",
          "direction": "forward"
        },
        {
          "stem": "乙",
          "birthBranch": "亥",
          "direction": "forward"
        },
        {
          "stem": "丙",
          "birthBranch": "寅",
          "direction": "forward"
        },
        {
          "stem": "丁",
          "birthBranch": "寅",
          "direction": "forward"
        },
        {
          "stem": "戊",
          "birthBranch": "寅",
          "direction": "forward"
        },
        {
          "stem": "己",
          "birthBranch": "寅",
          "direction": "forward"
        },
        {
          "stem": "庚",
          "birthBranch": "巳",
          "direction": "forward"
        },
        {
          "stem": "辛",
          "birthBranch": "巳",
          "direction": "forward"
        },
        {
          "stem": "壬",
          "birthBranch": "申",
          "direction": "forward"
        },
        {
          "stem": "癸",
          "birthBranch": "申",
          "direction": "forward"
        }
      ],
      "sources": [
        {
          "id": "SJ-P22",
          "locator": "p.142 (『정선명리약언』 음양동생동사설), p.143 (신법 화토동궁 다수설)"
        },
        {
          "id": "SJ-P07",
          "locator": "p.70 (동생동사와 음생양사 논쟁)"
        }
      ],
      "references": [
        {
          "id": "SJ-P20"
        },
        {
          "id": "SJ-P21"
        }
      ]
    },
    {
      "kind": "table",
      "id": "twelve-stages",
      "variant": "yin-reverse",
      "title": "12운성 (음생양사·화토동궁)",
      "description": "양간은 장생 지지부터 순행, 음간은 역행한다. 양간이 사(死)가 되는 자리에서 같은 오행의 음간이 장생한다(陽死陰生). 토는 화에 붙여 戊는 丙, 己는 丁과 같다(화토동궁, 신법 자평학의 다수설).",
      "rows": [
        {
          "stem": "甲",
          "birthBranch": "亥",
          "direction": "forward"
        },
        {
          "stem": "乙",
          "birthBranch": "午",
          "direction": "backward"
        },
        {
          "stem": "丙",
          "birthBranch": "寅",
          "direction": "forward"
        },
        {
          "stem": "丁",
          "birthBranch": "酉",
          "direction": "backward"
        },
        {
          "stem": "戊",
          "birthBranch": "寅",
          "direction": "forward"
        },
        {
          "stem": "己",
          "birthBranch": "酉",
          "direction": "backward"
        },
        {
          "stem": "庚",
          "birthBranch": "巳",
          "direction": "forward"
        },
        {
          "stem": "辛",
          "birthBranch": "子",
          "direction": "backward"
        },
        {
          "stem": "壬",
          "birthBranch": "申",
          "direction": "forward"
        },
        {
          "stem": "癸",
          "birthBranch": "卯",
          "direction": "backward"
        }
      ],
      "sources": [
        {
          "id": "SJ-P22",
          "locator": "p.141~143 (『협길통의』 원문 인용 각주 102, 『연해자평』 음생양사, 신법 화토동궁)"
        },
        {
          "id": "CM-D08",
          "locator": "천간별 조견표, 화토동법"
        },
        {
          "id": "SJ-P17",
          "locator": "p.272 (寅은 丙·戊의 장생지, 화토동궁설)"
        },
        {
          "id": "SJ-P07",
          "locator": "p.69 (甲은 亥에서 장생)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "twelve-stages",
      "variant": "yin-reverse-water-earth",
      "title": "12운성 (음생양사·수토동궁)",
      "description": "고법(삼명학)과 『천기대요』 장생법의 입장. 음생양사는 기본과 같고, 토를 수에 붙여 戊는 壬과 같이 申에서 장생·순행하고, 己는 癸와 같이 卯에서 장생·역행한다.",
      "rows": [
        {
          "stem": "甲",
          "birthBranch": "亥",
          "direction": "forward"
        },
        {
          "stem": "乙",
          "birthBranch": "午",
          "direction": "backward"
        },
        {
          "stem": "丙",
          "birthBranch": "寅",
          "direction": "forward"
        },
        {
          "stem": "丁",
          "birthBranch": "酉",
          "direction": "backward"
        },
        {
          "stem": "戊",
          "birthBranch": "申",
          "direction": "forward"
        },
        {
          "stem": "己",
          "birthBranch": "卯",
          "direction": "backward"
        },
        {
          "stem": "庚",
          "birthBranch": "巳",
          "direction": "forward"
        },
        {
          "stem": "辛",
          "birthBranch": "子",
          "direction": "backward"
        },
        {
          "stem": "壬",
          "birthBranch": "申",
          "direction": "forward"
        },
        {
          "stem": "癸",
          "birthBranch": "卯",
          "direction": "backward"
        }
      ],
      "sources": [
        {
          "id": "SJ-P22",
          "locator": "p.141 (『천기대요』 장생법: 戊土壬水 장생 申, 己土癸水 장생 卯), p.143 (고법 수토동궁)"
        }
      ],
      "references": []
    },
    {
      "kind": "table",
      "id": "yongsin-roles",
      "variant": "default",
      "title": "용신 계열 역할",
      "description": "용신이 정해지면 나머지 오행의 역할을 용신과의 관계로 정한다. 용신이 모자라면 용신을 생하는 오행이 희신, 용신이 극하는 오행이 기신, 용신을 극하는 오행이 구신, 용신이 생하는 오행이 한신이다. 용신이 남으면 용신이 생하는 오행이 희신, 용신을 극하는 오행이 기신, 용신을 생하는 오행이 구신, 용신이 극하는 오행이 한신이다. relation은 용신 오행에서 본 관계다.",
      "rows": [
        {
          "abundance": "deficient",
          "role": "huisin",
          "relation": "generatesMe"
        },
        {
          "abundance": "deficient",
          "role": "gisin",
          "relation": "iControl"
        },
        {
          "abundance": "deficient",
          "role": "gusin",
          "relation": "controlsMe"
        },
        {
          "abundance": "deficient",
          "role": "hansin",
          "relation": "iGenerate"
        },
        {
          "abundance": "abundant",
          "role": "huisin",
          "relation": "iGenerate"
        },
        {
          "abundance": "abundant",
          "role": "gisin",
          "relation": "controlsMe"
        },
        {
          "abundance": "abundant",
          "role": "gusin",
          "relation": "generatesMe"
        },
        {
          "abundance": "abundant",
          "role": "hansin",
          "relation": "iControl"
        }
      ],
      "sources": [
        {
          "id": "DV-D33",
          "locator": "六亲论 「十一、闲神」 任氏曰 (如用木, 木有余, 以火为喜神, 以金为忌神, 以水为仇神, 以土为闲神; 木不足, 以水为喜神, 以土为忌神, 以金为仇神, 以火为闲神)"
        },
        {
          "id": "DV-D33",
          "locator": "六亲论 「五、何知章」 任氏曰 (用官者, 身旺可以财为喜神, 用印身弱, 而后用官为喜神)"
        }
      ],
      "references": [],
      "note": "억부 용신(T3.4)은 일간에게 모자란 기운을 고른 것이라 deficient를 쓴다. 용신이 원국에서 가장 센 오행인 종격·전왕(T3.7)은 abundant를 쓴다."
    }
  ],
  "schoolProfiles": [
    {
      "kind": "schoolProfile",
      "id": "default",
      "title": "기본 프로파일",
      "description": "정자시, 진태양시(경도 보정), 억부 용신 + 조후 병기(격국은 전문가 모드), 투간 취격, 신살은 참고 정보(일간·일지 기준, 연간·연지 병기), 공망은 일주 기준(연주 병기), 오행 분포의 지장간은 본기 위주, 강약의 득령은 월지 본기로 본다. 테이블은 현대 보편 지장간, 음생양사·화토동궁 12운성, 파 6쌍, 양간에만 양인.",
      "settings": {
        "jasiRule": "jeongJasi",
        "trueSolarTime": "longitude",
        "yongsin": {
          "primary": "eokbu",
          "alsoShow": [
            "johu"
          ],
          "expertOnly": [
            "gyeokguk"
          ]
        },
        "gyeokgukBasis": "tugan",
        "sinsal": {
          "display": "reference",
          "basis": "day",
          "showAlternateBasis": true
        },
        "gongmang": {
          "basis": "day",
          "showAlternateBasis": true
        },
        "elementDistribution": {
          "hiddenStems": "main-first"
        },
        "strength": {
          "monthBasis": "main"
        }
      },
      "tableVariants": {
        "hidden-stems": "modern-common",
        "twelve-stages": "yin-reverse",
        "branch-destructions": "modern-common",
        "sinsal-yangin": "yang-stems"
      },
      "sources": [
        {
          "id": "CM-P02",
          "locator": "초록 (출생지 경도 기준 진태양시, 정자시)"
        },
        {
          "id": "CM-P04",
          "locator": "초록 (명리학에는 정자시설)"
        },
        {
          "id": "SJ-P18",
          "locator": "<표Ⅱ-1> p.209 (현대 보편 지장간), p.203·p.210 (투간·회합으로 취격), 『명리약언』 인용 (분일용사 비판·본기 위주)"
        },
        {
          "id": "DV-D31",
          "locator": "卷一 「看月令法」 一·二 (本支為主: 지장간보다 본지를 먼저, 분일용사 비판. 일주의 왕약도 먼저 월령으로 보되 돕는 글자가 많으면 실령해도 강하다), 「看日主法」 (일지는 더 가깝다, 중화가 귀하다)"
        },
        {
          "id": "DV-D33",
          "locator": "通神论 「十七、衰旺」 任氏曰 (長生·祿旺은 무거운 뿌리, 墓庫·餘氣는 가벼운 뿌리. 천간 비견 하나는 여기·묘고 하나만 못하고 둘은 장생·녹왕 하나만 못하다. 得令만 보는 것은 死法)"
        },
        {
          "id": "SJ-P22",
          "locator": "p.141~143 (음생양사, 신법 화토동궁)"
        },
        {
          "id": "SJ-P24",
          "locator": "초록 (신살은 보조 역할)"
        },
        {
          "id": "SJ-P07",
          "locator": "p.70 (신살 기준의 고법→신법 변화)"
        },
        {
          "id": "SJ-P39",
          "locator": "초록 (공망은 일주 기준)"
        },
        {
          "id": "CM-D09",
          "locator": "「組合」 地支相破 (파 6쌍)"
        },
        {
          "id": "DV-D29",
          "locator": "卷三 「論羊刃」 (자평의 설: 양간에만 양인)"
        }
      ],
      "references": [
        {
          "id": "CM-P01"
        },
        {
          "id": "CM-P03"
        },
        {
          "id": "SJ-P11"
        }
      ],
      "note": "용신 기본값(억부 + 조후 병기, 격국은 전문가 모드)은 결정 사항이지만 역술인 자문 후 최종 확정한다 (PRD 미결 Q3)."
    },
    {
      "kind": "schoolProfile",
      "id": "saryeong",
      "title": "사령파 (연해자평 계열)",
      "description": "출생일이 그달 어느 지장간의 기간인지(사령)로 격과 왕쇠를 보는 학파. 지장간 일수는 『연해자평』 월률분야지도, 격국 취격과 강약의 득령은 사령, 오행 분포의 지장간은 일수 비율로 센다. 자시·진태양시·용신·신살·공망과 12운성·파·양인 표는 기본 프로파일과 같다.",
      "settings": {
        "jasiRule": "jeongJasi",
        "trueSolarTime": "longitude",
        "yongsin": {
          "primary": "eokbu",
          "alsoShow": [
            "johu"
          ],
          "expertOnly": [
            "gyeokguk"
          ]
        },
        "gyeokgukBasis": "saryeong",
        "sinsal": {
          "display": "reference",
          "basis": "day",
          "showAlternateBasis": true
        },
        "gongmang": {
          "basis": "day",
          "showAlternateBasis": true
        },
        "elementDistribution": {
          "hiddenStems": "day-ratio"
        },
        "strength": {
          "monthBasis": "saryeong"
        }
      },
      "tableVariants": {
        "hidden-stems": "yeonhae-japyeong",
        "twelve-stages": "yin-reverse",
        "branch-destructions": "modern-common",
        "sinsal-yangin": "yang-stems"
      },
      "sources": [
        {
          "id": "SJ-P18",
          "locator": "사령파(『연해자평』·『적천수천미』): 출생일의 사령으로 격과 왕쇠를 보아 일수표가 필요하다. 투간파(『자평진전』)와 구분"
        },
        {
          "id": "SJ-P17",
          "locator": "표4 p.263 (월률분야지도의 지장간), 표1 p.259 (월률분야지도)"
        }
      ],
      "references": [],
      "note": "격국 취격(사령)은 아직 화면에 쓰지 않는다. 일수 비율로 센 오행 분포는 사령파의 일수표를 비율로 쓴 것이며, 분포 가중으로 쓴 원문은 확인하지 못했다 (T2.4)."
    }
  ]
};
