// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { RuleCardDocument } from '../schema';

export const DAYPICK_CARDS: RuleCardDocument[] = [
  {
    "kind": "ruleCards",
    "id": "daypick",
    "title": "날 고르기 규칙",
    "cards": [
      {
        "id": "daypick-note-weigh",
        "title": "좋은 까닭과 꺼리는 까닭을 함께 재요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.note",
          "op": "eq",
          "value": "weigh"
        },
        "then": {
          "statement": "권11에 적힌 할 일마다의 宜와 忌를 모두 세어 많은 쪽으로 기울인다. 편찬자들도 날의 좋고 나쁨을 한 가지 이름만으로 정하지 말라고 한다(未可以執一而論). 권10은 덕(德)이 있으면 꺼리는 것이 가벼워진다고 본다. 몇 점씩 세는지는 이 서비스가 정했다.",
          "easy": "좋다고 본 까닭과 꺼리는 까닭을 함께 놓고 어느 쪽으로 기우는지 봐요.",
          "tags": [
            "daypick",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 考原 凡日吉神多則吉凶神多則凶 · 卷十 宜忌 여섯 등급 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-note-free",
        "title": "까닭이 없는 날은 써도 되는 날이에요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.note",
          "op": "eq",
          "value": "free"
        },
        "then": {
          "statement": "권11은 꺼리는 것만 빼면 마땅하지 않은 날이 없다고 맺는다(無日不宜也).",
          "easy": "꺼리는 까닭만 없으면 쓰지 못할 날이 없다고 해요.",
          "tags": [
            "daypick",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷十一 除所忌之外無日不宜也"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-note-gods",
        "title": "황도(黃道)와 흑도(黑道)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.note",
          "op": "eq",
          "value": "gods"
        },
        "then": {
          "statement": "달의 지지와 날의 지지로 열두 신을 돌린다. 청룡·명당·금궤·대덕·옥당·사명이 드는 날이 황도, 나머지 여섯이 흑도다. 요즘 만세력과 택일 서비스가 널리 쓰는 방식을 따랐고, 짧은 풀이는 이름의 뜻으로 이 서비스가 썼다.",
          "easy": "날마다 별이 하나씩 돌아가며 지킨다고 보고, 밝은 별 여섯과 어두운 별 여섯으로 나눠요.",
          "tags": [
            "daypick",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D81",
            "locator": "2030년 12월의 날마다의 이름"
          },
          {
            "id": "DV-D80",
            "locator": "민간의 길일 — 황도일"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-note-birth",
        "title": "출산은 자식을 바라는 날의 기준을 빌려 썼어요",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.note",
          "op": "eq",
          "value": "birth"
        },
        "then": {
          "statement": "『協紀辨方書』에는 낳는 날을 고르는 규칙이 없다. 자식을 바라는 일(求嗣)의 宜忌를 빌려 썼다. 遊禍는 날짜 규칙을 확인하지 못해 뺐다.",
          "easy": "옛 책에는 아기를 낳는 날을 고르는 규칙이 없어요. 자식을 바라는 날의 기준을 빌려 썼어요.",
          "tags": [
            "daypick",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷十一 「用事」 求嗣 · 卷六 益後續世"
          },
          {
            "id": "DV-D80",
            "locator": "출산 택일"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sonless",
        "title": "손 없는 날",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.note",
          "op": "eq",
          "value": "sonless"
        },
        "then": {
          "statement": "음력 9·10·19·20·29·30일이다. 『協紀辨方書』의 태백유방(太白遊方)과 날짜가 같다. 편찬자들은 이치가 없다고 하면서도 오래된 풍속이라 없애지 않았다(遵行已久).",
          "easy": "음력 끝자리가 9나 0인 날이에요. 날마다 방향을 옮겨 다닌다는 손이 없다고 봐서 이삿날로 많이 골라요. 옛 책도 이치는 없지만 오랜 풍속이라고 적었어요.",
          "tags": [
            "daypick",
            "note"
          ]
        },
        "sources": [
          {
            "id": "DV-D67",
            "locator": "「손」 현황"
          },
          {
            "id": "DV-D66",
            "locator": "奏議 太白遊方"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-cheondeok",
        "title": "천덕(天德)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "cheondeok"
        },
        "then": {
          "statement": "달마다 정한 천간이다. 卯·午·酉·子월은 천간이 아니라 방위 자리에 있어 날로 쓰지 않는다. 권11은 혼인·이사·먼 길에 좋은 날로 적는다.",
          "easy": "달마다 하늘의 덕이 머문다고 본 천간이 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「天德」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-woldeok",
        "title": "월덕(月德)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "woldeok"
        },
        "then": {
          "statement": "월지가 속한 삼합 국의 양간이다. 권11은 혼인·이사·먼 길에 좋은 날로 적는다.",
          "easy": "그달의 덕이 있다고 본 천간이 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「月德」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-cheondeokhap",
        "title": "천덕합(天德合)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "cheondeokhap"
        },
        "then": {
          "statement": "천덕과 합하는 천간이다. 권11은 혼인·이사·먼 길에 좋은 날로 적는다.",
          "easy": "천덕과 짝을 이루는 천간이 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「天德合」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-woldeokhap",
        "title": "월덕합(月德合)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "woldeokhap"
        },
        "then": {
          "statement": "월덕과 합하는 천간이다. 권11은 혼인·이사·먼 길에 좋은 날로 적는다.",
          "easy": "월덕과 짝을 이루는 천간이 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「月德合」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-cheonsa",
        "title": "천사(天赦)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "cheonsa"
        },
        "then": {
          "statement": "봄 戊寅, 여름 甲午, 가을 戊申, 겨울 甲子일이다. 권11은 혼인·이사·먼 길에 좋은 날로 적는다.",
          "easy": "철마다 정해진 간지 하나예요. 허물을 용서하는 날이라는 이름이 붙었어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「天赦」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-woleun",
        "title": "월은(月恩)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "woleun"
        },
        "then": {
          "statement": "월건의 오행이 낳는 천간을 달마다 하나씩 정했다. 권11은 이사·먼 길에 좋은 날로 적는다.",
          "easy": "그달의 은혜가 있다고 본 천간이 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「月恩」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sasang",
        "title": "사상(四相)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "sasang"
        },
        "then": {
          "statement": "그 철의 오행이 낳는 천간이다. 권11은 이사·먼 길에 좋은 날로 적는다.",
          "easy": "그 철의 기운이 길러 내는 천간이 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「四相」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sideok",
        "title": "시덕(時德)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "sideok"
        },
        "then": {
          "statement": "철마다 정한 지지로 봄 午, 여름 辰, 가을 子, 겨울 寅이다. 권11은 이사·먼 길에 좋은 날로 적는다.",
          "easy": "그 철의 덕이 있다고 본 지지가 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「時德」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-minil",
        "title": "민일(民日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "minil"
        },
        "then": {
          "statement": "철마다 정한 지지로 봄 午, 여름 酉, 가을 子, 겨울 卯이다. 권11은 이사·개업·계약에 좋은 날로 적는다.",
          "easy": "백성의 날이라는 이름이 붙은 날이에요. 철마다 정해진 지지가 와요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「民日」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-yeokma",
        "title": "역마(驛馬)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "yeokma"
        },
        "then": {
          "statement": "정월 申에서 시작해 申·巳·寅·亥 차례로 돈다. 권11은 이사·먼 길에 좋은 날로 적는다.",
          "easy": "옮겨 다니는 말이라는 이름의 날이에요. 이사와 먼 길에 좋다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「驛馬」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-cheonma",
        "title": "천마(天馬)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "cheonma"
        },
        "then": {
          "statement": "정월 午에서 시작해 양의 지지 여섯을 차례로 돈다. 권11은 이사·먼 길에 좋은 날로 적는다.",
          "easy": "하늘의 말이라는 이름의 날이에요. 역마처럼 움직이는 일에 좋다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「天馬」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-samhap",
        "title": "삼합(三合)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "samhap"
        },
        "then": {
          "statement": "월건과 삼합을 이루는 두 지지다. 권11은 혼인·계약에 좋은 날로 적는다.",
          "easy": "그달의 지지와 셋이 어울리는 짝이 되는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「三合」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-yukhap",
        "title": "육합(六合)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "yukhap"
        },
        "then": {
          "statement": "정월 亥에서 시작해 거꾸로 돌며, 월건과 육합을 이룬다. 권11은 혼인·계약에 좋은 날로 적는다.",
          "easy": "그달의 지지와 둘이 짝을 이루는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「六合」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-ohap",
        "title": "오합(五合)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "ohap"
        },
        "then": {
          "statement": "寅일과 卯일이다. 권11은 계약에 좋은 날로 적는다.",
          "easy": "호랑이날과 토끼날이에요. 짝이 맞는 날로 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「五合」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-bujang",
        "title": "음양부장(陰陽不將)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "bujang"
        },
        "then": {
          "statement": "달마다 정한 천간과 지지가 함께 오는 간지다. 지지는 월염과 염대 사이의 다섯이다. 권11은 혼인에 좋은 날로 적는다.",
          "easy": "혼인 날을 고를 때 따로 보던 간지예요. 음과 양이 어느 쪽으로도 치우치지 않는다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「陰陽不將」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-wolpa",
        "title": "월파(月破)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "wolpa"
        },
        "then": {
          "statement": "월건과 충하는 지지로, 건제의 파일과 같고 대모라고도 한다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "그달의 지지와 정면으로 부딪치는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「月破」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-geopsal",
        "title": "겁살(劫煞)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "geopsal"
        },
        "then": {
          "statement": "정월 亥에서 시작해 亥·申·巳·寅 차례로 돈다. 재살·월살과 묶어 삼살이라고 한다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "삼살의 첫째예요. 그달의 기운과 맞은편에 있는 지지가 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「劫煞」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-jaesal",
        "title": "재살(災煞)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "jaesal"
        },
        "then": {
          "statement": "겁살의 다음 지지다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "삼살의 둘째예요. 그달의 기운과 바로 마주 보는 지지가 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「災煞」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-wolsal",
        "title": "월살(月煞)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "wolsal"
        },
        "then": {
          "statement": "정월 丑에서 시작해 丑·戌·未·辰 차례로 돈다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "삼살의 셋째예요. 겁살, 재살에 이어지는 지지가 오는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「月煞」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-wolhyeong",
        "title": "월형(月刑)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "wolhyeong"
        },
        "then": {
          "statement": "월건이 형하는 지지다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "그달의 지지와 서로 깎는 관계(형)가 되는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷三·卷六 「月刑」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-wolhae",
        "title": "월해(月害)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "wolhae"
        },
        "then": {
          "statement": "정월 巳에서 시작해 거꾸로 돌며, 월건과 해를 이룬다. 권11은 혼인·개업·계약에 꺼리는 날로 적는다.",
          "easy": "그달의 지지와 서로 방해하는 관계(해)가 되는 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「月害」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-wolyeom",
        "title": "월염(月厭)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "wolyeom"
        },
        "then": {
          "statement": "정월 戌에서 시작해 거꾸로 돈다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "달마다 한 칸씩 거꾸로 도는 지지가 오는 날이에요. 다섯 가지 일에서 모두 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷三 「月厭」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-yeomdae",
        "title": "염대(厭對)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "yeomdae"
        },
        "then": {
          "statement": "월염과 충하는 지지다. 권11은 혼인에 꺼리는 날로 적는다.",
          "easy": "월염의 맞은편 지지가 오는 날이에요. 혼인에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷三 「厭對」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-daesi",
        "title": "대시(大時)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "daesi"
        },
        "then": {
          "statement": "정월 卯에서 시작해 卯·子·酉·午 차례로 돈다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "달마다 토끼·쥐·닭·말 차례로 도는 지지가 오는 날이에요. 다섯 가지 일에서 모두 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「大時」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-cheolli",
        "title": "천리(天吏)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "cheolli"
        },
        "then": {
          "statement": "정월 酉에서 시작해 酉·午·卯·子 차례로 돈다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "대시의 맞은편 지지가 오는 날이에요. 다섯 가지 일에서 모두 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「天吏」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-somo",
        "title": "소모(小耗)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "somo"
        },
        "then": {
          "statement": "월건에서 다섯 칸 앞의 지지로, 건제의 집일과 같다. 권11은 개업·계약에 꺼리는 날로 적는다.",
          "easy": "작게 줄어든다는 이름의 날이에요. 재물이 오가는 일에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「小耗」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-samo",
        "title": "사모(四耗)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "samo"
        },
        "then": {
          "statement": "봄 壬子, 여름 乙卯, 가을 戊午, 겨울 辛酉일이다. 권11은 개업·계약에 꺼리는 날로 적는다.",
          "easy": "철마다 하나씩 정해진 간지예요. 줄어든다는 이름이라 재물이 오가는 일에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「四耗」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sapye",
        "title": "사폐(四廢)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "sapye"
        },
        "then": {
          "statement": "봄 庚申·辛酉, 여름 壬子·癸亥, 가을 甲寅·乙卯, 겨울 丙午·丁巳일이다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "그 철에 힘을 못 쓰는 오행만으로 된 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「四廢」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sagi",
        "title": "사기(四忌)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "sagi"
        },
        "then": {
          "statement": "봄 甲子, 여름 丙子, 가을 庚子, 겨울 壬子일이다. 권11은 혼인에 꺼리는 날로 적는다.",
          "easy": "철마다 하나씩 정해진 쥐날이에요. 혼인에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「四忌」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sagung",
        "title": "사궁(四窮)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "sagung"
        },
        "then": {
          "statement": "봄 乙亥, 여름 丁亥, 가을 辛亥, 겨울 癸亥일이다. 권11은 혼인·개업·계약에 꺼리는 날로 적는다.",
          "easy": "철마다 하나씩 정해진 돼지날이에요. 혼인과 재물이 오가는 일에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「四窮」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-omyo",
        "title": "오묘(五墓)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "omyo"
        },
        "then": {
          "statement": "봄 乙未, 여름 丙戌, 가을 辛丑, 겨울 壬辰일이고 철의 끝 달은 戊辰일이다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "그달의 오행이 창고에 들어간다고 본 날이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「五墓」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-ori",
        "title": "오리(五離)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "ori"
        },
        "then": {
          "statement": "申일과 酉일이다. 권11은 계약에 꺼리는 날로 적는다.",
          "easy": "원숭이날과 닭날이에요. 떨어진다는 이름이라 계약에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「五離」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-paljeon",
        "title": "팔전(八專)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "paljeon"
        },
        "then": {
          "statement": "丁未·己未·庚申·甲寅·癸丑일이다. 권11은 혼인에 꺼리는 날로 적는다.",
          "easy": "같은 쪽 기운끼리 모인 다섯 간지예요. 혼인에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「八專」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-gugong",
        "title": "구공(九空)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "gugong"
        },
        "then": {
          "statement": "정월 辰에서 시작해 辰·丑·戌·未 차례로 돈다. 권11은 개업·계약에 꺼리는 날로 적는다.",
          "easy": "비어 있다는 이름의 날이에요. 재물이 오가는 일에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷五 「九空」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-cheonjeok",
        "title": "천적(天賊)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "cheonjeok"
        },
        "then": {
          "statement": "정월 丑에서 시작해 거꾸로 돈다. 권11은 먼 길에 꺼리는 날로 적는다.",
          "easy": "도둑을 조심하라는 이름의 날이에요. 먼 길에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「天賊」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-wangmang",
        "title": "왕망(往亡)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "wangmang"
        },
        "then": {
          "statement": "달마다 정한 지지다. 권11은 혼인·이사·먼 길에 꺼리는 날로 적는다.",
          "easy": "가면 돌아오기 어렵다는 이름이 붙은 날이에요. 이름은 무섭지만 옛 달력의 규칙일 뿐이에요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「往亡」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-gwigi",
        "title": "귀기(歸忌)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "gwigi"
        },
        "then": {
          "statement": "철의 첫 달은 丑, 가운데 달은 寅, 끝 달은 子다. 권11은 이사에 꺼리는 날로 적는다.",
          "easy": "돌아오기를 꺼린다는 이름의 날이에요. 이사에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「歸忌」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-haeil",
        "title": "돼지날(亥日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "haeil"
        },
        "then": {
          "statement": "亥일이다. 권11은 혼인에 꺼리는 날로 적는다.",
          "easy": "돼지날이에요. 혼인에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷十一 「亥日」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sail",
        "title": "뱀날(巳日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "sail"
        },
        "then": {
          "statement": "巳일이다. 권11은 먼 길에 꺼리는 날로 적는다.",
          "easy": "뱀날이에요. 먼 길에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷十一 「巳日」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-geon",
        "title": "건일(建日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "geon"
        },
        "then": {
          "statement": "건제십이신의 건(建)이다. 권11은 먼 길에 좋은 날로 적는다.",
          "easy": "한 달의 기운이 시작하는 자리의 날이에요. 먼 길에 좋다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-je",
        "title": "제일(除日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "je"
        },
        "then": {
          "statement": "건제십이신의 제(除)이다. 권11은 먼 길에 좋은 날로 적는다.",
          "easy": "묵은 것을 덜어 낸다는 이름의 날이에요. 먼 길에 좋다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-man",
        "title": "만일(滿日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "man"
        },
        "then": {
          "statement": "건제십이신의 만(滿)이다. 권11은 개업·계약에 좋은 날로 적는다.",
          "easy": "가득 찬다는 이름의 날이에요. 개업과 계약에 좋다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-pyeong",
        "title": "평일(平日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "pyeong"
        },
        "then": {
          "statement": "건제십이신의 평(平)이다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "평평하다는 이름의 날이에요. 이 책은 다섯 가지 일에서 모두 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-seong",
        "title": "성일(成日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "seong"
        },
        "then": {
          "statement": "건제십이신의 성(成)이다. 권11은 이사·개업에 좋은 날로 적는다.",
          "easy": "이루어진다는 이름의 날이에요. 이사와 개업에 좋다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-su",
        "title": "수일(收日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "su"
        },
        "then": {
          "statement": "건제십이신의 수(收)이다. 권11은 혼인·이사·개업·계약·먼 길에 꺼리는 날로 적는다.",
          "easy": "거두어들인다는 이름의 날이에요. 이 책은 다섯 가지 일에서 모두 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-gae",
        "title": "개일(開日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "gae"
        },
        "then": {
          "statement": "건제십이신의 개(開)이다. 권11은 이사·개업·먼 길에 좋은 날로 적는다.",
          "easy": "열린다는 이름의 날이에요. 이사, 개업, 먼 길에 좋다고 봤어요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-pye",
        "title": "폐일(閉日)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "pye"
        },
        "then": {
          "statement": "건제십이신의 폐(閉)이다. 권11은 혼인·이사·개업·먼 길에 꺼리는 날로 적는다.",
          "easy": "닫힌다는 이름의 날이에요. 혼인, 이사, 개업, 먼 길에서 꺼려요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷四 「建除十二神」 · 卷十一 「用事」"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-ikhu",
        "title": "익후(益後)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "ikhu"
        },
        "then": {
          "statement": "달마다 정해진 지지의 날이다(정월 子, 이월 午 …). 자식을 바라는 일의 宜에 든다.",
          "easy": "뒤를 이을 사람을 이롭게 한다는 이름의 날이에요. 달마다 정해진 지지가 와요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「益後續世」 · 卷十一 「用事」 求嗣"
          }
        ],
        "references": []
      },
      {
        "id": "daypick-sokse",
        "title": "속세(續世)",
        "school": "common",
        "confidence": "low",
        "when": {
          "fact": "day.item",
          "op": "eq",
          "value": "sokse"
        },
        "then": {
          "statement": "달마다 익후의 다음 자리에 오는 지지의 날이다(정월 丑, 이월 未 …). 자식을 바라는 일의 宜에 든다.",
          "easy": "대를 잇는다는 이름의 날이에요. 익후처럼 달마다 정해진 지지가 와요.",
          "tags": [
            "daypick",
            "item"
          ]
        },
        "sources": [
          {
            "id": "DV-D66",
            "locator": "卷六 「益後續世」 · 卷十一 「用事」 求嗣"
          }
        ],
        "references": []
      }
    ]
  }
];
