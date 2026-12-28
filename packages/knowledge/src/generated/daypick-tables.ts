// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const DAYPICK_TABLES: TableDocument[] = [
  {
    "kind": "table",
    "id": "day-activities",
    "variant": "default",
    "title": "할 일별 날의 까닭",
    "description": "good은 宜, avoid는 忌에 적힌 것 가운데 표로 확인한 것이다. 天願·天喜·五富·王日은 책 안에서 말이 갈려 뺐다. 大耗는 月破와, 吉期는 除日과 같은 날이라 하나로 적는다.",
    "rows": [
      {
        "id": "marriage",
        "korean": "혼인",
        "hanja": "嫁娶",
        "good": [
          "cheondeok",
          "woldeok",
          "cheondeokhap",
          "woldeokhap",
          "cheonsa",
          "samhap",
          "yukhap",
          "bujang"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolhae",
          "wolyeom",
          "yeomdae",
          "daesi",
          "cheolli",
          "sapye",
          "sagi",
          "sagung",
          "omyo",
          "wangmang",
          "paljeon",
          "haeil"
        ]
      },
      {
        "id": "moving",
        "korean": "이사",
        "hanja": "般移",
        "good": [
          "cheondeok",
          "woldeok",
          "cheondeokhap",
          "woldeokhap",
          "cheonsa",
          "woleun",
          "sasang",
          "sideok",
          "minil",
          "yeokma",
          "cheonma",
          "seong",
          "gae"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolyeom",
          "daesi",
          "cheolli",
          "sapye",
          "omyo",
          "gwigi",
          "wangmang"
        ]
      },
      {
        "id": "opening",
        "korean": "개업",
        "hanja": "開市",
        "good": [
          "minil",
          "man",
          "seong",
          "gae"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolhae",
          "wolyeom",
          "daesi",
          "cheolli",
          "somo",
          "samo",
          "sapye",
          "sagung",
          "omyo",
          "gugong"
        ]
      },
      {
        "id": "contract",
        "korean": "계약",
        "hanja": "立券交易",
        "good": [
          "minil",
          "samhap",
          "man",
          "yukhap",
          "ohap"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolhae",
          "wolyeom",
          "daesi",
          "cheolli",
          "somo",
          "samo",
          "sapye",
          "sagung",
          "omyo",
          "gugong",
          "ori"
        ]
      },
      {
        "id": "travel",
        "korean": "먼 길",
        "hanja": "出行",
        "good": [
          "cheondeok",
          "woldeok",
          "cheondeokhap",
          "woldeokhap",
          "cheonsa",
          "woleun",
          "sasang",
          "sideok",
          "yeokma",
          "cheonma",
          "geon",
          "je",
          "gae"
        ],
        "avoid": [
          "wolpa",
          "pyeong",
          "su",
          "pye",
          "geopsal",
          "jaesal",
          "wolsal",
          "wolhyeong",
          "wolyeom",
          "daesi",
          "cheolli",
          "cheonjeok",
          "sapye",
          "omyo",
          "wangmang",
          "sail"
        ]
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷十一 「用事」 嫁娶 · 般移 · 開市 · 立券交易 · 行幸遣使"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-officers",
    "variant": "default",
    "title": "건제십이신",
    "description": "그달의 지지(월건)와 같은 지지의 날이 建이고, 다음 날부터 除·滿·平·定·執·破·危·成·收·開·閉 차례로 돈다. 절이 드는 날은 새 달의 월건으로 세므로 앞날과 같은 이름이 한 번 더 온다(交節則疊兩值日).",
    "rows": [
      {
        "id": "geon",
        "korean": "건",
        "hanja": "建"
      },
      {
        "id": "je",
        "korean": "제",
        "hanja": "除"
      },
      {
        "id": "man",
        "korean": "만",
        "hanja": "滿"
      },
      {
        "id": "pyeong",
        "korean": "평",
        "hanja": "平"
      },
      {
        "id": "jeong",
        "korean": "정",
        "hanja": "定"
      },
      {
        "id": "jip",
        "korean": "집",
        "hanja": "執"
      },
      {
        "id": "pa",
        "korean": "파",
        "hanja": "破"
      },
      {
        "id": "wi",
        "korean": "위",
        "hanja": "危"
      },
      {
        "id": "seong",
        "korean": "성",
        "hanja": "成"
      },
      {
        "id": "su",
        "korean": "수",
        "hanja": "收"
      },
      {
        "id": "gae",
        "korean": "개",
        "hanja": "開"
      },
      {
        "id": "pye",
        "korean": "폐",
        "hanja": "閉"
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷四 「建除十二神」 正月建寅則寅為建"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "day-stars",
    "variant": "default",
    "title": "날의 신살",
    "description": "칸마다 그달에 해당하는 천간(stems), 지지(branches), 간지(ganji)를 이어 적는다. 빈 칸은 그달에 없다는 뜻이다. 천간과 지지를 함께 적은 것은 둘 다 맞아야 한다. 『協紀辨方書』 안에서 말이 갈리는 天願·天喜·五富·王日은 넣지 않는다.",
    "rows": [
      {
        "id": "cheondeok",
        "korean": "천덕",
        "hanja": "天德",
        "stems": [
          "丁",
          "",
          "壬",
          "辛",
          "",
          "甲",
          "癸",
          "",
          "丙",
          "乙",
          "",
          "庚"
        ]
      },
      {
        "id": "woldeok",
        "korean": "월덕",
        "hanja": "月德",
        "stems": [
          "丙",
          "甲",
          "壬",
          "庚",
          "丙",
          "甲",
          "壬",
          "庚",
          "丙",
          "甲",
          "壬",
          "庚"
        ]
      },
      {
        "id": "cheondeokhap",
        "korean": "천덕합",
        "hanja": "天德合",
        "stems": [
          "壬",
          "",
          "丁",
          "丙",
          "",
          "己",
          "戊",
          "",
          "辛",
          "庚",
          "",
          "乙"
        ]
      },
      {
        "id": "woldeokhap",
        "korean": "월덕합",
        "hanja": "月德合",
        "stems": [
          "辛",
          "己",
          "丁",
          "乙",
          "辛",
          "己",
          "丁",
          "乙",
          "辛",
          "己",
          "丁",
          "乙"
        ]
      },
      {
        "id": "cheonsa",
        "korean": "천사",
        "hanja": "天赦",
        "ganji": [
          "戊寅",
          "戊寅",
          "戊寅",
          "甲午",
          "甲午",
          "甲午",
          "戊申",
          "戊申",
          "戊申",
          "甲子",
          "甲子",
          "甲子"
        ]
      },
      {
        "id": "woleun",
        "korean": "월은",
        "hanja": "月恩",
        "stems": [
          "丙",
          "丁",
          "庚",
          "己",
          "戊",
          "辛",
          "壬",
          "癸",
          "庚",
          "乙",
          "甲",
          "辛"
        ]
      },
      {
        "id": "sasang",
        "korean": "사상",
        "hanja": "四相",
        "stems": [
          "丙丁",
          "丙丁",
          "丙丁",
          "戊己",
          "戊己",
          "戊己",
          "壬癸",
          "壬癸",
          "壬癸",
          "甲乙",
          "甲乙",
          "甲乙"
        ]
      },
      {
        "id": "sideok",
        "korean": "시덕",
        "hanja": "時德",
        "branches": [
          "午",
          "午",
          "午",
          "辰",
          "辰",
          "辰",
          "子",
          "子",
          "子",
          "寅",
          "寅",
          "寅"
        ]
      },
      {
        "id": "minil",
        "korean": "민일",
        "hanja": "民日",
        "branches": [
          "午",
          "午",
          "午",
          "酉",
          "酉",
          "酉",
          "子",
          "子",
          "子",
          "卯",
          "卯",
          "卯"
        ]
      },
      {
        "id": "yeokma",
        "korean": "역마",
        "hanja": "驛馬",
        "branches": [
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥"
        ]
      },
      {
        "id": "cheonma",
        "korean": "천마",
        "hanja": "天馬",
        "branches": [
          "午",
          "申",
          "戌",
          "子",
          "寅",
          "辰",
          "午",
          "申",
          "戌",
          "子",
          "寅",
          "辰"
        ]
      },
      {
        "id": "samhap",
        "korean": "삼합",
        "hanja": "三合",
        "branches": [
          "午戌",
          "亥未",
          "申子",
          "酉丑",
          "寅戌",
          "亥卯",
          "子辰",
          "巳丑",
          "寅午",
          "卯未",
          "申辰",
          "巳酉"
        ]
      },
      {
        "id": "yukhap",
        "korean": "육합",
        "hanja": "六合",
        "branches": [
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子"
        ]
      },
      {
        "id": "ohap",
        "korean": "오합",
        "hanja": "五合",
        "branches": [
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯",
          "寅卯"
        ]
      },
      {
        "id": "bujang",
        "korean": "음양부장",
        "hanja": "陰陽不將",
        "stems": [
          "丙丁己庚辛",
          "乙丙丁己庚",
          "甲乙丙丁己",
          "甲乙丙丁戊",
          "甲乙丙戊癸",
          "甲乙戊壬癸",
          "甲乙戊壬癸",
          "甲戊辛壬癸",
          "戊庚辛壬癸",
          "己庚辛壬癸",
          "丁己庚辛壬",
          "丙丁己庚辛"
        ],
        "branches": [
          "亥子丑寅卯",
          "戌亥子丑寅",
          "酉戌亥子丑",
          "申酉戌亥子",
          "未申酉戌亥",
          "午未申酉戌",
          "巳午未申酉",
          "辰巳午未申",
          "卯辰巳午未",
          "寅卯辰巳午",
          "丑寅卯辰巳",
          "子丑寅卯辰"
        ]
      },
      {
        "id": "wolpa",
        "korean": "월파",
        "hanja": "月破",
        "branches": [
          "申",
          "酉",
          "戌",
          "亥",
          "子",
          "丑",
          "寅",
          "卯",
          "辰",
          "巳",
          "午",
          "未"
        ]
      },
      {
        "id": "geopsal",
        "korean": "겁살",
        "hanja": "劫煞",
        "branches": [
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅",
          "亥",
          "申",
          "巳",
          "寅"
        ]
      },
      {
        "id": "jaesal",
        "korean": "재살",
        "hanja": "災煞",
        "branches": [
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯"
        ]
      },
      {
        "id": "wolsal",
        "korean": "월살",
        "hanja": "月煞",
        "branches": [
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未",
          "辰"
        ]
      },
      {
        "id": "wolhyeong",
        "korean": "월형",
        "hanja": "月刑",
        "branches": [
          "巳",
          "子",
          "辰",
          "申",
          "午",
          "丑",
          "寅",
          "酉",
          "未",
          "亥",
          "卯",
          "戌"
        ]
      },
      {
        "id": "wolhae",
        "korean": "월해",
        "hanja": "月害",
        "branches": [
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午"
        ]
      },
      {
        "id": "wolyeom",
        "korean": "월염",
        "hanja": "月厭",
        "branches": [
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子",
          "亥"
        ]
      },
      {
        "id": "yeomdae",
        "korean": "염대",
        "hanja": "厭對",
        "branches": [
          "辰",
          "卯",
          "寅",
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳"
        ]
      },
      {
        "id": "daesi",
        "korean": "대시",
        "hanja": "大時",
        "branches": [
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午"
        ]
      },
      {
        "id": "cheolli",
        "korean": "천리",
        "hanja": "天吏",
        "branches": [
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子",
          "酉",
          "午",
          "卯",
          "子"
        ]
      },
      {
        "id": "somo",
        "korean": "소모",
        "hanja": "小耗",
        "branches": [
          "未",
          "申",
          "酉",
          "戌",
          "亥",
          "子",
          "丑",
          "寅",
          "卯",
          "辰",
          "巳",
          "午"
        ]
      },
      {
        "id": "samo",
        "korean": "사모",
        "hanja": "四耗",
        "ganji": [
          "壬子",
          "壬子",
          "壬子",
          "乙卯",
          "乙卯",
          "乙卯",
          "戊午",
          "戊午",
          "戊午",
          "辛酉",
          "辛酉",
          "辛酉"
        ]
      },
      {
        "id": "sapye",
        "korean": "사폐",
        "hanja": "四廢",
        "ganji": [
          "庚申辛酉",
          "庚申辛酉",
          "庚申辛酉",
          "壬子癸亥",
          "壬子癸亥",
          "壬子癸亥",
          "甲寅乙卯",
          "甲寅乙卯",
          "甲寅乙卯",
          "丙午丁巳",
          "丙午丁巳",
          "丙午丁巳"
        ]
      },
      {
        "id": "sagi",
        "korean": "사기",
        "hanja": "四忌",
        "ganji": [
          "甲子",
          "甲子",
          "甲子",
          "丙子",
          "丙子",
          "丙子",
          "庚子",
          "庚子",
          "庚子",
          "壬子",
          "壬子",
          "壬子"
        ]
      },
      {
        "id": "sagung",
        "korean": "사궁",
        "hanja": "四窮",
        "ganji": [
          "乙亥",
          "乙亥",
          "乙亥",
          "丁亥",
          "丁亥",
          "丁亥",
          "辛亥",
          "辛亥",
          "辛亥",
          "癸亥",
          "癸亥",
          "癸亥"
        ]
      },
      {
        "id": "omyo",
        "korean": "오묘",
        "hanja": "五墓",
        "ganji": [
          "乙未",
          "乙未",
          "戊辰",
          "丙戌",
          "丙戌",
          "戊辰",
          "辛丑",
          "辛丑",
          "戊辰",
          "壬辰",
          "壬辰",
          "戊辰"
        ]
      },
      {
        "id": "ori",
        "korean": "오리",
        "hanja": "五離",
        "branches": [
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉",
          "申酉"
        ]
      },
      {
        "id": "paljeon",
        "korean": "팔전",
        "hanja": "八專",
        "ganji": [
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑",
          "丁未己未庚申甲寅癸丑"
        ]
      },
      {
        "id": "gugong",
        "korean": "구공",
        "hanja": "九空",
        "branches": [
          "辰",
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未",
          "辰",
          "丑",
          "戌",
          "未"
        ]
      },
      {
        "id": "cheonjeok",
        "korean": "천적",
        "hanja": "天賊",
        "branches": [
          "丑",
          "子",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅"
        ]
      },
      {
        "id": "wangmang",
        "korean": "왕망",
        "hanja": "往亡",
        "branches": [
          "寅",
          "巳",
          "申",
          "亥",
          "卯",
          "午",
          "酉",
          "子",
          "辰",
          "未",
          "戌",
          "丑"
        ]
      },
      {
        "id": "gwigi",
        "korean": "귀기",
        "hanja": "歸忌",
        "branches": [
          "丑",
          "寅",
          "子",
          "丑",
          "寅",
          "子",
          "丑",
          "寅",
          "子",
          "丑",
          "寅",
          "子"
        ]
      },
      {
        "id": "haeil",
        "korean": "돼지날",
        "hanja": "亥日",
        "branches": [
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥",
          "亥"
        ]
      },
      {
        "id": "sail",
        "korean": "뱀날",
        "hanja": "巳日",
        "branches": [
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳",
          "巳"
        ]
      }
    ],
    "sources": [
      {
        "id": "DV-D66",
        "locator": "卷三~卷六 義例, 卷十一 用事"
      }
    ],
    "references": []
  }
];
