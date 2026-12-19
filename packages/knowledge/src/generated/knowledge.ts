// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { KnowledgeBundle } from '../schema';

export const KNOWLEDGE: KnowledgeBundle = {
  "glossaries": [
    {
      "kind": "glossary",
      "id": "foundations",
      "title": "기초 용어",
      "entries": [
        {
          "id": "myeongnihak",
          "term": "명리학",
          "hanja": "命理學",
          "easy": "태어난 해·달·날·시를 간지로 바꿔, 타고난 성향과 운의 흐름을 살피는 전통 학문입니다.",
          "expert": "연월일시를 천간·지지로 나타낸 사주를 음양오행으로 해석해 당사자의 성격·적성과 운의 흐름을 살핀다. 서자평 이전의 고법과 이후의 신법으로 나뉘며, 현대 명리학은 서자평이 창시한 자평명리학을 근간으로 한다.",
          "related": [
            "gobeop",
            "sinbeop",
            "saju"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62, p.70"
            }
          ],
          "references": []
        },
        {
          "id": "gobeop",
          "term": "고법 명리",
          "hanja": "古法",
          "easy": "서자평 이전의 옛 명리 방식으로, 태어난 해를 중심으로 사주를 보았습니다.",
          "expert": "삼명학·녹명학이라고도 한다. 연주를 본(本)으로 삼고 납음오행을 인원(人元)으로 썼으며, 수태한 달(태월)까지 다섯 기둥을 보고 12운성과 신살로 길흉을 판단했다. 신살이 100여 종, 격국이 20~30여 개에 이르러 간명법이 복잡했다.",
          "related": [
            "sinbeop",
            "sinsal",
            "sibi-unseong"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62~63"
            }
          ],
          "references": []
        },
        {
          "id": "sinbeop",
          "term": "신법 명리",
          "hanja": "新法",
          "easy": "오늘날 쓰이는 명리의 기본 방식으로, 태어난 날의 천간(일간)을 '나'로 보고 해석합니다.",
          "expert": "자평학이라고도 한다. 오대 말~남송의 서자평·서승이 일간을 사주 당사자의 주체로 보는 간명법을 완성했다. 고법과 달리 납음 대신 지장간의 정오행을 쓰고, 일간 중심의 생극 관계를 십성으로 체계화하며, 월령을 중심으로 격국을 정한다.",
          "related": [
            "gobeop",
            "ilgan",
            "sipseong",
            "jijanggan",
            "wollyeong"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62~63, p.67~68"
            }
          ],
          "references": []
        },
        {
          "id": "eumyang",
          "term": "음양",
          "hanja": "陰陽",
          "easy": "기운을 서로 짝을 이루는 두 성질, 양(陽)과 음(陰)으로 나누어 보는 생각입니다. 천간과 지지도 각각 양과 음으로 나뉩니다.",
          "expert": "고법·신법 모두 음양오행과 천간지지를 근본 체계로 삼는다. 천간·지지는 양과 음으로 나뉘며, 예를 들어 辰·戌의 본기는 양토 戊, 丑·未의 본기는 음토 己다. 12운성에서 음간을 양간과 반대 방향으로 셀지는 학파마다 다르다.",
          "related": [
            "ohaeng",
            "cheongan",
            "jiji",
            "eumsaeng-yangsa"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.70"
            },
            {
              "id": "SJ-P17",
              "locator": "p.261~262, p.271"
            },
            {
              "id": "SJ-P20",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "ohaeng",
          "term": "오행",
          "hanja": "五行",
          "easy": "모든 기운을 나무(木)·불(火)·흙(土)·쇠(金)·물(水) 다섯 가지로 나누어 보는 생각입니다. 서로 살리기도 하고(생) 누르기도 합니다(극).",
          "expert": "신법은 일간을 중심으로 한 음양오행의 생극 관계를 십성으로 체계화했다. 고전은 오행이 1년에 각 72일씩 용사한다고 보았고, 토는 네 계절 끝에 18일씩 왕하다는 토왕사계설로 배분했다.",
          "related": [
            "eumyang",
            "sipseong",
            "towang-sagye"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62"
            },
            {
              "id": "SJ-P17",
              "locator": "p.264~265"
            },
            {
              "id": "SJ-P18",
              "locator": "p.204~205"
            }
          ],
          "references": [
            {
              "id": "CM-B01"
            }
          ]
        },
        {
          "id": "cheongan",
          "term": "천간",
          "hanja": "天干",
          "easy": "甲·乙·丙·丁·戊·己·庚·辛·壬·癸 열 글자입니다. 사주 각 기둥의 윗글자로, 하늘의 기운을 나타냅니다.",
          "expert": "삼원론에서 천원(天元)에 해당한다. 맑고 가벼운 하늘의 기에 대응하므로 하나의 천간은 한 종류의 오행만 나타낸다. 신법은 천간 가운데 일간을 사주 당사자로 본다.",
          "related": [
            "jiji",
            "ganji",
            "ilgan"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.256, p.262"
            },
            {
              "id": "SJ-P18",
              "locator": "p.204"
            }
          ],
          "references": []
        },
        {
          "id": "jiji",
          "term": "지지",
          "hanja": "地支",
          "easy": "子·丑·寅·卯·辰·巳·午·未·申·酉·戌·亥 열두 글자입니다. 사주 각 기둥의 아랫글자로, 땅의 기운과 달·시간을 나타냅니다.",
          "expert": "삼원론에서 지원(地元)에 해당한다. 무겁고 탁한 땅의 기에 대응해 하나의 지지가 여러 오행을 품으며, 지지마다 1년 중 한 달에 대응한다. 지지 속에 품은 천간을 지장간이라 한다.",
          "related": [
            "cheongan",
            "ganji",
            "jijanggan",
            "sijin"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.256, p.262"
            },
            {
              "id": "SJ-P18",
              "locator": "p.204"
            }
          ],
          "references": []
        },
        {
          "id": "ganji",
          "term": "간지(육십갑자)",
          "hanja": "干支·六十甲子",
          "easy": "천간 하나와 지지 하나를 짝지은 것입니다. 甲子부터 癸亥까지 60가지가 차례로 돌아가며, 해·달·날·시를 이 이름으로 부릅니다.",
          "expert": "천간 10개와 지지 12개를 차례로 짝지으면 60번째에 처음 조합으로 돌아온다(육십갑자). 사주의 네 기둥은 모두 육십갑자 가운데 하나이며, 한국천문연구원은 날짜마다 해·달·날의 간지(세차·월건·일진)를 제공한다. 공망 같은 개념은 육십갑자가 만들어지는 과정에서 도출된다.",
          "related": [
            "cheongan",
            "jiji",
            "saju",
            "gongmang"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62"
            },
            {
              "id": "DV-D01",
              "locator": "활용가이드 응답 항목(lunSecha·lunWolgeon·lunIljin)"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "saju",
          "term": "사주",
          "hanja": "四柱",
          "easy": "태어난 해·달·날·시를 각각 간지 하나로 나타낸 네 기둥(연주·월주·일주·시주)입니다.",
          "expert": "신법은 연·월·일·시 네 기둥을 보지만, 고법은 태월까지 다섯 기둥을 보았다. 간명은 네 기둥의 천간·지지와 그 안의 지장간을 함께 살피는 것이 기본이다.",
          "related": [
            "palja",
            "ganji",
            "myeongnihak"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62, p.67~68"
            }
          ],
          "references": []
        },
        {
          "id": "palja",
          "term": "팔자",
          "hanja": "八字",
          "easy": "사주 네 기둥의 천간과 지지를 합한 여덟 글자입니다.",
          "expert": "신법 간명은 일간을 기준으로 팔자와 간지를 펼쳐 놓고 천간·지지와 그 안의 지장간을 함께 살핀다.",
          "related": [
            "saju",
            "ilgan"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.67~68"
            }
          ],
          "references": []
        },
        {
          "id": "ilgan",
          "term": "일간",
          "hanja": "日干",
          "easy": "태어난 날 기둥의 윗글자(천간)로, 사주에서 '나'를 뜻합니다.",
          "expert": "서자평 이후 신법은 연주 중심(연본)에서 일간 중심(일간위주)으로 바꾸어 일간을 사주 당사자의 주체로 본다. 나머지 간지는 일간과의 생극제화에 따라 십성으로 해석한다.",
          "related": [
            "sinbeop",
            "sipseong",
            "cheongan"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62~63, p.67"
            }
          ],
          "references": []
        },
        {
          "id": "sipseong",
          "term": "십성(십신)",
          "hanja": "十星·十神",
          "easy": "일간(나)과 다른 글자 사이의 관계를 관·인·재·식·비 같은 이름으로 나눈 것입니다.",
          "expert": "신법이 일간 중심의 음양오행 생극 관계를 술어로 체계화한 개념이다. 일간을 기준으로 나머지 간지가 관(官)·인(印)·재(財)·식(食)·비(比) 등의 성질을 가지며, 자평명리는 특히 관과 재를 중시했다. 고법이 신살로 보던 관계를 신법은 십성으로 본다.",
          "related": [
            "ilgan",
            "ohaeng",
            "gyeokguk",
            "bigyeon",
            "geopjae",
            "siksin",
            "sanggwan",
            "pyeonjae",
            "jeongjae",
            "pyeongwan",
            "jeonggwan",
            "pyeonin",
            "jeongin"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.62, p.67~68"
            },
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            }
          ],
          "references": []
        },
        {
          "id": "wollyeong",
          "term": "월령",
          "hanja": "月令",
          "easy": "태어난 달의 기운으로, 사주에서 계절의 힘을 나타냅니다. 태어난 달의 지지(월지)가 이를 맡습니다.",
          "expert": "월지는 원래 계절 안에서 달의 순서를 뜻했으나, 오대 이후 신법에서 지장간과 결합해 월지장간·월률분야로 확장되며 의미가 복잡해졌다. 신법은 월령을 중심으로 격국을 정하며, 월지는 월령·제강(提綱)의 의미를 가진다.",
          "related": [
            "wollyul-bunya",
            "gyeokguk",
            "jijanggan"
          ],
          "sources": [
            {
              "id": "SJ-P19",
              "locator": "초록"
            },
            {
              "id": "SJ-P07",
              "locator": "p.62"
            },
            {
              "id": "SJ-P08",
              "locator": "초록"
            }
          ],
          "references": []
        }
      ]
    },
    {
      "kind": "glossary",
      "id": "gyeokguk-yongsin",
      "title": "격국·용신 용어",
      "entries": [
        {
          "id": "gyeokguk",
          "term": "격국",
          "hanja": "格局",
          "easy": "사주의 짜임새를 몇 가지 유형으로 나눈 것입니다. 주로 태어난 달의 기운을 중심으로 정합니다.",
          "expert": "자평명리는 월령과 십성을 중심으로 정관격·정인격·재격·식신격(사길신)과 칠살격·상관격·편인격·양인격(사흉신)의 팔정격, 그리고 변격·외격을 두었다. 월지 지장간 가운데 천간에 투출한 것으로 정하는 투간파와 사령으로 정하는 사령파가 있다. 격국용신론은 사시의 명령을 받아들인 이론이라는 연구가 있다.",
          "related": [
            "yongsin",
            "tugan",
            "saryeong",
            "wollyeong",
            "sipseong"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.68"
            },
            {
              "id": "SJ-P18",
              "locator": "p.204"
            },
            {
              "id": "SJ-P08",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "yongsin",
          "term": "용신",
          "hanja": "用神",
          "easy": "사주에서 균형을 맞추기 위해 필요한 기운입니다.",
          "expert": "일간의 역량을 헤아려 음양의 균형과 오행의 조화를 기준으로 정한다. 정하는 방법으로 억부·통관·조후·병약 등이 있다. 이 서비스는 억부를 기본으로 하고 조후를 함께 보여 주며, 격국은 전문가 모드에서 보여 준다.",
          "related": [
            "eokbu",
            "johu",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P12",
              "locator": "초록"
            },
            {
              "id": "SJ-P08",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "eokbu",
          "term": "억부",
          "hanja": "抑扶",
          "easy": "일간의 힘이 강하면 덜어 주고 약하면 도와 균형을 맞추는 쪽으로 용신을 정하는 방법입니다. 이 서비스의 기본 방법입니다.",
          "expert": "『적천수』 계열이 취하는 용신법 가운데 하나로 꼽힌다. 이름은 누를 억(抑)과 도울 부(扶)에서 왔다.",
          "related": [
            "yongsin",
            "johu"
          ],
          "sources": [
            {
              "id": "SJ-P12",
              "locator": "초록"
            }
          ],
          "references": [
            {
              "id": "SJ-B03"
            },
            {
              "id": "SJ-P11"
            }
          ]
        },
        {
          "id": "johu",
          "term": "조후",
          "hanja": "調候",
          "easy": "태어난 달(계절)에 따라 일간에게 필요한 기운을 정하는 방법입니다. 이 서비스는 억부와 함께 보여 줍니다.",
          "expert": "『궁통보감』은 십간을 열두 달에 배치해 주용신과 보좌용신을 두며, 조후용신을 기반으로 하되 오행의 기능적 역할도 함께 본다. 예를 들어 가을 甲木은 계절로 보면 庚金을, 기능으로 보면 丁火를 먼저 쓴다는 해석이 제시된다.",
          "related": [
            "yongsin",
            "eokbu",
            "wollyeong"
          ],
          "sources": [
            {
              "id": "SJ-P12",
              "locator": "초록"
            }
          ],
          "references": [
            {
              "id": "SJ-B11"
            },
            {
              "id": "SJ-B12"
            }
          ]
        }
      ]
    },
    {
      "kind": "glossary",
      "id": "hidden-stems-terms",
      "title": "지장간 용어",
      "entries": [
        {
          "id": "jijanggan",
          "term": "지장간",
          "hanja": "支藏干",
          "easy": "지지 속에 숨어 있는 천간입니다. 하나의 지지는 여러 기운을 함께 품고 있어, 그 기운을 천간으로 나타냅니다.",
          "expert": "지지장간·지지암장의 준말로, 삼원론에서 천원(천간)·지원(지지)과 함께 인원(人元)이 된다. 월지에 있는 것을 월률분야, 다른 지지에 있는 것을 인원용사라 한다. 고법은 납음오행을 인원으로 썼으나 신법은 지장간을 인원으로 바꾸었다. 문헌마다 구성과 날수 배속이 다르며, 이 서비스는 현대 보편표를 기본으로 한다.",
          "related": [
            "yeogi",
            "junggi",
            "jeonggi",
            "saryeong",
            "wollyul-bunya",
            "inwon-yongsa"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.256"
            },
            {
              "id": "SJ-P07",
              "locator": "p.62, p.67~68"
            },
            {
              "id": "SJ-P18",
              "locator": "p.204, <표Ⅱ-1> p.209"
            },
            {
              "id": "SJ-P19",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "yeogi",
          "term": "여기",
          "hanja": "餘氣",
          "easy": "지장간 가운데 지난달의 기운이 남아 있는 부분입니다.",
          "expert": "전월 지지의 오행과 같은 오행의 천간을 배치한 것으로, 전월의 여분이 되는 기다. 예를 들어 寅월의 戊土는 丑월의 여기다. 현대 보편표에서 寅·申·巳·亥의 여기는 戊土 7일이지만, 寅·申은 앞 달(丑·未)을 따라 己土가 더 논리적이라는 주장도 있다.",
          "related": [
            "jijanggan",
            "junggi",
            "jeonggi"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.263, p.272"
            },
            {
              "id": "SJ-P18",
              "locator": "p.209~210"
            }
          ],
          "references": []
        },
        {
          "id": "junggi",
          "term": "중기",
          "hanja": "中氣",
          "easy": "지장간 가운데 가운데 자리의 기운으로, 삼합이나 다가올 계절과 관련된 기운입니다.",
          "expert": "삼합화국(三合化局)의 오행에 해당하는 천간을 배치한 것이다. 사맹지(寅·巳·申·亥)의 중기는 다음 계절의 양간으로, 그 양간의 장생지가 된다. 子·卯·酉에는 중기가 없다. 다만 구성 원리로는 본기만 둔다고 설명하는 반면(SJ-P17), 현대 보편표는 여기(壬·甲·庚) 10일과 본기 20일을 배정한다(SJ-P18).",
          "related": [
            "jijanggan",
            "samhap",
            "yeogi",
            "jeonggi"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.272"
            },
            {
              "id": "SJ-P18",
              "locator": "<표Ⅱ-1> p.209"
            }
          ],
          "references": []
        },
        {
          "id": "jeonggi",
          "term": "정기(본기)",
          "hanja": "正氣·本氣",
          "easy": "지장간 가운데 그 지지의 본래 기운이며, 가장 많은 날 동안 힘을 씁니다.",
          "expert": "지지의 오행과 같은 오행의 천간을 배치한 것이다. 각 지지에 소장된 오행 가운데 가장 많은 날을 주관하는 기가 본기로, 예를 들어 寅월은 16일을 주관하는 甲木이 본기다. 『명리약언』은 날수로 나누지 말고 본기를 위주로 보라고 했다.",
          "related": [
            "jijanggan",
            "yeogi",
            "junggi"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.263, p.272"
            },
            {
              "id": "SJ-P18",
              "locator": "p.208"
            }
          ],
          "references": []
        },
        {
          "id": "saryeong",
          "term": "사령",
          "hanja": "司令",
          "easy": "한 달 안에서 날짜에 따라 지장간 가운데 어느 천간이 힘을 맡는지를 말합니다.",
          "expert": "예를 들어 寅월은 초반 7일 戊土, 다음 7일 丙火, 나머지 16일 甲木이 사령한다. 『연해자평』은 子월 1~10일 출생은 壬水, 11~30일 출생은 癸水를 취하라고 했다. 사령으로 격을 취하는 사령파(『연해자평』·『적천수천미』)와 투간으로 취하는 투간파(『자평진전』)가 있다.",
          "related": [
            "jijanggan",
            "tugan",
            "wollyul-bunya",
            "jeorip"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.263"
            },
            {
              "id": "SJ-P18",
              "locator": "p.204, p.206"
            }
          ],
          "references": []
        },
        {
          "id": "wollyul-bunya",
          "term": "월률분야",
          "hanja": "月律分野",
          "easy": "태어난 달의 지지(월지)에 숨은 천간들이 그 달을 며칠씩 나누어 맡는지를 정한 표입니다.",
          "expert": "월지의 지장간을 가리킨다. 『연해자평』 월률분야지도는 달마다 31일씩 1년 372일을 배정했고, 『삼명통회』(360·356일), 『적천수천미』(360일), 현대 보편표(360일) 등 문헌마다 날수가 다르다. 배속된 날수가 역법과 맞지 않는다는 비판도 있다.",
          "related": [
            "saryeong",
            "inwon-yongsa",
            "jijanggan"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.256, 표1 p.259"
            },
            {
              "id": "SJ-P18",
              "locator": "p.206~210"
            }
          ],
          "references": []
        },
        {
          "id": "inwon-yongsa",
          "term": "인원용사",
          "hanja": "人元用事",
          "easy": "태어난 달 이외의 지지(해·날·시의 지지)에 숨은 천간을 말합니다.",
          "expert": "월률분야가 월지에 한정된다면 인원용사는 월지를 제외한 연·일·시지에 적용하는 지장간이다. 열두 지지의 지장간은 모두 월률분야가 될 수도, 인원용사가 될 수도 있다. 지장간의 날수 배속 전반을 인원용사라는 이름으로 논하기도 한다.",
          "related": [
            "wollyul-bunya",
            "jijanggan"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.256"
            },
            {
              "id": "SJ-P18",
              "locator": "p.207"
            }
          ],
          "references": []
        },
        {
          "id": "tugan",
          "term": "투간(투출)",
          "hanja": "透干·透出",
          "easy": "지지 속에 숨은 천간이 사주의 천간 자리에도 드러나 있는 것입니다.",
          "expert": "『자평진전』은 월지 지장간 가운데 천간으로 투출한 것으로 격을 정한다(투간파). 날수 배속이 역법과 맞지 않으므로 사령보다 투간·회합으로 격을 취하는 것이 더 논리적이라는 연구가 있다. 이 서비스의 격국 기본 기준은 투간이다.",
          "related": [
            "saryeong",
            "gyeokguk",
            "jijanggan"
          ],
          "sources": [
            {
              "id": "SJ-P18",
              "locator": "p.204, p.210"
            },
            {
              "id": "SJ-P08",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "saengji-wangji-goji",
          "term": "생지·왕지·고지(사맹·사중·사고)",
          "hanja": "生地·旺地·庫地",
          "easy": "열두 지지를 세 무리로 나눈 것입니다. 계절이 시작되는 寅·巳·申·亥, 계절이 한창인 子·午·卯·酉, 계절이 끝나는 辰·戌·丑·未입니다.",
          "expert": "사맹지(寅·巳·申·亥)는 여기 戊土, 다음 계절의 양간(중기), 해당 계절의 양간(본기)을 품는다. 사중지(子·午·卯·酉)는 구성 원리상 본기만 두되 午는 화토동궁설로 丁·己를 품으며, 현대 보편표는 子·卯·酉에 여기도 10일씩 배정한다. 사고지(辰·戌·丑·未)는 전 계절의 고지, 해당 계절의 여기, 토의 본기를 품는다. 지장간 날수 배속을 이 세 무리로 나누어 설명하는 연구도 있다.",
          "related": [
            "jijanggan",
            "towang-sagye",
            "hwato-donggung"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.271~273, 표7"
            },
            {
              "id": "SJ-P18",
              "locator": "<표Ⅱ-1> p.209"
            },
            {
              "id": "SJ-P16",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "towang-sagye",
          "term": "토왕사계",
          "hanja": "土旺四季",
          "easy": "흙(土)의 기운은 따로 계절을 갖지 않고, 네 계절의 끝마다 18일씩 힘을 쓴다는 생각입니다.",
          "expert": "『백호통의』는 토가 사계절에 각 18일씩 왕하다고 했다. 1년 360일을 오행으로 나눈 72일을 넷으로 나눈 값이다. 지장간에서 辰·戌·丑·未의 토(본기)가 모두 18일로 되어 있는 것이 이 설과 일치한다.",
          "related": [
            "ohaeng",
            "saengji-wangji-goji"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.264~265"
            },
            {
              "id": "SJ-P18",
              "locator": "p.205"
            }
          ],
          "references": []
        },
        {
          "id": "hwato-donggung",
          "term": "화토동궁",
          "hanja": "火土同宮",
          "easy": "불(火)과 흙(土)을 한집에 있는 같은 무리로 보는 생각입니다. 午의 지장간에 己土가 들어가는 근거로 쓰입니다.",
          "expert": "子·午·卯·酉 가운데 午만 丁·己 두 천간을 품는 이유로 화토동궁설이 제시된다. 亥에 戊土를 넣지 않는 문헌의 근거로 언급되기도 한다. 반면 午의 己土는 논리적 근거가 미약하다는 비판도 있다. 12운성에서는 신법(자평학)이 화토동궁(戊는 丙, 己는 丁과 같음)을, 고법(삼명학)이 수토동궁(戊는 壬, 己는 癸와 같음)을 주장하며, 현대 명리학은 화토동궁이 다수설이다.",
          "related": [
            "saengji-wangji-goji",
            "jijanggan",
            "sibi-unseong"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.260, p.271"
            },
            {
              "id": "SJ-P18",
              "locator": "p.210"
            },
            {
              "id": "SJ-P22",
              "locator": "p.143"
            }
          ],
          "references": []
        }
      ]
    },
    {
      "kind": "glossary",
      "id": "relations",
      "title": "관계 용어",
      "entries": [
        {
          "id": "sibi-unseong",
          "term": "12운성(십이운성)",
          "hanja": "十二運星",
          "easy": "천간의 기운이 열두 지지를 지나며 태어나고, 자라고, 왕성해지고, 쇠하는 흐름을 열두 단계로 나타낸 것입니다.",
          "expert": "오행이 열두 생사(生死)의 자리를 돈다는 사고에서 나왔으며, 『회남자』에서 지지삼합 이론과 함께 처음 나타났다. 장생·목욕·관대·건록·제왕·쇠·병·사·묘·절·태·양의 순서로 돌며, 생·관·왕·쇠·묘 같은 단계가 지장간·지지삼합과 서로 연관된다. 고법은 연간(녹)을, 신법은 일간을 기준으로 본다. 음간을 거꾸로 셀지(음생양사), 양간과 함께 볼지(동생동사), 토를 화에 붙일지(화토동궁) 수에 붙일지(수토동궁)를 두고 학파가 갈린다. 신살처럼 자체 길흉이 통변에 결정적이지 않은 보조적 간법이며, 판단의 원칙은 격국과 용신이라는 견해가 있다.",
          "related": [
            "eumsaeng-yangsa",
            "hwato-donggung",
            "samhap",
            "jijanggan",
            "unseong-jangsaeng",
            "unseong-jewang",
            "unseong-myo"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.264"
            },
            {
              "id": "SJ-P07",
              "locator": "p.69~70"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141~143"
            },
            {
              "id": "SJ-P20",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "eumsaeng-yangsa",
          "term": "음생양사(양순음역)",
          "hanja": "陰生陽死·陽順陰逆",
          "easy": "12운성을 셀 때 양의 천간은 순서대로, 음의 천간은 거꾸로 세는 방식입니다. 이 서비스의 기본값입니다.",
          "expert": "음간의 12운성이 양간과 반대 방향으로 진행한다고 보는 설이다. 양간이 사(死)가 되는 자리에서 같은 오행의 음간이 장생하고(陽死陰生), 양간이 건록일 때 음간은 제왕이 된다. 『연해자평』 「논천간생왕사절」이 이를 제시했고, 『정선명리약언』은 음양을 나누지 않는 음양동생동사설을 주장했다. 음간 역행에 보이는 오류는 고전이 이치를 정확히 설명하지 못한 데서 비롯된 것이며 음포태 자체가 잘못된 것은 아니라는 연구가 있다.",
          "related": [
            "sibi-unseong",
            "eumyang"
          ],
          "sources": [
            {
              "id": "SJ-P22",
              "locator": "p.141~142"
            },
            {
              "id": "SJ-P20",
              "locator": "초록"
            },
            {
              "id": "SJ-P07",
              "locator": "p.70"
            }
          ],
          "references": [
            {
              "id": "SJ-P21"
            }
          ]
        },
        {
          "id": "samhap",
          "term": "삼합",
          "hanja": "三合",
          "easy": "세 지지가 모여 하나의 오행 기운을 이루는 관계입니다.",
          "expert": "지지삼합의 생(生)·왕(旺)·묘(墓)는 지장간의 골간이 되며, 지장간의 중기는 삼합화국의 오행에 해당하는 천간이다. 역마·도화 같은 신살은 생년 또는 생일 지지의 삼합과 12운성의 관계에서 도출된다.",
          "related": [
            "junggi",
            "sibi-unseong",
            "yeokma",
            "dohwa"
          ],
          "sources": [
            {
              "id": "SJ-P17",
              "locator": "p.264, p.272"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "cheongan-hap",
          "term": "천간합(합화)",
          "hanja": "天干合·合化",
          "easy": "두 천간이 서로 끌어당겨 묶이는 관계입니다. 조건이 맞으면 묶인 천간이 다른 오행으로 바뀌기도 합니다(합화).",
          "expert": "합은 화합·친근감 같은 성질로 해석되며, 천간합으로 오행이 변하는 것을 합화라 한다. 하나를 둘이 다투는 쟁합·분합이나 거리가 먼 요합은 합화가 어렵고, 지지의 록·왕에 뿌리를 둔 천간은 합에 잘 응하지 않는다는 연구가 있다. 합화가 성립하면 용신 판단도 달라질 수 있다.",
          "related": [
            "chung",
            "yongsin"
          ],
          "sources": [
            {
              "id": "SJ-P14",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "chung",
          "term": "충",
          "hanja": "沖",
          "easy": "두 글자가 서로 부딪히는 관계입니다. 변화나 움직임이 생기기 쉬운 것으로 봅니다.",
          "expert": "천간충은 불화·변동 같은 성질로 해석된다. 지지 사이에도 충이 있으며, 원진은 생일 지지의 삼합과 지지충의 관계에서 도출된다. 한 천간에 합과 충이 함께 걸리면 둘 다 풀릴 수 있다는 연구가 있다.",
          "related": [
            "cheongan-hap",
            "wonjin"
          ],
          "sources": [
            {
              "id": "SJ-P14",
              "locator": "초록"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "gongmang",
          "term": "공망",
          "hanja": "空亡",
          "easy": "천간 10개와 지지 12개를 짝지을 때 짝을 얻지 못하고 남는 두 지지를 말합니다. '비어 있다'는 뜻입니다.",
          "expert": "천간과 지지가 육십갑자를 만드는 과정에서 도출되는 개념이다. 고법에서 신살과 함께 쓰였고 서자평도 간명에 활용했으나, 기준의 변화는 모호하다. 이 서비스는 원국 분석의 참고 항목으로 표시한다.",
          "related": [
            "ganji",
            "sinsal"
          ],
          "sources": [
            {
              "id": "SJ-P23",
              "locator": "초록"
            },
            {
              "id": "SJ-P07",
              "locator": "p.65, p.68, p.70"
            }
          ],
          "references": []
        }
      ]
    },
    {
      "kind": "glossary",
      "id": "sinsal-terms",
      "title": "신살 용어",
      "entries": [
        {
          "id": "sinsal",
          "term": "신살",
          "hanja": "神殺·神煞",
          "easy": "사주의 특정 글자 조합에 붙는 전통적인 이름표로, 좋은 뜻(길신)과 조심할 뜻(흉살)이 있습니다. 이 서비스는 참고 정보로만 보여 줍니다.",
          "expert": "천을귀인 같은 길신류와 괴강 같은 흉살류를 함께 일컫는다. 명리학에서만 100여 종이 넘어 모두 적용하기 어렵다. 고법에서는 중요한 간명 요소였으나 신법에서는 논리적 오류를 지적받으며 지위가 낮아졌다. 『연해자평』·『명리정종』·『삼명통회』는 신살을 긍정하고, 『명리약언』·『자평진전』·『적천수천미』는 부정한다. 신살은 사주 배합에 따른 보조 역할로 보아야 한다는 견해가 있다.",
          "related": [
            "cheoneul-gwiin",
            "yeokma",
            "dohwa",
            "hwagae",
            "yangin",
            "goegang",
            "baekho",
            "wonjin",
            "gongmang"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.65, p.69~70"
            },
            {
              "id": "SJ-P24",
              "locator": "초록"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "cheoneul-gwiin",
          "term": "천을귀인",
          "hanja": "天乙貴人",
          "easy": "대표적인 길신(좋은 뜻의 신살)입니다. 일간을 기준으로 특정 지지가 있으면 붙습니다.",
          "expert": "대표적인 길신이다. 고법은 연간을, 신법은 일간을 기준으로 삼는다고 보는 것이 타당하다는 연구가 있다. 선후천팔괘와 천간합의 관계에서 도출된다. 이 서비스는 일간 기준을 기본으로 하고, 전문가 모드에서 연간 기준을 함께 보여 준다.",
          "related": [
            "sinsal"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.69~70"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "yeokma",
          "term": "역마",
          "hanja": "驛馬",
          "easy": "寅·申·巳·亥에 나타나는 신살로, 고전에서는 길신으로 분류합니다. 이름은 역참의 말(驛馬)에서 왔습니다.",
          "expert": "寅申巳亥조의 대표 길신이다. 생년 또는 생일 지지의 삼합과 12운성의 관계에서 도출된다. 이 서비스는 일지 삼합 기준을 기본으로 하고, 연지 기준을 함께 보여 준다.",
          "related": [
            "sinsal",
            "samhap"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.65"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "dohwa",
          "term": "도화(함지)",
          "hanja": "桃花·咸池",
          "easy": "子·午·卯·酉에 나타나는 신살입니다. 함지살이라고도 합니다.",
          "expert": "子午卯酉조에 속하는 신살로 함지살이라고도 한다. 생년 또는 생일 지지의 삼합과 12운성의 관계에서 도출되며, 현대 명리에서는 일지를 기준으로 다른 지지의 도화를 찾는 경우가 많다.",
          "related": [
            "sinsal",
            "samhap"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.65, p.70"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "hwagae",
          "term": "화개",
          "hanja": "華蓋",
          "easy": "辰·戌·丑·未에 나타나는 신살입니다.",
          "expert": "辰戌丑未조에 속하는 대표 신살로, 같은 조에 백호·반안·천살·월살이 함께 분류된다.",
          "related": [
            "sinsal",
            "baekho"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.65"
            }
          ],
          "references": []
        },
        {
          "id": "yangin",
          "term": "양인",
          "hanja": "羊刃",
          "easy": "子·午·卯·酉에 나타나는 신살로, 고전에서는 격국의 하나(양인격)로도 다룹니다.",
          "expert": "子午卯酉조에 속하는 신살이며, 서자평이 간명에 활용한 신살 가운데 하나다. 자평명리 격국론에서는 양인격이 팔정격 가운데 사흉신류로 분류된다.",
          "related": [
            "sinsal",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.65, p.68"
            }
          ],
          "references": []
        },
        {
          "id": "goegang",
          "term": "괴강",
          "hanja": "魁罡",
          "easy": "흉살로 분류되는 신살입니다. 신살은 보조 지표이므로 이것만으로 좋고 나쁨을 판단하지 않습니다.",
          "expert": "서자평이 활용한 신살이며 흉살류의 예로 꼽힌다. 천간합과 연관된 오기경천·오운의 관계에서 도출된다는 연구가 있다. 시대가 달라진 만큼 흉살의 의미는 달리 해석해야 한다는 견해도 있다.",
          "related": [
            "sinsal"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.68~69"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "baekho",
          "term": "백호",
          "hanja": "白虎",
          "easy": "흉살로 분류되는 신살이며 辰·戌·丑·未와 관련됩니다. 신살은 보조 지표이므로 이것만으로 좋고 나쁨을 판단하지 않습니다.",
          "expert": "辰戌丑未조에 속하는 신살이다. 후천팔괘에 중궁을 더한 구궁과 육십갑자의 배속 관계에서 도출된다는 연구가 있다.",
          "related": [
            "sinsal",
            "hwagae"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.65"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": [
            {
              "id": "SJ-P31"
            }
          ]
        },
        {
          "id": "wonjin",
          "term": "원진",
          "hanja": "元嗔·怨嗔",
          "easy": "두 지지 사이의 꺼리는 관계를 나타내는 신살입니다.",
          "expert": "서자평이 간명에 활용한 신살 가운데 하나다. 생일 지지의 삼합과 지지충의 관계에서 도출된다는 연구가 있다.",
          "related": [
            "sinsal",
            "chung"
          ],
          "sources": [
            {
              "id": "SJ-P07",
              "locator": "p.68"
            },
            {
              "id": "SJ-P23",
              "locator": "초록"
            }
          ],
          "references": []
        }
      ]
    },
    {
      "kind": "glossary",
      "id": "ten-gods-terms",
      "title": "십신 용어",
      "entries": [
        {
          "id": "bigyeon",
          "term": "비견",
          "hanja": "比肩",
          "easy": "일간(나)과 오행도 같고 음양도 같은 글자입니다. 나와 같은 기운을 나타냅니다.",
          "expert": "일간과 같은 오행이면서 음양이 같은 십성이다. 겁재와 함께 비겁으로 묶인다.",
          "related": [
            "sipseong",
            "geopjae"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            }
          ],
          "references": []
        },
        {
          "id": "geopjae",
          "term": "겁재",
          "hanja": "劫財",
          "easy": "일간(나)과 오행은 같지만 음양이 다른 글자입니다.",
          "expert": "일간과 오행은 같고 음양이 다른 십성이다. 비견과 함께 비겁으로 묶인다. 『자평삼명통변연원』의 십신 목록에서는 패재(양인)라는 이름으로 나온다.",
          "related": [
            "sipseong",
            "bigyeon",
            "yangin"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P34",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "siksin",
          "term": "식신",
          "hanja": "食神",
          "easy": "일간(나)이 생해 주는 오행 가운데, 음양이 나와 같은 글자입니다.",
          "expert": "일간이 생하는 오행이면서 음양이 같은 십성이다. 상관과 함께 식상으로 묶인다. 자평명리 격국론에서 식신격은 팔정격 가운데 사길신류로 분류된다.",
          "related": [
            "sipseong",
            "sanggwan",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "references": []
        },
        {
          "id": "sanggwan",
          "term": "상관",
          "hanja": "傷官",
          "easy": "일간(나)이 생해 주는 오행 가운데, 음양이 나와 다른 글자입니다.",
          "expert": "일간이 생하는 오행이면서 음양이 다른 십성이다. 식신과 함께 식상으로 묶인다. 자평명리 격국론에서 상관격은 팔정격 가운데 사흉신류로 분류된다.",
          "related": [
            "sipseong",
            "siksin",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "references": []
        },
        {
          "id": "pyeonjae",
          "term": "편재",
          "hanja": "偏財",
          "easy": "일간(나)이 누르는(극하는) 오행 가운데, 음양이 나와 같은 글자입니다.",
          "expert": "일간이 극하는 오행이면서 음양이 같은 십성이다. 정재와 함께 재성으로 묶인다.",
          "related": [
            "sipseong",
            "jeongjae"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            }
          ],
          "references": []
        },
        {
          "id": "jeongjae",
          "term": "정재",
          "hanja": "正財",
          "easy": "일간(나)이 누르는(극하는) 오행 가운데, 음양이 나와 다른 글자입니다.",
          "expert": "일간이 극하는 오행이면서 음양이 다른 십성이다. 편재와 함께 재성으로 묶인다. 자평명리 격국론에서 재격은 팔정격 가운데 사길신류로 분류된다.",
          "related": [
            "sipseong",
            "pyeonjae",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "references": []
        },
        {
          "id": "pyeongwan",
          "term": "편관(칠살)",
          "hanja": "偏官·七殺",
          "easy": "일간(나)을 누르는(극하는) 오행 가운데, 음양이 나와 같은 글자입니다. 칠살이라고도 부릅니다.",
          "expert": "일간을 극하는 오행이면서 음양이 같은 십성이다. 정관과 함께 관성으로 묶인다. 자평명리 팔정격에는 칠살격이라는 이름으로 사흉신류에 들어 있다.",
          "related": [
            "sipseong",
            "jeonggwan",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "references": []
        },
        {
          "id": "jeonggwan",
          "term": "정관",
          "hanja": "正官",
          "easy": "일간(나)을 누르는(극하는) 오행 가운데, 음양이 나와 다른 글자입니다.",
          "expert": "일간을 극하는 오행이면서 음양이 다른 십성이다. 편관과 함께 관성으로 묶인다. 자평명리 격국론에서 정관격은 팔정격 가운데 사길신류로 분류된다.",
          "related": [
            "sipseong",
            "pyeongwan",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "references": []
        },
        {
          "id": "pyeonin",
          "term": "편인",
          "hanja": "偏印",
          "easy": "일간(나)을 생해 주는 오행 가운데, 음양이 나와 같은 글자입니다.",
          "expert": "일간을 생하는 오행이면서 음양이 같은 십성이다. 정인과 함께 인성으로 묶인다. 자평명리 격국론에서 편인격은 팔정격 가운데 사흉신류로 분류된다.",
          "related": [
            "sipseong",
            "jeongin",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "references": []
        },
        {
          "id": "jeongin",
          "term": "정인",
          "hanja": "正印",
          "easy": "일간(나)을 생해 주는 오행 가운데, 음양이 나와 다른 글자입니다.",
          "expert": "일간을 생하는 오행이면서 음양이 다른 십성이다. 편인과 함께 인성으로 묶인다. 자평명리 격국론에서 정인격은 팔정격 가운데 사길신류로 분류된다.",
          "related": [
            "sipseong",
            "pyeonin",
            "gyeokguk"
          ],
          "sources": [
            {
              "id": "SJ-P36",
              "locator": "p.26~27"
            },
            {
              "id": "CM-D07",
              "locator": "「십성의 분류」 표"
            },
            {
              "id": "SJ-P07",
              "locator": "p.68"
            }
          ],
          "references": []
        }
      ]
    },
    {
      "kind": "glossary",
      "id": "time-calendar",
      "title": "시간·역법 용어",
      "entries": [
        {
          "id": "jeolgi",
          "term": "절기(24절기)",
          "hanja": "節氣",
          "easy": "태양의 위치를 기준으로 한 해를 스물네 마디로 나눈 것입니다. 입춘·경칩·춘분 같은 이름이 있습니다.",
          "expert": "한국천문연구원은 24절기마다 태양황경(도)과 한국표준시 기준 시각을 발표한다(예를 들어 경칩 345°, 춘분 0°). 명리학에서 해의 시작(세수)은 첫 절기의 입절을 기준으로 한다는 연구가 있다. 이 서비스는 연주를 입춘, 월주를 12절의 절입으로 나눈다(PRD FR-CAL-05·06).",
          "related": [
            "jeorip"
          ],
          "sources": [
            {
              "id": "DV-D02",
              "locator": "활용가이드 24절기 정보 조회(get24DivisionsInfo)"
            },
            {
              "id": "CM-P04",
              "locator": "초록"
            }
          ],
          "references": [
            {
              "id": "CM-P06"
            }
          ]
        },
        {
          "id": "jeorip",
          "term": "절입(절입 시각)",
          "hanja": "節入",
          "easy": "절기가 시작되는 정확한 순간입니다. 이 순간 전에 태어났는지 후에 태어났는지에 따라 사주의 해나 달 기둥이 바뀔 수 있습니다.",
          "expert": "태양이 해당 절기의 황경에 도달하는 순간으로, 한국천문연구원은 한국표준시 기준 분 단위로 발표한다. 월지 지장간의 사령도 절입 후 지난 날수로 정한다. 이 서비스는 절입 판정에 출생 순간과 절입 순간을 그대로 비교한다.",
          "related": [
            "jeolgi",
            "saryeong"
          ],
          "sources": [
            {
              "id": "DV-D02",
              "locator": "활용가이드 24절기 응답 항목(kst·sunLongitude)"
            },
            {
              "id": "SJ-P17",
              "locator": "p.263"
            },
            {
              "id": "SJ-P18",
              "locator": "p.206"
            }
          ],
          "references": []
        },
        {
          "id": "sijin",
          "term": "시진",
          "hanja": "時辰",
          "easy": "하루를 열두 지지에 맞춰 2시간씩 나눈 시간 단위입니다. 태어난 시진이 시주의 지지가 됩니다.",
          "expert": "현행 12시진 배속은 평균태양시를 기준으로 하여 한 시진 기준 최대 22분 안팎의 오차가 생긴다는 지적이 있다. 출생지의 경도를 반영해 시진을 정해야 한다는 연구가 여럿 있다.",
          "related": [
            "jasi",
            "jintaeyangsi"
          ],
          "sources": [
            {
              "id": "CM-P01",
              "locator": "초록"
            },
            {
              "id": "CM-P02",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "jasi",
          "term": "자시",
          "hanja": "子時",
          "easy": "밤 11시부터 새벽 1시까지의 시진입니다. 날짜가 바뀌는 때에 걸쳐 있어, 언제 날짜를 바꿀지 학파마다 다릅니다.",
          "expert": "자시의 초각(23시)과 정각(24시) 가운데 어디서 하루가 시작되는지에 따라 생일이, 나아가 생월·생년까지 달라질 수 있다. 이 차이가 정자시설과 야자시설이다.",
          "related": [
            "jeongjasi",
            "yajasi",
            "sijin"
          ],
          "sources": [
            {
              "id": "CM-P04",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "jeongjasi",
          "term": "정자시",
          "hanja": "正子時",
          "easy": "밤 11시(자시가 시작될 때)에 날짜가 바뀐다고 보는 방식입니다. 이 서비스의 기본값입니다.",
          "expert": "자시에 하늘이 열린다는 인식(천개어자)에 근거해 자시 초각(23시)에 새 날이 시작된다고 본다. 명리학의 간지력은 천문학적 의미보다 점성술적 의미가 강하고 세수도 초입절 기준이므로 정자시설이 명리학에 더 부합한다는 연구와, 정자시법을 적용해야 한다는 연구가 있다.",
          "related": [
            "jasi",
            "yajasi"
          ],
          "sources": [
            {
              "id": "CM-P04",
              "locator": "초록"
            },
            {
              "id": "CM-P02",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "yajasi",
          "term": "야자시",
          "hanja": "夜子時",
          "easy": "자정(밤 12시)에 날짜가 바뀐다고 보는 방식입니다. 밤 11시~12시에 태어나면 아직 같은 날로 봅니다.",
          "expert": "자정과 정오(정자오)를 경계로 하루를 나누는 천문학적 관점이다. 천문학적으로는 더 타당하지만 명리학에는 정자시설이 더 맞는다는 연구가 있다. 이 서비스에서는 전문가 모드에서 고를 수 있는 옵션이다.",
          "related": [
            "jasi",
            "jeongjasi"
          ],
          "sources": [
            {
              "id": "CM-P04",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "pyojunsi",
          "term": "표준시",
          "hanja": "標準時",
          "easy": "나라에서 정한 공식 시각입니다. 한국은 지금 동경 135도를 기준으로 하지만, 과거에 기준이 여러 번 바뀌었습니다.",
          "expert": "한국 표준시는 1908년 UTC+8:30으로 처음 정해진 뒤 1912년 UTC+9, 1954년 UTC+8:30, 1961년 UTC+9로 바뀌었다. 출생 당시의 표준시로 시각을 해석해야 하며, 해외 출생자는 출생국의 현지 표준시를 쓰는 것이 타당하다는 연구가 있다.",
          "related": [
            "seomeotaim",
            "jintaeyangsi"
          ],
          "sources": [
            {
              "id": "DV-D06",
              "locator": "본문 표준시 변경 이력"
            },
            {
              "id": "CM-P03",
              "locator": "초록"
            }
          ],
          "references": []
        },
        {
          "id": "seomeotaim",
          "term": "서머타임(일광절약시간)",
          "easy": "여름철에 시계를 1시간 앞당겨 쓰던 제도입니다. 한국도 과거 몇 차례 시행했기 때문에, 그 기간에 태어났다면 시각을 1시간 되돌려 계산해야 합니다.",
          "expert": "한국은 1948~1951년(UTC+10), 1955~1960년(UTC+9:30), 1987~1988년(UTC+10)에 여름철 서머타임을 시행했다. 서머타임이 사주 구성에 큰 영향을 준다는 연구가 있다. 시작·종료 일자는 자료마다 하루 정도 차이가 있어 경계일 출생은 주의가 필요하다.",
          "related": [
            "pyojunsi"
          ],
          "sources": [
            {
              "id": "DV-D06",
              "locator": "본문 서머타임 시행 기간"
            },
            {
              "id": "CM-P03",
              "locator": "초록"
            }
          ],
          "references": [
            {
              "id": "DV-D07"
            },
            {
              "id": "CM-P08"
            }
          ]
        },
        {
          "id": "jintaeyangsi",
          "term": "진태양시",
          "hanja": "眞太陽時",
          "easy": "시계 시각이 아니라 실제 태양의 위치에 맞춘 시각입니다. 한국 표준시는 동경 135도 기준이라, 그보다 서쪽에 있는 한반도에서는 실제 태양 시각이 시계보다 30분 안팎 늦습니다.",
          "expert": "국가표준시와 대비되는, 실제 경도선에 맞춘 시각이다. 평균태양시로 시진을 정하면 오차가 생기므로 진태양시·지방시로 시진을 정해야 한다는 연구가 있다. 경도 보정은 경도 1°마다 4분으로, 표준시 기준 경도와의 차이만큼 보정한다. 현재(UTC+9)는 (출생지 경도 − 135°) × 4분이며, 표준시가 UTC+8:30이던 1908~1912년·1954~1961년에는 기준 경도가 127.5°다. 엄밀하게는 지구 공전에 따른 균시차를 더하기도 한다. 이 서비스는 경도 보정(지방평균태양시)만 적용하고 균시차는 반영하지 않는다.",
          "related": [
            "gyunsicha",
            "sijin",
            "pyojunsi"
          ],
          "sources": [
            {
              "id": "CM-P03",
              "locator": "초록"
            },
            {
              "id": "CM-P01",
              "locator": "초록"
            },
            {
              "id": "DV-D28",
              "locator": "README 진태양시 옵션"
            },
            {
              "id": "DV-D06",
              "locator": "본문 표준시 변경 이력"
            }
          ],
          "references": []
        },
        {
          "id": "gyunsicha",
          "term": "균시차",
          "hanja": "均時差",
          "easy": "실제 태양 시각과 평균 태양 시각의 차이로, 1년 동안 조금씩 달라집니다. 이 서비스는 반영하지 않습니다.",
          "expert": "지구 궤도에 따른 보정으로 최대 16분 안팎이다. 진태양시를 엄밀하게 구할 때 경도 보정에 더한다. 이 서비스는 경도 보정(지방평균태양시)만 쓴다(PRD FR-CAL-03).",
          "related": [
            "jintaeyangsi"
          ],
          "sources": [
            {
              "id": "DV-D28",
              "locator": "README 진태양시 옵션"
            }
          ],
          "references": []
        }
      ]
    },
    {
      "kind": "glossary",
      "id": "twelve-stages-terms",
      "title": "12운성 단계 용어",
      "entries": [
        {
          "id": "unseong-jangsaeng",
          "term": "장생",
          "hanja": "長生",
          "easy": "새로 태어나 시작하는 단계입니다.",
          "expert": "12운성의 첫째 단계다. 기본 변형(음생양사·화토동궁)에서 甲은 亥, 丙·戊는 寅, 庚은 巳, 壬은 申에서 장생하고, 음간은 같은 오행 양간이 사(死)가 되는 자리(乙 午, 丁·己 酉, 辛 子, 癸 卯)에서 장생한다.",
          "related": [
            "sibi-unseong",
            "eumsaeng-yangsa",
            "unseong-mogyok"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절, 조견표"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141~142 (각주 102 원문)"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-mogyok",
          "term": "목욕",
          "hanja": "沐浴",
          "easy": "몸을 씻는 단계로, 낡은 것을 씻어 내고 깨끗해지는 때입니다.",
          "expert": "12운성의 둘째 단계다. 예를 들어 火(丙)는 卯에서 목욕한다.",
          "related": [
            "sibi-unseong",
            "unseong-jangsaeng",
            "unseong-gwandae"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-gwandae",
          "term": "관대",
          "hanja": "冠帶",
          "easy": "갓을 쓰고 띠를 매는 단계로, 성숙해 가는 때입니다.",
          "expert": "12운성의 셋째 단계다. 예를 들어 火(丙)는 辰에서 관대한다.",
          "related": [
            "sibi-unseong",
            "unseong-mogyok",
            "unseong-geollok"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-geollok",
          "term": "건록(임관)",
          "hanja": "建祿·臨官",
          "easy": "녹(봉록)을 받는 단계로, 스스로 힘을 갖추는 때입니다.",
          "expert": "12운성의 넷째 단계로 임관이라고도 한다. 예를 들어 火(丙)는 巳에서 건록한다. 양간이 건록인 지지에서 같은 오행의 음간은 제왕이 된다(陽臨官則陰帝旺).",
          "related": [
            "sibi-unseong",
            "unseong-gwandae",
            "unseong-jewang"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141~142 (각주 102 원문)"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-jewang",
          "term": "제왕",
          "hanja": "帝旺",
          "easy": "가장 왕성한 절정의 단계입니다.",
          "expert": "12운성의 다섯째 단계다. 예를 들어 火(丙)는 午에서 제왕한다.",
          "related": [
            "sibi-unseong",
            "unseong-geollok",
            "unseong-soe"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-soe",
          "term": "쇠",
          "hanja": "衰",
          "easy": "왕성함이 줄어들기 시작하는 단계입니다.",
          "expert": "12운성의 여섯째 단계다. 예를 들어 火(丙)는 未에서 쇠한다.",
          "related": [
            "sibi-unseong",
            "unseong-jewang",
            "unseong-byeong"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-byeong",
          "term": "병",
          "hanja": "病",
          "easy": "기운이 약해져 문제가 생기기 쉬운 단계입니다.",
          "expert": "12운성의 일곱째 단계다. 예를 들어 火(丙)는 申에서 병이 된다.",
          "related": [
            "sibi-unseong",
            "unseong-soe",
            "unseong-sa"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-sa",
          "term": "사",
          "hanja": "死",
          "easy": "기운이 다해 힘이 고갈된 단계입니다.",
          "expert": "12운성의 여덟째 단계다. 예를 들어 火(丙)는 酉에서 사가 된다. 음생양사에서는 양간이 사가 되는 자리에서 같은 오행의 음간이 장생한다(陽死陰生).",
          "related": [
            "sibi-unseong",
            "unseong-byeong",
            "unseong-myo",
            "eumsaeng-yangsa"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141~142 (각주 102 원문)"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-myo",
          "term": "묘",
          "hanja": "墓",
          "easy": "무덤에 들어 쉬는 단계로, 휴식의 때입니다.",
          "expert": "12운성의 아홉째 단계로 장이라고도 한다. 예를 들어 火(丙)는 戌에서 묘가 된다.",
          "related": [
            "sibi-unseong",
            "unseong-sa",
            "unseong-jeol"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-jeol",
          "term": "절",
          "hanja": "絶",
          "easy": "지난 것이 끊어지고 정리되는 단계입니다.",
          "expert": "12운성의 열째 단계로 포라고도 한다. 예를 들어 火(丙)는 亥에서 절이 된다.",
          "related": [
            "sibi-unseong",
            "unseong-myo",
            "unseong-tae"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-tae",
          "term": "태",
          "hanja": "胎",
          "easy": "아직 드러나지 않은 작은 가능성이 생기는 단계입니다.",
          "expert": "12운성의 열한째 단계다. 예를 들어 火(丙)는 子에서 태가 된다.",
          "related": [
            "sibi-unseong",
            "unseong-jeol",
            "unseong-yang"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        },
        {
          "id": "unseong-yang",
          "term": "양",
          "hanja": "養",
          "easy": "작은 가능성이 자라나는 단계로, 다시 장생으로 이어집니다.",
          "expert": "12운성의 마지막 단계다. 예를 들어 火(丙)는 丑에서 양이 되고, 다음 지지 寅에서 다시 장생한다.",
          "related": [
            "sibi-unseong",
            "unseong-tae",
            "unseong-jangsaeng"
          ],
          "sources": [
            {
              "id": "CM-D08",
              "locator": "「종류」 절"
            },
            {
              "id": "SJ-P22",
              "locator": "p.141"
            }
          ],
          "references": []
        }
      ]
    }
  ],
  "tables": [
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
    }
  ],
  "ruleCards": [],
  "schoolProfiles": []
};
