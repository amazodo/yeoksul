// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const NAMING_TABLES: TableDocument[] = [
  {
    "kind": "table",
    "id": "name-bonds",
    "variant": "default",
    "title": "부모의 기운과 아이 또는 이름의 사이",
    "description": "부모의 일간 오행과 아이의 일간 오행(또는 이름 첫 글자의 오행)의 생극이다. 부모의 사주를 함께 보는 작명소는 있으나 셈법을 밝힌 곳은 찾지 못했다. 견주는 방법과 말은 이 서비스가 정했다.",
    "rows": [
      {
        "target": "child",
        "bond": "feeds",
        "text": "부모가 아이를 낳아 기르는 흐름이라, 곁에서 밀어 주는 만큼 아이가 쑥쑥 자라요."
      },
      {
        "target": "child",
        "bond": "fed",
        "text": "아이가 부모에게 힘을 주는 흐름이에요. 아이의 웃음이 집안을 환하게 해 줘요. 아이도 쉴 수 있게 응원을 돌려주면 좋아요."
      },
      {
        "target": "child",
        "bond": "same",
        "text": "서로 닮은 기운이라 말하지 않아도 통하는 것이 많아요. 고집도 닮을 수 있으니 한 번씩 져 주는 여유가 도움이 돼요."
      },
      {
        "target": "child",
        "bond": "guides",
        "text": "부모가 아이에게 울타리와 기준이 되어 주는 사이예요. 먼저 들어 주고 이끌면 든든한 길잡이가 돼요."
      },
      {
        "target": "child",
        "bond": "tempers",
        "text": "아이가 부모의 생각을 넓혀 주는 사이예요. 뜻이 달라도 까닭을 물어보면 서로 배우는 것이 많아요."
      },
      {
        "target": "name",
        "bond": "feeds",
        "text": "부모의 기운이 이름을 키워 주는 모양이라, 부를 때마다 응원이 담겨요."
      },
      {
        "target": "name",
        "bond": "fed",
        "text": "이름이 부모의 기운을 북돋는 모양이라, 부르는 사람도 힘이 나요."
      },
      {
        "target": "name",
        "bond": "same",
        "text": "부모와 이름의 기운이 닮아 한 식구라는 느낌이 또렷해요."
      },
      {
        "target": "name",
        "bond": "guides",
        "text": "부모의 기운이 이름을 다잡아 주는 모양이에요. 부드러운 목소리로 부르면 더 잘 어울려요."
      },
      {
        "target": "name",
        "bond": "tempers",
        "text": "이름과 부모의 기운이 서로 다른 빛깔이라, 만나면 심심할 틈이 없는 사이예요."
      }
    ],
    "sources": [
      {
        "id": "DV-D87",
        "locator": "신생아 작명 안내"
      },
      {
        "id": "DV-D88",
        "locator": "신생아 작명 접수 항목"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-candidates",
    "variant": "default",
    "title": "바라는 특성마다의 이름 후보",
    "description": "이름과 바람의 말은 이 서비스가 지었다. 글자의 뜻으로 고른 것이고, 이름이 특성을 만들어 준다는 근거는 없다. 한자는 모두 인명용 한자 목록에 있다. who는 boy(아들) · girl(딸) · both(모두).",
    "rows": [
      {
        "trait": "sports",
        "name": "건우",
        "hanja": "健宇",
        "who": "boy",
        "wish": "튼튼한 몸으로 넓은 세상을 뛰어다니기를"
      },
      {
        "trait": "sports",
        "name": "태강",
        "hanja": "泰剛",
        "who": "boy",
        "wish": "크고 단단한 힘을 바르게 쓰기를"
      },
      {
        "trait": "sports",
        "name": "무진",
        "hanja": "武振",
        "who": "boy",
        "wish": "씩씩한 기운을 널리 떨치기를"
      },
      {
        "trait": "sports",
        "name": "승우",
        "hanja": "勝宇",
        "who": "boy",
        "wish": "어디에 서든 이기는 마음을 잃지 않기를"
      },
      {
        "trait": "sports",
        "name": "도건",
        "hanja": "道健",
        "who": "boy",
        "wish": "바른길을 지치지 않고 달리기를"
      },
      {
        "trait": "sports",
        "name": "태건",
        "hanja": "泰健",
        "who": "boy",
        "wish": "크게 자라고 늘 기운차기를"
      },
      {
        "trait": "sports",
        "name": "강민",
        "hanja": "剛敏",
        "who": "boy",
        "wish": "단단하면서도 날쌔기를"
      },
      {
        "trait": "sports",
        "name": "승민",
        "hanja": "勝敏",
        "who": "both",
        "wish": "재빠른 판단으로 이기는 길을 찾기를"
      },
      {
        "trait": "sports",
        "name": "하진",
        "hanja": "河振",
        "who": "both",
        "wish": "큰 강처럼 힘차게 뻗어 나가기를"
      },
      {
        "trait": "sports",
        "name": "지승",
        "hanja": "志勝",
        "who": "both",
        "wish": "뜻을 세우면 끝내 해내기를"
      },
      {
        "trait": "sports",
        "name": "민승",
        "hanja": "敏勝",
        "who": "both",
        "wish": "날쌘 몸과 빠른 눈을 갖기를"
      },
      {
        "trait": "sports",
        "name": "승아",
        "hanja": "勝雅",
        "who": "girl",
        "wish": "이기고도 맑은 마음을 지키기를"
      },
      {
        "trait": "sports",
        "name": "승연",
        "hanja": "勝衍",
        "who": "girl",
        "wish": "이긴 기쁨을 널리 나누기를"
      },
      {
        "trait": "sports",
        "name": "태린",
        "hanja": "泰璘",
        "who": "girl",
        "wish": "큰 무대에서 옥처럼 빛나기를"
      },
      {
        "trait": "sports",
        "name": "민아",
        "hanja": "敏雅",
        "who": "girl",
        "wish": "가볍고 재빠른 몸짓이 아름답기를"
      },
      {
        "trait": "sports",
        "name": "승희",
        "hanja": "勝喜",
        "who": "girl",
        "wish": "뛰고 이기는 일을 즐기기를"
      },
      {
        "trait": "health",
        "name": "영수",
        "hanja": "永壽",
        "who": "boy",
        "wish": "오래도록 편안하게 살기를"
      },
      {
        "trait": "health",
        "name": "건호",
        "hanja": "健浩",
        "who": "boy",
        "wish": "몸도 마음도 넓고 튼튼하기를"
      },
      {
        "trait": "health",
        "name": "영재",
        "hanja": "永在",
        "who": "boy",
        "wish": "식구 곁에 오래 함께하기를"
      },
      {
        "trait": "health",
        "name": "강수",
        "hanja": "康壽",
        "who": "boy",
        "wish": "편안한 하루가 길게 이어지기를"
      },
      {
        "trait": "health",
        "name": "강인",
        "hanja": "康仁",
        "who": "boy",
        "wish": "편안하고 어진 사람으로 자라기를"
      },
      {
        "trait": "health",
        "name": "수현",
        "hanja": "壽賢",
        "who": "both",
        "wish": "어진 마음으로 오래 사랑받기를"
      },
      {
        "trait": "health",
        "name": "송현",
        "hanja": "松賢",
        "who": "both",
        "wish": "소나무처럼 늘 푸르기를"
      },
      {
        "trait": "health",
        "name": "태영",
        "hanja": "泰永",
        "who": "both",
        "wish": "큰 탈 없이 길게 뻗어 가기를"
      },
      {
        "trait": "health",
        "name": "건희",
        "hanja": "健熙",
        "who": "both",
        "wish": "건강하고 환하게 웃기를"
      },
      {
        "trait": "health",
        "name": "수안",
        "hanja": "壽安",
        "who": "both",
        "wish": "편안한 날이 오래가기를"
      },
      {
        "trait": "health",
        "name": "지안",
        "hanja": "志安",
        "who": "both",
        "wish": "뜻을 이루고 마음도 편안하기를"
      },
      {
        "trait": "health",
        "name": "하영",
        "hanja": "河永",
        "who": "both",
        "wish": "강물처럼 끊임없이 흐르기를"
      },
      {
        "trait": "health",
        "name": "수연",
        "hanja": "壽衍",
        "who": "girl",
        "wish": "긴 세월 넉넉하게 살기를"
      },
      {
        "trait": "health",
        "name": "영은",
        "hanja": "永恩",
        "who": "girl",
        "wish": "은혜로운 날이 길기를"
      },
      {
        "trait": "health",
        "name": "영서",
        "hanja": "永瑞",
        "who": "girl",
        "wish": "좋은 일이 오래 이어지기를"
      },
      {
        "trait": "health",
        "name": "송아",
        "hanja": "松雅",
        "who": "girl",
        "wish": "솔숲처럼 맑고 푸르기를"
      },
      {
        "trait": "looks",
        "name": "준수",
        "hanja": "俊秀",
        "who": "boy",
        "wish": "이목구비도 마음씨도 빼어나기를"
      },
      {
        "trait": "looks",
        "name": "준영",
        "hanja": "俊英",
        "who": "boy",
        "wish": "꽃처럼 빼어난 사람이기를"
      },
      {
        "trait": "looks",
        "name": "서준",
        "hanja": "瑞俊",
        "who": "boy",
        "wish": "반듯한 얼굴에 좋은 기운이 어리기를"
      },
      {
        "trait": "looks",
        "name": "하준",
        "hanja": "河俊",
        "who": "boy",
        "wish": "시원한 눈매와 넓은 마음을 갖기를"
      },
      {
        "trait": "looks",
        "name": "민준",
        "hanja": "敏俊",
        "who": "boy",
        "wish": "날렵하고 훤칠하기를"
      },
      {
        "trait": "looks",
        "name": "수빈",
        "hanja": "秀彬",
        "who": "both",
        "wish": "빼어난 모습이 은은하게 빛나기를"
      },
      {
        "trait": "looks",
        "name": "현빈",
        "hanja": "炫彬",
        "who": "both",
        "wish": "어디서나 눈에 띄게 환하기를"
      },
      {
        "trait": "looks",
        "name": "가연",
        "hanja": "佳姸",
        "who": "girl",
        "wish": "아름답고 고운 얼굴로 웃기를"
      },
      {
        "trait": "looks",
        "name": "서연",
        "hanja": "瑞姸",
        "who": "girl",
        "wish": "고운 얼굴에 복이 깃들기를"
      },
      {
        "trait": "looks",
        "name": "지연",
        "hanja": "智姸",
        "who": "girl",
        "wish": "슬기로움이 얼굴에 곱게 비치기를"
      },
      {
        "trait": "looks",
        "name": "화영",
        "hanja": "華英",
        "who": "girl",
        "wish": "활짝 핀 꽃처럼 화사하기를"
      },
      {
        "trait": "looks",
        "name": "미나",
        "hanja": "美娜",
        "who": "girl",
        "wish": "몸가짐까지 아름답기를"
      },
      {
        "trait": "looks",
        "name": "나연",
        "hanja": "娜姸",
        "who": "girl",
        "wish": "맵시 있고 고운 사람이기를"
      },
      {
        "trait": "looks",
        "name": "단아",
        "hanja": "端雅",
        "who": "girl",
        "wish": "단정하고 맑은 멋을 지니기를"
      },
      {
        "trait": "looks",
        "name": "채연",
        "hanja": "彩姸",
        "who": "girl",
        "wish": "저마다의 빛깔로 곱기를"
      },
      {
        "trait": "looks",
        "name": "가희",
        "hanja": "佳喜",
        "who": "girl",
        "wish": "아름다운 웃음이 끊이지 않기를"
      },
      {
        "trait": "fame",
        "name": "준혁",
        "hanja": "俊赫",
        "who": "boy",
        "wish": "뛰어난 재주로 환히 빛나기를"
      },
      {
        "trait": "fame",
        "name": "명준",
        "hanja": "明俊",
        "who": "boy",
        "wish": "밝은 이름이 멀리 알려지기를"
      },
      {
        "trait": "fame",
        "name": "창현",
        "hanja": "昌顯",
        "who": "boy",
        "wish": "하는 일이 번창해 이름이 드러나기를"
      },
      {
        "trait": "fame",
        "name": "혁진",
        "hanja": "赫振",
        "who": "boy",
        "wish": "빛나는 이름을 널리 떨치기를"
      },
      {
        "trait": "fame",
        "name": "도현",
        "hanja": "道顯",
        "who": "boy",
        "wish": "바른길로 이름을 알리기를"
      },
      {
        "trait": "fame",
        "name": "성휘",
        "hanja": "成輝",
        "who": "boy",
        "wish": "이룬 일이 환하게 빛나기를"
      },
      {
        "trait": "fame",
        "name": "창민",
        "hanja": "昌敏",
        "who": "boy",
        "wish": "재빠르게 앞서 나가 번창하기를"
      },
      {
        "trait": "fame",
        "name": "영현",
        "hanja": "榮顯",
        "who": "both",
        "wish": "영예로운 이름을 얻기를"
      },
      {
        "trait": "fame",
        "name": "승현",
        "hanja": "昇顯",
        "who": "both",
        "wish": "높이 올라 세상에 드러나기를"
      },
      {
        "trait": "fame",
        "name": "세현",
        "hanja": "世顯",
        "who": "both",
        "wish": "세상이 알아주는 사람이기를"
      },
      {
        "trait": "fame",
        "name": "세영",
        "hanja": "世榮",
        "who": "both",
        "wish": "세상에 나가 영예를 얻기를"
      },
      {
        "trait": "fame",
        "name": "현아",
        "hanja": "顯雅",
        "who": "girl",
        "wish": "맑은 재주가 널리 알려지기를"
      },
      {
        "trait": "fame",
        "name": "세아",
        "hanja": "世雅",
        "who": "girl",
        "wish": "세상을 맑게 하는 이름이기를"
      },
      {
        "trait": "fame",
        "name": "휘영",
        "hanja": "輝榮",
        "who": "girl",
        "wish": "빛나는 자리에 서기를"
      },
      {
        "trait": "fame",
        "name": "세린",
        "hanja": "世璘",
        "who": "girl",
        "wish": "온 세상에 옥빛으로 비치기를"
      },
      {
        "trait": "fame",
        "name": "영주",
        "hanja": "榮珠",
        "who": "girl",
        "wish": "귀한 구슬처럼 빛을 받기를"
      },
      {
        "trait": "wisdom",
        "name": "현우",
        "hanja": "賢宇",
        "who": "boy",
        "wish": "어진 마음과 넓은 생각을 갖기를"
      },
      {
        "trait": "wisdom",
        "name": "도윤",
        "hanja": "道允",
        "who": "boy",
        "wish": "바른 도리를 깨닫기를"
      },
      {
        "trait": "wisdom",
        "name": "현준",
        "hanja": "賢俊",
        "who": "boy",
        "wish": "어질고 총명하기를"
      },
      {
        "trait": "wisdom",
        "name": "지훈",
        "hanja": "智勳",
        "who": "boy",
        "wish": "슬기로 큰일을 해내기를"
      },
      {
        "trait": "wisdom",
        "name": "윤서",
        "hanja": "潤書",
        "who": "both",
        "wish": "좋은 글이 마음을 촉촉이 적시기를"
      },
      {
        "trait": "wisdom",
        "name": "지우",
        "hanja": "智宇",
        "who": "both",
        "wish": "온 세상을 담을 만큼 슬기롭기를"
      },
      {
        "trait": "wisdom",
        "name": "현서",
        "hanja": "賢書",
        "who": "both",
        "wish": "책을 벗 삼아 어질게 자라기를"
      },
      {
        "trait": "wisdom",
        "name": "지원",
        "hanja": "智源",
        "who": "both",
        "wish": "슬기가 샘처럼 솟아나기를"
      },
      {
        "trait": "wisdom",
        "name": "민서",
        "hanja": "敏書",
        "who": "both",
        "wish": "글을 빨리 깨치고 즐기기를"
      },
      {
        "trait": "wisdom",
        "name": "지현",
        "hanja": "智賢",
        "who": "both",
        "wish": "슬기롭고 어진 사람이기를"
      },
      {
        "trait": "wisdom",
        "name": "지혜",
        "hanja": "智慧",
        "who": "girl",
        "wish": "이름 그대로 슬기롭기를"
      },
      {
        "trait": "wisdom",
        "name": "예지",
        "hanja": "叡智",
        "who": "girl",
        "wish": "앞을 내다보는 밝은 눈을 갖기를"
      },
      {
        "trait": "wisdom",
        "name": "지수",
        "hanja": "智琇",
        "who": "both",
        "wish": "슬기가 옥돌처럼 빛나기를"
      },
      {
        "trait": "wisdom",
        "name": "서현",
        "hanja": "書賢",
        "who": "girl",
        "wish": "글 속에서 어진 길을 찾기를"
      },
      {
        "trait": "wisdom",
        "name": "은지",
        "hanja": "恩智",
        "who": "girl",
        "wish": "슬기를 이웃과 나누기를"
      },
      {
        "trait": "wisdom",
        "name": "혜원",
        "hanja": "慧元",
        "who": "girl",
        "wish": "으뜸가는 슬기를 지니기를"
      },
      {
        "trait": "wealth",
        "name": "재윤",
        "hanja": "在潤",
        "who": "boy",
        "wish": "언제나 넉넉함이 함께하기를"
      },
      {
        "trait": "wealth",
        "name": "유찬",
        "hanja": "裕燦",
        "who": "boy",
        "wish": "넉넉하고 환하게 빛나기를"
      },
      {
        "trait": "wealth",
        "name": "태윤",
        "hanja": "泰潤",
        "who": "boy",
        "wish": "크게 윤택하고 베풀 줄 알기를"
      },
      {
        "trait": "wealth",
        "name": "성윤",
        "hanja": "成潤",
        "who": "boy",
        "wish": "스스로 이루어 넉넉해지기를"
      },
      {
        "trait": "wealth",
        "name": "유준",
        "hanja": "裕俊",
        "who": "boy",
        "wish": "여유 있고 뛰어난 사람이기를"
      },
      {
        "trait": "wealth",
        "name": "윤호",
        "hanja": "潤浩",
        "who": "boy",
        "wish": "넓은 곳간처럼 넉넉하기를"
      },
      {
        "trait": "wealth",
        "name": "유진",
        "hanja": "裕珍",
        "who": "both",
        "wish": "보배로운 것을 넉넉히 갖기를"
      },
      {
        "trait": "wealth",
        "name": "윤서",
        "hanja": "潤瑞",
        "who": "both",
        "wish": "좋은 일로 살림이 윤택하기를"
      },
      {
        "trait": "wealth",
        "name": "재원",
        "hanja": "財源",
        "who": "both",
        "wish": "마르지 않는 샘을 갖기를"
      },
      {
        "trait": "wealth",
        "name": "유빈",
        "hanja": "裕彬",
        "who": "both",
        "wish": "속도 겉도 넉넉하게 빛나기를"
      },
      {
        "trait": "wealth",
        "name": "유하",
        "hanja": "裕河",
        "who": "both",
        "wish": "큰 강처럼 넉넉하기를"
      },
      {
        "trait": "wealth",
        "name": "유나",
        "hanja": "裕娜",
        "who": "girl",
        "wish": "여유롭고 아름답기를"
      },
      {
        "trait": "wealth",
        "name": "윤아",
        "hanja": "潤雅",
        "who": "girl",
        "wish": "넉넉하면서도 맑기를"
      },
      {
        "trait": "wealth",
        "name": "보경",
        "hanja": "寶慶",
        "who": "girl",
        "wish": "보배롭고 경사스러운 날이 많기를"
      },
      {
        "trait": "wealth",
        "name": "다윤",
        "hanja": "多潤",
        "who": "girl",
        "wish": "두루 넉넉하게 나누기를"
      },
      {
        "trait": "wealth",
        "name": "채윤",
        "hanja": "采潤",
        "who": "girl",
        "wish": "애쓴 만큼 풍성하게 거두기를"
      },
      {
        "trait": "harmony",
        "name": "인우",
        "hanja": "仁宇",
        "who": "boy",
        "wish": "어진 마음으로 모두를 품기를"
      },
      {
        "trait": "harmony",
        "name": "은호",
        "hanja": "恩浩",
        "who": "boy",
        "wish": "큰 은혜를 알고 베풀기를"
      },
      {
        "trait": "harmony",
        "name": "인호",
        "hanja": "仁浩",
        "who": "boy",
        "wish": "너그럽고 어진 사람이기를"
      },
      {
        "trait": "harmony",
        "name": "선호",
        "hanja": "善浩",
        "who": "boy",
        "wish": "착한 마음이 넓게 퍼지기를"
      },
      {
        "trait": "harmony",
        "name": "덕현",
        "hanja": "德賢",
        "who": "boy",
        "wish": "덕으로 사람을 모으기를"
      },
      {
        "trait": "harmony",
        "name": "선우",
        "hanja": "善宇",
        "who": "both",
        "wish": "착한 마음이 집안에 가득하기를"
      },
      {
        "trait": "harmony",
        "name": "은우",
        "hanja": "恩宇",
        "who": "both",
        "wish": "은혜로운 사람들 속에 살기를"
      },
      {
        "trait": "harmony",
        "name": "인서",
        "hanja": "仁瑞",
        "who": "both",
        "wish": "어진 마음에 좋은 일이 따르기를"
      },
      {
        "trait": "harmony",
        "name": "정인",
        "hanja": "正仁",
        "who": "both",
        "wish": "바르고 어질게 사랑받기를"
      },
      {
        "trait": "harmony",
        "name": "효민",
        "hanja": "孝敏",
        "who": "both",
        "wish": "부모와 이웃을 살뜰히 챙기기를"
      },
      {
        "trait": "harmony",
        "name": "온유",
        "hanja": "溫柔",
        "who": "both",
        "wish": "따뜻하고 부드러운 사람이기를"
      },
      {
        "trait": "harmony",
        "name": "은서",
        "hanja": "恩瑞",
        "who": "girl",
        "wish": "고마운 인연이 이어지기를"
      },
      {
        "trait": "harmony",
        "name": "선아",
        "hanja": "善雅",
        "who": "girl",
        "wish": "착하고 맑은 벗이 많기를"
      },
      {
        "trait": "harmony",
        "name": "다은",
        "hanja": "多恩",
        "who": "girl",
        "wish": "은혜를 많이 주고받기를"
      },
      {
        "trait": "harmony",
        "name": "효린",
        "hanja": "孝璘",
        "who": "girl",
        "wish": "고운 마음씨가 옥처럼 빛나기를"
      },
      {
        "trait": "harmony",
        "name": "은채",
        "hanja": "恩彩",
        "who": "girl",
        "wish": "받은 사랑을 여러 빛깔로 돌려주기를"
      },
      {
        "trait": "art",
        "name": "예준",
        "hanja": "藝俊",
        "who": "boy",
        "wish": "뛰어난 예술가의 손을 갖기를"
      },
      {
        "trait": "art",
        "name": "시우",
        "hanja": "詩宇",
        "who": "boy",
        "wish": "시처럼 넓고 깊은 마음을 갖기를"
      },
      {
        "trait": "art",
        "name": "예찬",
        "hanja": "藝燦",
        "who": "boy",
        "wish": "재주가 찬란하게 빛나기를"
      },
      {
        "trait": "art",
        "name": "태율",
        "hanja": "泰律",
        "who": "boy",
        "wish": "큰 가락으로 사람을 울리기를"
      },
      {
        "trait": "art",
        "name": "예성",
        "hanja": "藝聲",
        "who": "boy",
        "wish": "아름다운 소리로 마음을 전하기를"
      },
      {
        "trait": "art",
        "name": "지음",
        "hanja": "知音",
        "who": "both",
        "wish": "소리를 알아듣는 벗을 만나기를"
      },
      {
        "trait": "art",
        "name": "시현",
        "hanja": "詩賢",
        "who": "both",
        "wish": "시를 아는 어진 사람이기를"
      },
      {
        "trait": "art",
        "name": "시윤",
        "hanja": "詩潤",
        "who": "both",
        "wish": "글과 노래로 삶이 윤택하기를"
      },
      {
        "trait": "art",
        "name": "서진",
        "hanja": "書珍",
        "who": "both",
        "wish": "보배로운 글을 남기기를"
      },
      {
        "trait": "art",
        "name": "시온",
        "hanja": "詩溫",
        "who": "both",
        "wish": "따뜻한 글로 사람을 안아 주기를"
      },
      {
        "trait": "art",
        "name": "하율",
        "hanja": "河律",
        "who": "both",
        "wish": "흐르는 강 같은 가락을 지니기를"
      },
      {
        "trait": "art",
        "name": "서율",
        "hanja": "書律",
        "who": "both",
        "wish": "글과 음악을 함께 즐기기를"
      },
      {
        "trait": "art",
        "name": "예린",
        "hanja": "藝璘",
        "who": "girl",
        "wish": "재주가 옥빛으로 빛나기를"
      },
      {
        "trait": "art",
        "name": "예나",
        "hanja": "藝娜",
        "who": "girl",
        "wish": "아름다운 솜씨를 갖기를"
      },
      {
        "trait": "art",
        "name": "채원",
        "hanja": "彩元",
        "who": "girl",
        "wish": "빛깔을 다루는 데 으뜸이기를"
      },
      {
        "trait": "art",
        "name": "시아",
        "hanja": "詩雅",
        "who": "girl",
        "wish": "시처럼 맑은 말을 하기를"
      },
      {
        "trait": "sports",
        "name": "동건",
        "hanja": "東健",
        "who": "boy",
        "wish": "해가 뜨는 쪽으로 힘차게 나아가기를"
      },
      {
        "trait": "sports",
        "name": "태림",
        "hanja": "泰林",
        "who": "both",
        "wish": "큰 숲처럼 튼튼하게 서기를"
      },
      {
        "trait": "sports",
        "name": "수빈",
        "hanja": "樹彬",
        "who": "girl",
        "wish": "나무처럼 곧고 튼튼하게 자라기를"
      },
      {
        "trait": "sports",
        "name": "승준",
        "hanja": "勝峻",
        "who": "boy",
        "wish": "높은 산도 이겨 내고 오르기를"
      },
      {
        "trait": "sports",
        "name": "승재",
        "hanja": "勝在",
        "who": "both",
        "wish": "이기는 마음이 늘 함께하기를"
      },
      {
        "trait": "sports",
        "name": "민재",
        "hanja": "敏在",
        "who": "both",
        "wish": "재빠른 몸과 마음을 지니기를"
      },
      {
        "trait": "sports",
        "name": "규리",
        "hanja": "圭利",
        "who": "girl",
        "wish": "반듯하고 날래게 뛰기를"
      },
      {
        "trait": "sports",
        "name": "승현",
        "hanja": "勝炫",
        "who": "both",
        "wish": "이기는 순간마다 환히 빛나기를"
      },
      {
        "trait": "sports",
        "name": "승욱",
        "hanja": "勝煜",
        "who": "boy",
        "wish": "불꽃처럼 뜨겁게 뛰기를"
      },
      {
        "trait": "sports",
        "name": "민경",
        "hanja": "敏暻",
        "who": "girl",
        "wish": "날렵하고 볕처럼 밝기를"
      },
      {
        "trait": "health",
        "name": "재안",
        "hanja": "在安",
        "who": "both",
        "wish": "어디에 있어도 편안하기를"
      },
      {
        "trait": "health",
        "name": "준기",
        "hanja": "峻基",
        "who": "boy",
        "wish": "산처럼 든든한 몸을 갖기를"
      },
      {
        "trait": "health",
        "name": "은재",
        "hanja": "恩在",
        "who": "both",
        "wish": "고마운 일이 늘 곁에 있기를"
      },
      {
        "trait": "health",
        "name": "재인",
        "hanja": "在仁",
        "who": "both",
        "wish": "어진 마음으로 오래 함께하기를"
      },
      {
        "trait": "health",
        "name": "기연",
        "hanja": "基衍",
        "who": "girl",
        "wish": "든든한 바탕 위에 오래 뻗어 가기를"
      },
      {
        "trait": "health",
        "name": "수린",
        "hanja": "壽璘",
        "who": "both",
        "wish": "오래도록 맑게 빛나기를"
      },
      {
        "trait": "health",
        "name": "서희",
        "hanja": "瑞熙",
        "who": "girl",
        "wish": "좋은 일 속에서 환하게 지내기를"
      },
      {
        "trait": "health",
        "name": "태희",
        "hanja": "泰熙",
        "who": "girl",
        "wish": "크게 웃고 크게 자라기를"
      },
      {
        "trait": "health",
        "name": "현수",
        "hanja": "炫壽",
        "who": "both",
        "wish": "밝은 얼굴로 오래 살기를"
      },
      {
        "trait": "health",
        "name": "수림",
        "hanja": "壽林",
        "who": "girl",
        "wish": "숲처럼 오래 푸르기를"
      },
      {
        "trait": "looks",
        "name": "준규",
        "hanja": "俊圭",
        "who": "boy",
        "wish": "반듯하고 빼어나기를"
      },
      {
        "trait": "looks",
        "name": "가은",
        "hanja": "佳垠",
        "who": "girl",
        "wish": "고운 빛이 끝이 없기를"
      },
      {
        "trait": "looks",
        "name": "연재",
        "hanja": "姸在",
        "who": "both",
        "wish": "고운 모습이 늘 그대로이기를"
      },
      {
        "trait": "looks",
        "name": "준현",
        "hanja": "俊炫",
        "who": "boy",
        "wish": "빼어난 모습이 환히 빛나기를"
      },
      {
        "trait": "looks",
        "name": "환희",
        "hanja": "煥喜",
        "who": "girl",
        "wish": "환한 웃음이 떠나지 않기를"
      },
      {
        "trait": "looks",
        "name": "하린",
        "hanja": "河璘",
        "who": "girl",
        "wish": "강물에 비친 옥빛처럼 곱기를"
      },
      {
        "trait": "looks",
        "name": "린아",
        "hanja": "璘雅",
        "who": "girl",
        "wish": "옥빛처럼 맑고 곱기를"
      },
      {
        "trait": "looks",
        "name": "준재",
        "hanja": "俊在",
        "who": "boy",
        "wish": "빼어난 모습이 오래 남기를"
      },
      {
        "trait": "looks",
        "name": "준하",
        "hanja": "俊河",
        "who": "boy",
        "wish": "빼어나고 강물처럼 시원하기를"
      },
      {
        "trait": "looks",
        "name": "지수",
        "hanja": "芝秀",
        "who": "girl",
        "wish": "풀꽃처럼 맑고 빼어나기를"
      },
      {
        "trait": "fame",
        "name": "기현",
        "hanja": "基顯",
        "who": "boy",
        "wish": "탄탄한 바탕 위에 이름이 드러나기를"
      },
      {
        "trait": "fame",
        "name": "서현",
        "hanja": "瑞顯",
        "who": "both",
        "wish": "좋은 일로 이름이 드러나기를"
      },
      {
        "trait": "fame",
        "name": "성재",
        "hanja": "聲在",
        "who": "boy",
        "wish": "좋은 소문이 늘 함께하기를"
      },
      {
        "trait": "fame",
        "name": "세준",
        "hanja": "世峻",
        "who": "boy",
        "wish": "세상에 높이 서기를"
      },
      {
        "trait": "fame",
        "name": "규현",
        "hanja": "圭顯",
        "who": "both",
        "wish": "반듯한 이름으로 알려지기를"
      },
      {
        "trait": "fame",
        "name": "태현",
        "hanja": "泰顯",
        "who": "both",
        "wish": "크게 이름을 떨치기를"
      },
      {
        "trait": "fame",
        "name": "도연",
        "hanja": "道淵",
        "who": "girl",
        "wish": "깊은 실력이 절로 알려지기를"
      },
      {
        "trait": "fame",
        "name": "현주",
        "hanja": "顯洲",
        "who": "girl",
        "wish": "먼 곳까지 이름이 닿기를"
      },
      {
        "trait": "fame",
        "name": "동현",
        "hanja": "東顯",
        "who": "boy",
        "wish": "아침 해처럼 떠올라 알려지기를"
      },
      {
        "trait": "fame",
        "name": "세림",
        "hanja": "世林",
        "who": "girl",
        "wish": "세상에 우뚝 선 숲이 되기를"
      },
      {
        "trait": "wisdom",
        "name": "예림",
        "hanja": "叡林",
        "who": "girl",
        "wish": "생각이 숲처럼 깊고 푸르기를"
      },
      {
        "trait": "wisdom",
        "name": "훈서",
        "hanja": "薰書",
        "who": "both",
        "wish": "글 향기가 은은히 퍼지기를"
      },
      {
        "trait": "wisdom",
        "name": "혜수",
        "hanja": "慧樹",
        "who": "girl",
        "wish": "슬기가 나무처럼 자라기를"
      },
      {
        "trait": "wisdom",
        "name": "서윤",
        "hanja": "瑞允",
        "who": "both",
        "wish": "밝은 생각으로 좋은 일을 부르기를"
      },
      {
        "trait": "wisdom",
        "name": "재서",
        "hanja": "在書",
        "who": "both",
        "wish": "책이 늘 좋은 벗이기를"
      },
      {
        "trait": "wisdom",
        "name": "규서",
        "hanja": "圭書",
        "who": "both",
        "wish": "반듯한 글과 생각을 지니기를"
      },
      {
        "trait": "wisdom",
        "name": "지은",
        "hanja": "智垠",
        "who": "girl",
        "wish": "슬기가 끝없이 넓어지기를"
      },
      {
        "trait": "wisdom",
        "name": "준서",
        "hanja": "峻書",
        "who": "boy",
        "wish": "높은 배움에 이르기를"
      },
      {
        "trait": "wisdom",
        "name": "연서",
        "hanja": "淵書",
        "who": "both",
        "wish": "깊은 책을 즐겨 읽기를"
      },
      {
        "trait": "wisdom",
        "name": "지민",
        "hanja": "智珉",
        "who": "both",
        "wish": "옥돌처럼 단단한 슬기를 지니기를"
      },
      {
        "trait": "wealth",
        "name": "재영",
        "hanja": "財榮",
        "who": "both",
        "wish": "살림이 활짝 피어나기를"
      },
      {
        "trait": "wealth",
        "name": "유림",
        "hanja": "裕林",
        "who": "girl",
        "wish": "넉넉한 숲처럼 베풀기를"
      },
      {
        "trait": "wealth",
        "name": "주원",
        "hanja": "柱源",
        "who": "boy",
        "wish": "살림의 기둥이자 샘이 되기를"
      },
      {
        "trait": "wealth",
        "name": "재희",
        "hanja": "財熙",
        "who": "girl",
        "wish": "넉넉하고 환하게 살기를"
      },
      {
        "trait": "wealth",
        "name": "유현",
        "hanja": "裕炫",
        "who": "both",
        "wish": "여유롭고 빛나게 살기를"
      },
      {
        "trait": "wealth",
        "name": "윤재",
        "hanja": "潤在",
        "who": "boy",
        "wish": "윤택한 날이 늘 이어지기를"
      },
      {
        "trait": "wealth",
        "name": "기윤",
        "hanja": "基潤",
        "who": "both",
        "wish": "든든한 바탕에 살림이 윤택하기를"
      },
      {
        "trait": "wealth",
        "name": "서유",
        "hanja": "瑞裕",
        "who": "both",
        "wish": "좋은 일과 넉넉함이 함께하기를"
      },
      {
        "trait": "wealth",
        "name": "보은",
        "hanja": "寶銀",
        "who": "girl",
        "wish": "귀한 것을 알아보고 아끼기를"
      },
      {
        "trait": "wealth",
        "name": "규원",
        "hanja": "圭源",
        "who": "both",
        "wish": "반듯한 살림에 샘이 마르지 않기를"
      },
      {
        "trait": "harmony",
        "name": "다현",
        "hanja": "多炫",
        "who": "both",
        "wish": "많은 사람 속에서 환하게 웃기를"
      },
      {
        "trait": "harmony",
        "name": "정훈",
        "hanja": "情薰",
        "who": "boy",
        "wish": "정이 향기처럼 퍼지기를"
      },
      {
        "trait": "harmony",
        "name": "인영",
        "hanja": "仁英",
        "who": "girl",
        "wish": "어진 마음이 꽃처럼 피기를"
      },
      {
        "trait": "harmony",
        "name": "우림",
        "hanja": "友林",
        "who": "both",
        "wish": "좋은 벗이 숲처럼 많기를"
      },
      {
        "trait": "harmony",
        "name": "우재",
        "hanja": "友在",
        "who": "boy",
        "wish": "좋은 벗이 늘 곁에 있기를"
      },
      {
        "trait": "harmony",
        "name": "은규",
        "hanja": "恩圭",
        "who": "both",
        "wish": "고마움을 알고 반듯하기를"
      },
      {
        "trait": "harmony",
        "name": "선재",
        "hanja": "善在",
        "who": "both",
        "wish": "착한 마음이 늘 함께하기를"
      },
      {
        "trait": "harmony",
        "name": "정은",
        "hanja": "情垠",
        "who": "girl",
        "wish": "따뜻한 정이 끝없기를"
      },
      {
        "trait": "harmony",
        "name": "정호",
        "hanja": "正昊",
        "who": "boy",
        "wish": "하늘처럼 너르고 바르기를"
      },
      {
        "trait": "harmony",
        "name": "선경",
        "hanja": "善暻",
        "who": "girl",
        "wish": "착하고 볕처럼 따뜻하기를"
      },
      {
        "trait": "art",
        "name": "기율",
        "hanja": "基律",
        "who": "boy",
        "wish": "탄탄한 바탕 위에 가락을 얹기를"
      },
      {
        "trait": "art",
        "name": "시재",
        "hanja": "詩在",
        "who": "both",
        "wish": "시가 늘 마음에 머물기를"
      },
      {
        "trait": "art",
        "name": "예은",
        "hanja": "藝垠",
        "who": "girl",
        "wish": "솜씨가 끝없이 자라기를"
      },
      {
        "trait": "art",
        "name": "시은",
        "hanja": "詩垠",
        "who": "girl",
        "wish": "고운 말이 끝없이 이어지기를"
      },
      {
        "trait": "art",
        "name": "시환",
        "hanja": "詩煥",
        "who": "boy",
        "wish": "빛나는 말을 지어내기를"
      },
      {
        "trait": "art",
        "name": "율희",
        "hanja": "律熙",
        "who": "girl",
        "wish": "가락이 환하게 울리기를"
      },
      {
        "trait": "art",
        "name": "아림",
        "hanja": "雅林",
        "who": "girl",
        "wish": "맑은 감각이 숲처럼 깊어지기를"
      },
      {
        "trait": "art",
        "name": "예리",
        "hanja": "藝理",
        "who": "girl",
        "wish": "솜씨의 이치를 깊이 깨닫기를"
      },
      {
        "trait": "art",
        "name": "재율",
        "hanja": "在律",
        "who": "both",
        "wish": "가락이 늘 몸에 배어 있기를"
      },
      {
        "trait": "art",
        "name": "현율",
        "hanja": "炫律",
        "who": "boy",
        "wish": "가락으로 환히 빛나기를"
      }
    ],
    "sources": [
      {
        "id": "DV-D68",
        "locator": "인명용 한자 목록"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-characters",
    "variant": "default",
    "title": "이름에 자주 쓰는 글자의 뜻",
    "description": "한자를 고를 때 곁에 적는 짧은 뜻이다. 뜻은 이 서비스가 간추려 썼고, 쓸 수 있는 글자인지는 인명용 한자 목록으로 확인했다. care는 뜻이 어두워 다른 글자를 권하는 표시다.",
    "rows": [
      {
        "reading": "건",
        "hanja": "健",
        "gloss": "굳셀"
      },
      {
        "reading": "우",
        "hanja": "宇",
        "gloss": "집"
      },
      {
        "reading": "태",
        "hanja": "泰",
        "gloss": "클"
      },
      {
        "reading": "강",
        "hanja": "剛",
        "gloss": "굳셀"
      },
      {
        "reading": "무",
        "hanja": "武",
        "gloss": "굳셀"
      },
      {
        "reading": "진",
        "hanja": "振",
        "gloss": "떨칠"
      },
      {
        "reading": "승",
        "hanja": "勝",
        "gloss": "이길"
      },
      {
        "reading": "도",
        "hanja": "道",
        "gloss": "길"
      },
      {
        "reading": "민",
        "hanja": "敏",
        "gloss": "재빠를"
      },
      {
        "reading": "하",
        "hanja": "河",
        "gloss": "물"
      },
      {
        "reading": "지",
        "hanja": "志",
        "gloss": "뜻"
      },
      {
        "reading": "아",
        "hanja": "雅",
        "gloss": "맑을"
      },
      {
        "reading": "연",
        "hanja": "衍",
        "gloss": "넓을"
      },
      {
        "reading": "린",
        "hanja": "璘",
        "gloss": "옥빛"
      },
      {
        "reading": "희",
        "hanja": "喜",
        "gloss": "기쁠"
      },
      {
        "reading": "희",
        "hanja": "熙",
        "gloss": "빛날"
      },
      {
        "reading": "수",
        "hanja": "壽",
        "gloss": "목숨"
      },
      {
        "reading": "현",
        "hanja": "賢",
        "gloss": "어질"
      },
      {
        "reading": "영",
        "hanja": "永",
        "gloss": "길"
      },
      {
        "reading": "호",
        "hanja": "浩",
        "gloss": "넓을"
      },
      {
        "reading": "송",
        "hanja": "松",
        "gloss": "소나무"
      },
      {
        "reading": "재",
        "hanja": "在",
        "gloss": "있을"
      },
      {
        "reading": "안",
        "hanja": "安",
        "gloss": "편안할"
      },
      {
        "reading": "은",
        "hanja": "恩",
        "gloss": "은혜"
      },
      {
        "reading": "강",
        "hanja": "康",
        "gloss": "편안할"
      },
      {
        "reading": "인",
        "hanja": "仁",
        "gloss": "어질"
      },
      {
        "reading": "서",
        "hanja": "瑞",
        "gloss": "상서로울"
      },
      {
        "reading": "연",
        "hanja": "延",
        "gloss": "늘일"
      },
      {
        "reading": "미",
        "hanja": "美",
        "gloss": "아름다울"
      },
      {
        "reading": "연",
        "hanja": "姸",
        "gloss": "고울"
      },
      {
        "reading": "가",
        "hanja": "佳",
        "gloss": "아름다울"
      },
      {
        "reading": "지",
        "hanja": "智",
        "gloss": "슬기"
      },
      {
        "reading": "준",
        "hanja": "俊",
        "gloss": "뛰어날"
      },
      {
        "reading": "영",
        "hanja": "英",
        "gloss": "꽃부리"
      },
      {
        "reading": "수",
        "hanja": "秀",
        "gloss": "빼어날"
      },
      {
        "reading": "빈",
        "hanja": "彬",
        "gloss": "빛날"
      },
      {
        "reading": "화",
        "hanja": "華",
        "gloss": "빛날"
      },
      {
        "reading": "나",
        "hanja": "娜",
        "gloss": "아름다울"
      },
      {
        "reading": "예",
        "hanja": "禮",
        "gloss": "예도"
      },
      {
        "reading": "단",
        "hanja": "端",
        "gloss": "바를"
      },
      {
        "reading": "채",
        "hanja": "彩",
        "gloss": "빛깔"
      },
      {
        "reading": "현",
        "hanja": "炫",
        "gloss": "밝을"
      },
      {
        "reading": "혁",
        "hanja": "赫",
        "gloss": "빛날"
      },
      {
        "reading": "명",
        "hanja": "明",
        "gloss": "밝을"
      },
      {
        "reading": "영",
        "hanja": "榮",
        "gloss": "영화"
      },
      {
        "reading": "현",
        "hanja": "顯",
        "gloss": "나타날"
      },
      {
        "reading": "창",
        "hanja": "昌",
        "gloss": "창성할"
      },
      {
        "reading": "승",
        "hanja": "昇",
        "gloss": "오를"
      },
      {
        "reading": "세",
        "hanja": "世",
        "gloss": "세상"
      },
      {
        "reading": "주",
        "hanja": "珠",
        "gloss": "구슬"
      },
      {
        "reading": "이",
        "hanja": "利",
        "gloss": "이로울"
      },
      {
        "reading": "휘",
        "hanja": "輝",
        "gloss": "빛날"
      },
      {
        "reading": "성",
        "hanja": "成",
        "gloss": "이룰"
      },
      {
        "reading": "혜",
        "hanja": "慧",
        "gloss": "슬기로울"
      },
      {
        "reading": "예",
        "hanja": "叡",
        "gloss": "밝을"
      },
      {
        "reading": "서",
        "hanja": "書",
        "gloss": "글"
      },
      {
        "reading": "원",
        "hanja": "元",
        "gloss": "으뜸"
      },
      {
        "reading": "윤",
        "hanja": "允",
        "gloss": "진실로"
      },
      {
        "reading": "훈",
        "hanja": "勳",
        "gloss": "공"
      },
      {
        "reading": "윤",
        "hanja": "潤",
        "gloss": "윤택할"
      },
      {
        "reading": "유",
        "hanja": "裕",
        "gloss": "넉넉할"
      },
      {
        "reading": "진",
        "hanja": "珍",
        "gloss": "보배"
      },
      {
        "reading": "찬",
        "hanja": "燦",
        "gloss": "빛날"
      },
      {
        "reading": "재",
        "hanja": "財",
        "gloss": "재물"
      },
      {
        "reading": "원",
        "hanja": "源",
        "gloss": "근원"
      },
      {
        "reading": "보",
        "hanja": "寶",
        "gloss": "보배"
      },
      {
        "reading": "경",
        "hanja": "慶",
        "gloss": "경사"
      },
      {
        "reading": "다",
        "hanja": "多",
        "gloss": "많을"
      },
      {
        "reading": "채",
        "hanja": "采",
        "gloss": "캘"
      },
      {
        "reading": "선",
        "hanja": "善",
        "gloss": "착할"
      },
      {
        "reading": "정",
        "hanja": "正",
        "gloss": "바를"
      },
      {
        "reading": "효",
        "hanja": "孝",
        "gloss": "효도"
      },
      {
        "reading": "덕",
        "hanja": "德",
        "gloss": "큰"
      },
      {
        "reading": "온",
        "hanja": "溫",
        "gloss": "따뜻할"
      },
      {
        "reading": "유",
        "hanja": "柔",
        "gloss": "부드러울"
      },
      {
        "reading": "예",
        "hanja": "藝",
        "gloss": "재주"
      },
      {
        "reading": "지",
        "hanja": "知",
        "gloss": "알"
      },
      {
        "reading": "음",
        "hanja": "音",
        "gloss": "소리"
      },
      {
        "reading": "시",
        "hanja": "詩",
        "gloss": "시"
      },
      {
        "reading": "림",
        "hanja": "林",
        "gloss": "수풀"
      },
      {
        "reading": "율",
        "hanja": "律",
        "gloss": "가락"
      },
      {
        "reading": "성",
        "hanja": "聲",
        "gloss": "소리"
      },
      {
        "reading": "민",
        "hanja": "旻",
        "gloss": "하늘"
      },
      {
        "reading": "민",
        "hanja": "玟",
        "gloss": "옥돌"
      },
      {
        "reading": "민",
        "hanja": "珉",
        "gloss": "옥돌"
      },
      {
        "reading": "준",
        "hanja": "準",
        "gloss": "법도"
      },
      {
        "reading": "준",
        "hanja": "晙",
        "gloss": "밝을"
      },
      {
        "reading": "준",
        "hanja": "浚",
        "gloss": "깊을"
      },
      {
        "reading": "준",
        "hanja": "峻",
        "gloss": "높을"
      },
      {
        "reading": "서",
        "hanja": "序",
        "gloss": "차례"
      },
      {
        "reading": "서",
        "hanja": "徐",
        "gloss": "천천히"
      },
      {
        "reading": "서",
        "hanja": "抒",
        "gloss": "펼"
      },
      {
        "reading": "서",
        "hanja": "舒",
        "gloss": "펼"
      },
      {
        "reading": "연",
        "hanja": "娟",
        "gloss": "예쁠"
      },
      {
        "reading": "연",
        "hanja": "淵",
        "gloss": "못"
      },
      {
        "reading": "연",
        "hanja": "然",
        "gloss": "그럴"
      },
      {
        "reading": "연",
        "hanja": "蓮",
        "gloss": "연꽃"
      },
      {
        "reading": "연",
        "hanja": "妍",
        "gloss": "고울"
      },
      {
        "reading": "지",
        "hanja": "芝",
        "gloss": "지초"
      },
      {
        "reading": "지",
        "hanja": "祉",
        "gloss": "복"
      },
      {
        "reading": "지",
        "hanja": "枝",
        "gloss": "가지"
      },
      {
        "reading": "지",
        "hanja": "池",
        "gloss": "못"
      },
      {
        "reading": "우",
        "hanja": "佑",
        "gloss": "도울"
      },
      {
        "reading": "우",
        "hanja": "祐",
        "gloss": "복"
      },
      {
        "reading": "우",
        "hanja": "雨",
        "gloss": "비"
      },
      {
        "reading": "우",
        "hanja": "友",
        "gloss": "벗"
      },
      {
        "reading": "윤",
        "hanja": "尹",
        "gloss": "다스릴"
      },
      {
        "reading": "원",
        "hanja": "媛",
        "gloss": "미인"
      },
      {
        "reading": "원",
        "hanja": "苑",
        "gloss": "동산"
      },
      {
        "reading": "원",
        "hanja": "願",
        "gloss": "바랄"
      },
      {
        "reading": "원",
        "hanja": "圓",
        "gloss": "둥글"
      },
      {
        "reading": "현",
        "hanja": "鉉",
        "gloss": "솥귀"
      },
      {
        "reading": "현",
        "hanja": "玹",
        "gloss": "옥돌"
      },
      {
        "reading": "현",
        "hanja": "玄",
        "gloss": "검을"
      },
      {
        "reading": "영",
        "hanja": "映",
        "gloss": "비칠"
      },
      {
        "reading": "영",
        "hanja": "泳",
        "gloss": "헤엄칠"
      },
      {
        "reading": "영",
        "hanja": "瑛",
        "gloss": "옥빛"
      },
      {
        "reading": "수",
        "hanja": "洙",
        "gloss": "물가"
      },
      {
        "reading": "수",
        "hanja": "琇",
        "gloss": "옥돌"
      },
      {
        "reading": "수",
        "hanja": "守",
        "gloss": "지킬"
      },
      {
        "reading": "수",
        "hanja": "樹",
        "gloss": "나무"
      },
      {
        "reading": "호",
        "hanja": "昊",
        "gloss": "하늘"
      },
      {
        "reading": "호",
        "hanja": "鎬",
        "gloss": "호경"
      },
      {
        "reading": "호",
        "hanja": "虎",
        "gloss": "범"
      },
      {
        "reading": "호",
        "hanja": "湖",
        "gloss": "호수"
      },
      {
        "reading": "재",
        "hanja": "宰",
        "gloss": "재상"
      },
      {
        "reading": "재",
        "hanja": "才",
        "gloss": "재주"
      },
      {
        "reading": "재",
        "hanja": "栽",
        "gloss": "심을"
      },
      {
        "reading": "태",
        "hanja": "太",
        "gloss": "클"
      },
      {
        "reading": "성",
        "hanja": "聖",
        "gloss": "성인"
      },
      {
        "reading": "성",
        "hanja": "盛",
        "gloss": "성할"
      },
      {
        "reading": "성",
        "hanja": "星",
        "gloss": "별"
      },
      {
        "reading": "성",
        "hanja": "晟",
        "gloss": "밝을"
      },
      {
        "reading": "성",
        "hanja": "誠",
        "gloss": "정성"
      },
      {
        "reading": "성",
        "hanja": "性",
        "gloss": "성품"
      },
      {
        "reading": "진",
        "hanja": "眞",
        "gloss": "참"
      },
      {
        "reading": "진",
        "hanja": "鎭",
        "gloss": "누를"
      },
      {
        "reading": "진",
        "hanja": "晉",
        "gloss": "나아갈"
      },
      {
        "reading": "진",
        "hanja": "辰",
        "gloss": "별"
      },
      {
        "reading": "진",
        "hanja": "進",
        "gloss": "나아갈"
      },
      {
        "reading": "하",
        "hanja": "夏",
        "gloss": "여름"
      },
      {
        "reading": "하",
        "hanja": "霞",
        "gloss": "노을"
      },
      {
        "reading": "하",
        "hanja": "賀",
        "gloss": "하례할"
      },
      {
        "reading": "은",
        "hanja": "銀",
        "gloss": "은"
      },
      {
        "reading": "은",
        "hanja": "殷",
        "gloss": "성할"
      },
      {
        "reading": "은",
        "hanja": "誾",
        "gloss": "향기"
      },
      {
        "reading": "아",
        "hanja": "娥",
        "gloss": "예쁠"
      },
      {
        "reading": "아",
        "hanja": "芽",
        "gloss": "싹"
      },
      {
        "reading": "아",
        "hanja": "兒",
        "gloss": "아이"
      },
      {
        "reading": "유",
        "hanja": "柳",
        "gloss": "버들"
      },
      {
        "reading": "유",
        "hanja": "有",
        "gloss": "있을"
      },
      {
        "reading": "유",
        "hanja": "唯",
        "gloss": "오직"
      },
      {
        "reading": "유",
        "hanja": "瑜",
        "gloss": "옥"
      },
      {
        "reading": "주",
        "hanja": "周",
        "gloss": "두루"
      },
      {
        "reading": "주",
        "hanja": "柱",
        "gloss": "기둥"
      },
      {
        "reading": "주",
        "hanja": "宙",
        "gloss": "집"
      },
      {
        "reading": "주",
        "hanja": "洲",
        "gloss": "물가"
      },
      {
        "reading": "주",
        "hanja": "朱",
        "gloss": "붉을"
      },
      {
        "reading": "승",
        "hanja": "承",
        "gloss": "이을"
      },
      {
        "reading": "승",
        "hanja": "丞",
        "gloss": "도울"
      },
      {
        "reading": "혜",
        "hanja": "惠",
        "gloss": "은혜"
      },
      {
        "reading": "혜",
        "hanja": "蕙",
        "gloss": "난초"
      },
      {
        "reading": "경",
        "hanja": "京",
        "gloss": "서울"
      },
      {
        "reading": "경",
        "hanja": "景",
        "gloss": "볕"
      },
      {
        "reading": "경",
        "hanja": "敬",
        "gloss": "공경할"
      },
      {
        "reading": "경",
        "hanja": "炅",
        "gloss": "빛날"
      },
      {
        "reading": "규",
        "hanja": "奎",
        "gloss": "별"
      },
      {
        "reading": "규",
        "hanja": "圭",
        "gloss": "서옥"
      },
      {
        "reading": "기",
        "hanja": "基",
        "gloss": "터"
      },
      {
        "reading": "기",
        "hanja": "起",
        "gloss": "일어날"
      },
      {
        "reading": "기",
        "hanja": "淇",
        "gloss": "물"
      },
      {
        "reading": "기",
        "hanja": "琪",
        "gloss": "옥"
      },
      {
        "reading": "동",
        "hanja": "東",
        "gloss": "동녘"
      },
      {
        "reading": "동",
        "hanja": "桐",
        "gloss": "오동"
      },
      {
        "reading": "동",
        "hanja": "童",
        "gloss": "아이"
      },
      {
        "reading": "석",
        "hanja": "碩",
        "gloss": "클"
      },
      {
        "reading": "석",
        "hanja": "錫",
        "gloss": "주석"
      },
      {
        "reading": "석",
        "hanja": "石",
        "gloss": "돌"
      },
      {
        "reading": "철",
        "hanja": "哲",
        "gloss": "밝을"
      },
      {
        "reading": "철",
        "hanja": "澈",
        "gloss": "맑을"
      },
      {
        "reading": "상",
        "hanja": "尙",
        "gloss": "높일"
      },
      {
        "reading": "상",
        "hanja": "相",
        "gloss": "서로"
      },
      {
        "reading": "상",
        "hanja": "祥",
        "gloss": "상서로울"
      },
      {
        "reading": "환",
        "hanja": "煥",
        "gloss": "빛날"
      },
      {
        "reading": "환",
        "hanja": "桓",
        "gloss": "굳셀"
      },
      {
        "reading": "용",
        "hanja": "勇",
        "gloss": "날랠"
      },
      {
        "reading": "용",
        "hanja": "龍",
        "gloss": "용"
      },
      {
        "reading": "훈",
        "hanja": "訓",
        "gloss": "가르칠"
      },
      {
        "reading": "훈",
        "hanja": "薰",
        "gloss": "향기"
      },
      {
        "reading": "범",
        "hanja": "範",
        "gloss": "법"
      },
      {
        "reading": "병",
        "hanja": "炳",
        "gloss": "밝을"
      },
      {
        "reading": "병",
        "hanja": "秉",
        "gloss": "잡을"
      },
      {
        "reading": "소",
        "hanja": "素",
        "gloss": "흴"
      },
      {
        "reading": "소",
        "hanja": "昭",
        "gloss": "밝을"
      },
      {
        "reading": "소",
        "hanja": "韶",
        "gloss": "풍류"
      },
      {
        "reading": "정",
        "hanja": "廷",
        "gloss": "조정"
      },
      {
        "reading": "정",
        "hanja": "貞",
        "gloss": "곧을"
      },
      {
        "reading": "정",
        "hanja": "晶",
        "gloss": "맑을"
      },
      {
        "reading": "정",
        "hanja": "靜",
        "gloss": "고요할"
      },
      {
        "reading": "정",
        "hanja": "政",
        "gloss": "다스릴"
      },
      {
        "reading": "정",
        "hanja": "禎",
        "gloss": "상서로울"
      },
      {
        "reading": "정",
        "hanja": "情",
        "gloss": "뜻"
      },
      {
        "reading": "희",
        "hanja": "禧",
        "gloss": "복"
      },
      {
        "reading": "희",
        "hanja": "希",
        "gloss": "바랄"
      },
      {
        "reading": "리",
        "hanja": "利",
        "gloss": "이로울"
      },
      {
        "reading": "리",
        "hanja": "理",
        "gloss": "다스릴"
      },
      {
        "reading": "란",
        "hanja": "蘭",
        "gloss": "난초"
      },
      {
        "reading": "라",
        "hanja": "羅",
        "gloss": "벌일"
      },
      {
        "reading": "림",
        "hanja": "琳",
        "gloss": "옥"
      },
      {
        "reading": "빈",
        "hanja": "斌",
        "gloss": "빛날"
      },
      {
        "reading": "율",
        "hanja": "栗",
        "gloss": "밤나무"
      },
      {
        "reading": "일",
        "hanja": "一",
        "gloss": "한"
      },
      {
        "reading": "일",
        "hanja": "日",
        "gloss": "날"
      },
      {
        "reading": "찬",
        "hanja": "贊",
        "gloss": "도울"
      },
      {
        "reading": "찬",
        "hanja": "讚",
        "gloss": "기릴"
      },
      {
        "reading": "찬",
        "hanja": "璨",
        "gloss": "빛날"
      },
      {
        "reading": "한",
        "hanja": "翰",
        "gloss": "글"
      },
      {
        "reading": "한",
        "hanja": "漢",
        "gloss": "한수"
      },
      {
        "reading": "해",
        "hanja": "海",
        "gloss": "바다"
      },
      {
        "reading": "향",
        "hanja": "香",
        "gloss": "향기"
      },
      {
        "reading": "형",
        "hanja": "亨",
        "gloss": "형통할"
      },
      {
        "reading": "형",
        "hanja": "炯",
        "gloss": "빛날"
      },
      {
        "reading": "홍",
        "hanja": "弘",
        "gloss": "클"
      },
      {
        "reading": "홍",
        "hanja": "洪",
        "gloss": "넓을"
      },
      {
        "reading": "후",
        "hanja": "厚",
        "gloss": "두터울"
      },
      {
        "reading": "휘",
        "hanja": "徽",
        "gloss": "아름다울"
      },
      {
        "reading": "흥",
        "hanja": "興",
        "gloss": "일어날"
      },
      {
        "reading": "김",
        "hanja": "金",
        "gloss": "쇠"
      },
      {
        "reading": "이",
        "hanja": "李",
        "gloss": "오얏나무"
      },
      {
        "reading": "박",
        "hanja": "朴",
        "gloss": "순박할"
      },
      {
        "reading": "최",
        "hanja": "崔",
        "gloss": "높을"
      },
      {
        "reading": "정",
        "hanja": "鄭",
        "gloss": "나라 이름"
      },
      {
        "reading": "강",
        "hanja": "姜",
        "gloss": "성"
      },
      {
        "reading": "조",
        "hanja": "趙",
        "gloss": "나라 이름"
      },
      {
        "reading": "장",
        "hanja": "張",
        "gloss": "베풀"
      },
      {
        "reading": "임",
        "hanja": "林",
        "gloss": "수풀"
      },
      {
        "reading": "임",
        "hanja": "任",
        "gloss": "맡길"
      },
      {
        "reading": "한",
        "hanja": "韓",
        "gloss": "나라 이름"
      },
      {
        "reading": "오",
        "hanja": "吳",
        "gloss": "나라 이름"
      },
      {
        "reading": "신",
        "hanja": "申",
        "gloss": "펼"
      },
      {
        "reading": "신",
        "hanja": "辛",
        "gloss": "매울"
      },
      {
        "reading": "신",
        "hanja": "愼",
        "gloss": "삼갈"
      },
      {
        "reading": "권",
        "hanja": "權",
        "gloss": "권세"
      },
      {
        "reading": "황",
        "hanja": "黃",
        "gloss": "누를"
      },
      {
        "reading": "송",
        "hanja": "宋",
        "gloss": "나라 이름"
      },
      {
        "reading": "류",
        "hanja": "柳",
        "gloss": "버들"
      },
      {
        "reading": "유",
        "hanja": "劉",
        "gloss": "성"
      },
      {
        "reading": "유",
        "hanja": "兪",
        "gloss": "그러할"
      },
      {
        "reading": "전",
        "hanja": "全",
        "gloss": "온전할"
      },
      {
        "reading": "전",
        "hanja": "田",
        "gloss": "밭"
      },
      {
        "reading": "고",
        "hanja": "高",
        "gloss": "높을"
      },
      {
        "reading": "문",
        "hanja": "文",
        "gloss": "글월"
      },
      {
        "reading": "양",
        "hanja": "梁",
        "gloss": "들보"
      },
      {
        "reading": "양",
        "hanja": "楊",
        "gloss": "버들"
      },
      {
        "reading": "손",
        "hanja": "孫",
        "gloss": "손자"
      },
      {
        "reading": "배",
        "hanja": "裵",
        "gloss": "성"
      },
      {
        "reading": "백",
        "hanja": "白",
        "gloss": "흰"
      },
      {
        "reading": "허",
        "hanja": "許",
        "gloss": "허락할"
      },
      {
        "reading": "남",
        "hanja": "南",
        "gloss": "남녘"
      },
      {
        "reading": "심",
        "hanja": "沈",
        "gloss": "성"
      },
      {
        "reading": "노",
        "hanja": "盧",
        "gloss": "성"
      },
      {
        "reading": "노",
        "hanja": "魯",
        "gloss": "나라 이름"
      },
      {
        "reading": "곽",
        "hanja": "郭",
        "gloss": "둘레"
      },
      {
        "reading": "차",
        "hanja": "車",
        "gloss": "수레"
      },
      {
        "reading": "우",
        "hanja": "禹",
        "gloss": "성"
      },
      {
        "reading": "구",
        "hanja": "具",
        "gloss": "갖출"
      },
      {
        "reading": "구",
        "hanja": "丘",
        "gloss": "언덕"
      },
      {
        "reading": "민",
        "hanja": "閔",
        "gloss": "성"
      },
      {
        "reading": "나",
        "hanja": "羅",
        "gloss": "벌일"
      },
      {
        "reading": "엄",
        "hanja": "嚴",
        "gloss": "엄할"
      },
      {
        "reading": "채",
        "hanja": "蔡",
        "gloss": "성"
      },
      {
        "reading": "천",
        "hanja": "千",
        "gloss": "일천"
      },
      {
        "reading": "방",
        "hanja": "方",
        "gloss": "모"
      },
      {
        "reading": "공",
        "hanja": "孔",
        "gloss": "구멍"
      },
      {
        "reading": "함",
        "hanja": "咸",
        "gloss": "다"
      },
      {
        "reading": "변",
        "hanja": "卞",
        "gloss": "성"
      },
      {
        "reading": "염",
        "hanja": "廉",
        "gloss": "청렴할"
      },
      {
        "reading": "여",
        "hanja": "呂",
        "gloss": "성"
      },
      {
        "reading": "추",
        "hanja": "秋",
        "gloss": "가을"
      },
      {
        "reading": "도",
        "hanja": "都",
        "gloss": "도읍"
      },
      {
        "reading": "소",
        "hanja": "蘇",
        "gloss": "깨어날"
      },
      {
        "reading": "선",
        "hanja": "宣",
        "gloss": "베풀"
      },
      {
        "reading": "설",
        "hanja": "薛",
        "gloss": "성"
      },
      {
        "reading": "마",
        "hanja": "馬",
        "gloss": "말"
      },
      {
        "reading": "길",
        "hanja": "吉",
        "gloss": "길할"
      },
      {
        "reading": "위",
        "hanja": "魏",
        "gloss": "나라 이름"
      },
      {
        "reading": "표",
        "hanja": "表",
        "gloss": "겉"
      },
      {
        "reading": "기",
        "hanja": "奇",
        "gloss": "기이할"
      },
      {
        "reading": "반",
        "hanja": "潘",
        "gloss": "성"
      },
      {
        "reading": "왕",
        "hanja": "王",
        "gloss": "임금"
      },
      {
        "reading": "금",
        "hanja": "琴",
        "gloss": "거문고"
      },
      {
        "reading": "옥",
        "hanja": "玉",
        "gloss": "구슬"
      },
      {
        "reading": "육",
        "hanja": "陸",
        "gloss": "뭍"
      },
      {
        "reading": "인",
        "hanja": "印",
        "gloss": "도장"
      },
      {
        "reading": "맹",
        "hanja": "孟",
        "gloss": "맏"
      },
      {
        "reading": "제",
        "hanja": "諸",
        "gloss": "모두"
      },
      {
        "reading": "모",
        "hanja": "牟",
        "gloss": "보리"
      },
      {
        "reading": "탁",
        "hanja": "卓",
        "gloss": "높을"
      },
      {
        "reading": "국",
        "hanja": "鞠",
        "gloss": "성"
      },
      {
        "reading": "어",
        "hanja": "魚",
        "gloss": "물고기"
      },
      {
        "reading": "편",
        "hanja": "片",
        "gloss": "조각"
      },
      {
        "reading": "궁",
        "hanja": "宮",
        "gloss": "집"
      },
      {
        "reading": "독",
        "hanja": "獨",
        "gloss": "홀로"
      },
      {
        "reading": "갈",
        "hanja": "葛",
        "gloss": "칡"
      },
      {
        "reading": "황",
        "hanja": "皇",
        "gloss": "임금"
      },
      {
        "reading": "보",
        "hanja": "甫",
        "gloss": "클"
      },
      {
        "reading": "사",
        "hanja": "司",
        "gloss": "맡을"
      },
      {
        "reading": "공",
        "hanja": "空",
        "gloss": "빌"
      },
      {
        "reading": "선",
        "hanja": "鮮",
        "gloss": "고울"
      },
      {
        "reading": "우",
        "hanja": "于",
        "gloss": "어조사"
      },
      {
        "reading": "사",
        "hanja": "死",
        "gloss": "죽을",
        "care": true
      },
      {
        "reading": "망",
        "hanja": "亡",
        "gloss": "망할",
        "care": true
      },
      {
        "reading": "병",
        "hanja": "病",
        "gloss": "병",
        "care": true
      },
      {
        "reading": "귀",
        "hanja": "鬼",
        "gloss": "귀신",
        "care": true
      },
      {
        "reading": "악",
        "hanja": "惡",
        "gloss": "악할",
        "care": true
      },
      {
        "reading": "오",
        "hanja": "惡",
        "gloss": "악할",
        "care": true
      },
      {
        "reading": "흉",
        "hanja": "凶",
        "gloss": "흉할",
        "care": true
      },
      {
        "reading": "애",
        "hanja": "哀",
        "gloss": "슬플",
        "care": true
      },
      {
        "reading": "비",
        "hanja": "悲",
        "gloss": "슬플",
        "care": true
      },
      {
        "reading": "빈",
        "hanja": "貧",
        "gloss": "가난할",
        "care": true
      },
      {
        "reading": "살",
        "hanja": "殺",
        "gloss": "죽일",
        "care": true
      },
      {
        "reading": "쇄",
        "hanja": "殺",
        "gloss": "죽일",
        "care": true
      },
      {
        "reading": "독",
        "hanja": "毒",
        "gloss": "독",
        "care": true
      },
      {
        "reading": "통",
        "hanja": "痛",
        "gloss": "아플",
        "care": true
      },
      {
        "reading": "죄",
        "hanja": "罪",
        "gloss": "허물",
        "care": true
      },
      {
        "reading": "고",
        "hanja": "苦",
        "gloss": "쓸",
        "care": true
      },
      {
        "reading": "원",
        "hanja": "怨",
        "gloss": "원망할",
        "care": true
      },
      {
        "reading": "패",
        "hanja": "敗",
        "gloss": "패할",
        "care": true
      },
      {
        "reading": "재",
        "hanja": "災",
        "gloss": "재앙",
        "care": true
      },
      {
        "reading": "적",
        "hanja": "賊",
        "gloss": "도둑",
        "care": true
      },
      {
        "reading": "기",
        "hanja": "棄",
        "gloss": "버릴",
        "care": true
      },
      {
        "reading": "시",
        "hanja": "屍",
        "gloss": "주검",
        "care": true
      },
      {
        "reading": "묘",
        "hanja": "墓",
        "gloss": "무덤",
        "care": true
      },
      {
        "reading": "옥",
        "hanja": "獄",
        "gloss": "옥",
        "care": true
      },
      {
        "reading": "증",
        "hanja": "憎",
        "gloss": "미울",
        "care": true
      },
      {
        "reading": "요",
        "hanja": "妖",
        "gloss": "요사할",
        "care": true
      },
      {
        "reading": "음",
        "hanja": "淫",
        "gloss": "음란할",
        "care": true
      },
      {
        "reading": "도",
        "hanja": "盜",
        "gloss": "도둑",
        "care": true
      },
      {
        "reading": "상",
        "hanja": "喪",
        "gloss": "잃을",
        "care": true
      },
      {
        "reading": "한",
        "hanja": "恨",
        "gloss": "한",
        "care": true
      },
      {
        "reading": "수",
        "hanja": "愁",
        "gloss": "근심",
        "care": true
      },
      {
        "reading": "욕",
        "hanja": "辱",
        "gloss": "욕될",
        "care": true
      },
      {
        "reading": "폐",
        "hanja": "弊",
        "gloss": "해질",
        "care": true
      },
      {
        "reading": "쇠",
        "hanja": "衰",
        "gloss": "쇠할",
        "care": true
      },
      {
        "reading": "절",
        "hanja": "絶",
        "gloss": "끊을",
        "care": true
      },
      {
        "reading": "고",
        "hanja": "孤",
        "gloss": "홀로",
        "care": true
      },
      {
        "reading": "수",
        "hanja": "囚",
        "gloss": "가둘",
        "care": true
      },
      {
        "reading": "형",
        "hanja": "刑",
        "gloss": "형벌",
        "care": true
      },
      {
        "reading": "화",
        "hanja": "禍",
        "gloss": "재앙",
        "care": true
      },
      {
        "reading": "상",
        "hanja": "傷",
        "gloss": "다칠",
        "care": true
      },
      {
        "reading": "곡",
        "hanja": "哭",
        "gloss": "울",
        "care": true
      },
      {
        "reading": "누",
        "hanja": "淚",
        "gloss": "눈물",
        "care": true
      },
      {
        "reading": "루",
        "hanja": "淚",
        "gloss": "눈물",
        "care": true
      },
      {
        "reading": "암",
        "hanja": "暗",
        "gloss": "어두울",
        "care": true
      },
      {
        "reading": "부",
        "hanja": "腐",
        "gloss": "썩을",
        "care": true
      },
      {
        "reading": "렬",
        "hanja": "劣",
        "gloss": "못할",
        "care": true
      },
      {
        "reading": "열",
        "hanja": "劣",
        "gloss": "못할",
        "care": true
      },
      {
        "reading": "서",
        "hanja": "西",
        "gloss": "서녘"
      },
      {
        "reading": "문",
        "hanja": "門",
        "gloss": "문"
      },
      {
        "reading": "욱",
        "hanja": "煜",
        "gloss": "빛날"
      },
      {
        "reading": "경",
        "hanja": "暻",
        "gloss": "볕"
      },
      {
        "reading": "은",
        "hanja": "垠",
        "gloss": "끝"
      },
      {
        "reading": "준",
        "hanja": "埈",
        "gloss": "높을"
      },
      {
        "reading": "성",
        "hanja": "城",
        "gloss": "성"
      },
      {
        "reading": "균",
        "hanja": "均",
        "gloss": "고를"
      },
      {
        "reading": "곤",
        "hanja": "坤",
        "gloss": "땅"
      },
      {
        "reading": "배",
        "hanja": "培",
        "gloss": "북돋울"
      },
      {
        "reading": "숭",
        "hanja": "崇",
        "gloss": "높을"
      },
      {
        "reading": "봉",
        "hanja": "峰",
        "gloss": "봉우리"
      },
      {
        "reading": "계",
        "hanja": "桂",
        "gloss": "계수나무"
      },
      {
        "reading": "하",
        "hanja": "荷",
        "gloss": "연꽃"
      },
      {
        "reading": "람",
        "hanja": "藍",
        "gloss": "쪽빛"
      },
      {
        "reading": "무",
        "hanja": "茂",
        "gloss": "우거질"
      },
      {
        "reading": "식",
        "hanja": "植",
        "gloss": "심을"
      },
      {
        "reading": "운",
        "hanja": "芸",
        "gloss": "향풀"
      },
      {
        "reading": "민",
        "hanja": "旼",
        "gloss": "하늘"
      },
      {
        "reading": "효",
        "hanja": "曉",
        "gloss": "새벽"
      },
      {
        "reading": "욱",
        "hanja": "昱",
        "gloss": "햇빛 밝을"
      },
      {
        "reading": "서",
        "hanja": "曙",
        "gloss": "새벽"
      },
      {
        "reading": "시",
        "hanja": "時",
        "gloss": "때"
      },
      {
        "reading": "담",
        "hanja": "潭",
        "gloss": "못"
      },
      {
        "reading": "요",
        "hanja": "堯",
        "gloss": "높을"
      }
    ],
    "sources": [
      {
        "id": "DV-D68",
        "locator": "인명용 한자 목록"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-echoes",
    "variant": "default",
    "title": "타고난 성향과 이름의 울림",
    "description": "홀소리의 밝고 깊음은 『훈민정음 해례본』의 음양을 따른다. 성향과 어울리는 말은 이 서비스가 썼다.",
    "rows": [
      {
        "mood": "outward",
        "tone": "bright",
        "text": "활달한 성향에 밝은 울림이 더해져 어디서나 먼저 눈에 띄는 이름이에요."
      },
      {
        "mood": "outward",
        "tone": "dark",
        "text": "활달한 성향을 깊은 울림이 차분하게 잡아 주어 듬직한 인상을 줘요."
      },
      {
        "mood": "outward",
        "tone": "mixed",
        "text": "활달한 성향에 밝음과 깊음이 고루 섞인 울림이라 힘차면서도 넘치지 않아요."
      },
      {
        "mood": "outward",
        "tone": "plain",
        "text": "활달한 성향을 담백한 울림이 받쳐 주어 부르는 사람도 편안해요."
      },
      {
        "mood": "steady",
        "tone": "bright",
        "text": "듬직한 성향에 밝은 울림이 활기를 더해 줘요."
      },
      {
        "mood": "steady",
        "tone": "dark",
        "text": "듬직한 성향과 깊은 울림이 닮아서 믿음직한 느낌이 한층 또렷해요."
      },
      {
        "mood": "steady",
        "tone": "mixed",
        "text": "듬직한 성향에 밝음과 깊음이 고루 섞여 편안하면서도 심심하지 않은 이름이에요."
      },
      {
        "mood": "steady",
        "tone": "plain",
        "text": "듬직한 성향에 담백한 울림이 어울려 꾸밈없고 편안하게 들려요."
      },
      {
        "mood": "inward",
        "tone": "bright",
        "text": "차분하고 속 깊은 성향에 밝은 울림이 햇살처럼 들어와 다가가기 쉬운 인상을 줘요."
      },
      {
        "mood": "inward",
        "tone": "dark",
        "text": "차분하고 속 깊은 성향과 깊은 울림이 닮아서 말수가 적어도 무게가 느껴지는 이름이에요."
      },
      {
        "mood": "inward",
        "tone": "mixed",
        "text": "차분하고 속 깊은 성향에 밝음과 깊음이 고루 섞여 생각과 표현이 균형 있게 보여요."
      },
      {
        "mood": "inward",
        "tone": "plain",
        "text": "차분하고 속 깊은 성향에 담백한 울림이 어울려 맑고 단정하게 들려요."
      }
    ],
    "sources": [
      {
        "id": "DV-D64",
        "locator": "「制字解」 ㅏㅗ는 陽, ㅓㅜ는 陰"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-elements",
    "variant": "default",
    "title": "오행마다 이름에 보태는 힘",
    "description": "용신으로 이름을 보는 방식에서 오행이 뜻하는 바를 풀어 썼다. 말은 이 서비스가 썼다.",
    "rows": [
      {
        "element": "wood",
        "plain": "나무",
        "image": "곧게 자라는 나무",
        "text": "나무의 기운은 자라고 뻗는 힘이에요. 시작하는 용기와 배우려는 마음을 북돋아요.",
        "letters": [
          [
            "림",
            "林"
          ],
          [
            "수",
            "樹"
          ],
          [
            "영",
            "榮"
          ],
          [
            "동",
            "東"
          ]
        ]
      },
      {
        "element": "fire",
        "plain": "불",
        "image": "어둠을 밝히는 불",
        "text": "불의 기운은 밝히고 드러내는 힘이에요. 표현과 자신감을 북돋아요.",
        "letters": [
          [
            "현",
            "炫"
          ],
          [
            "희",
            "熙"
          ],
          [
            "승",
            "昇"
          ],
          [
            "지",
            "智"
          ]
        ]
      },
      {
        "element": "earth",
        "plain": "흙",
        "image": "모두를 받아 주는 흙",
        "text": "흙의 기운은 받아 주고 지키는 힘이에요. 꾸준함과 믿음을 북돋아요.",
        "letters": [
          [
            "재",
            "在"
          ],
          [
            "준",
            "峻"
          ],
          [
            "규",
            "圭"
          ],
          [
            "기",
            "基"
          ]
        ]
      },
      {
        "element": "metal",
        "plain": "쇠",
        "image": "잘 다듬은 쇠",
        "text": "쇠의 기운은 다듬고 맺는 힘이에요. 결단과 끝맺음을 북돋아요.",
        "letters": [
          [
            "서",
            "瑞"
          ],
          [
            "진",
            "珍"
          ],
          [
            "은",
            "銀"
          ],
          [
            "리",
            "理"
          ]
        ]
      },
      {
        "element": "water",
        "plain": "물",
        "image": "깊이 흐르는 물",
        "text": "물의 기운은 흐르고 스며드는 힘이에요. 슬기와 유연함을 북돋아요.",
        "letters": [
          [
            "하",
            "河"
          ],
          [
            "윤",
            "潤"
          ],
          [
            "연",
            "淵"
          ],
          [
            "태",
            "泰"
          ]
        ]
      }
    ],
    "sources": [
      {
        "id": "CM-D06",
        "locator": "卷一 五行의 성질"
      },
      {
        "id": "NM-P14",
        "locator": "초록: 용신을 자원오행에 적용"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-flows",
    "variant": "default",
    "title": "이웃한 소리 두 개의 울림",
    "description": "오행 두 개의 짝마다 한 행이고 차례는 상관없다. 상생·상극은 표준 규칙을 따르고, 울림의 말은 이 서비스가 썼다.",
    "rows": [
      {
        "pair": [
          "wood",
          "wood"
        ],
        "title": "나란히 선 나무",
        "text": "나무가 나란히 선 모양이에요. 곧게 뻗는 힘이 또렷해요."
      },
      {
        "pair": [
          "fire",
          "fire"
        ],
        "title": "모인 불빛",
        "text": "불빛이 모인 모양이에요. 밝고 뜨거운 기운이 또렷해요."
      },
      {
        "pair": [
          "earth",
          "earth"
        ],
        "title": "쌓인 흙",
        "text": "흙이 쌓여 언덕이 된 모양이에요. 묵직하고 한결같아요."
      },
      {
        "pair": [
          "metal",
          "metal"
        ],
        "title": "맑게 울리는 쇠",
        "text": "쇠가 함께 울리는 모양이에요. 단단하고 맑은 소리가 나요."
      },
      {
        "pair": [
          "water",
          "water"
        ],
        "title": "모여 흐르는 물",
        "text": "물이 모여 흐르는 모양이에요. 유연하고 깊어요."
      },
      {
        "pair": [
          "wood",
          "fire"
        ],
        "title": "나무와 불",
        "text": "나무가 불을 키우는 사이예요. 생각이 금세 표현으로 이어지는, 밝고 활기찬 울림이에요."
      },
      {
        "pair": [
          "fire",
          "earth"
        ],
        "title": "불과 흙",
        "text": "불이 흙을 데우는 사이예요. 따뜻하고 믿음직한 울림이에요."
      },
      {
        "pair": [
          "earth",
          "metal"
        ],
        "title": "흙과 쇠",
        "text": "흙이 쇠를 품는 사이예요. 차분하게 힘이 모이는 울림이에요."
      },
      {
        "pair": [
          "metal",
          "water"
        ],
        "title": "쇠와 물",
        "text": "쇠에 맑은 물이 맺히는 사이예요. 또렷하면서도 촉촉한 울림이에요."
      },
      {
        "pair": [
          "water",
          "wood"
        ],
        "title": "물과 나무",
        "text": "물이 나무를 기르는 사이예요. 부드럽게 자라나는 울림이에요."
      },
      {
        "pair": [
          "wood",
          "earth"
        ],
        "title": "나무와 흙",
        "text": "나무가 흙을 파고드는 사이예요. 뻗으려는 힘과 지키려는 힘이 맞서서 고집스럽게 들릴 수 있어요."
      },
      {
        "pair": [
          "fire",
          "metal"
        ],
        "title": "불과 쇠",
        "text": "불이 쇠를 달구는 사이예요. 다듬어지느라 긴장이 도는 울림이에요."
      },
      {
        "pair": [
          "earth",
          "water"
        ],
        "title": "흙과 물",
        "text": "흙이 물길을 막는 사이예요. 하고 싶은 말을 한 번 삼키는 울림이에요."
      },
      {
        "pair": [
          "metal",
          "wood"
        ],
        "title": "쇠와 나무",
        "text": "쇠가 나무를 다듬는 사이예요. 맺고 끊음이 분명해서 조금 날카롭게 들릴 수 있어요."
      },
      {
        "pair": [
          "water",
          "fire"
        ],
        "title": "물과 불",
        "text": "물과 불이 마주한 사이예요. 뜨거움과 차분함이 번갈아 나오는, 개성이 강한 울림이에요."
      }
    ],
    "sources": [
      {
        "id": "CM-D06",
        "locator": "卷二 「論相生」·「論相剋」"
      },
      {
        "id": "NM-P07",
        "locator": "초록: 현행 작명 오행"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-natures",
    "variant": "default",
    "title": "타고난 기운마다의 성향과 많고 적을 때의 말",
    "description": "성향은 일간 오행의 성품을 옛 책에서 가져와 쉬운 말로 풀었다. 많을 때와 없을 때의 말은 오행의 성질을 바탕으로 이 서비스가 썼다.",
    "rows": [
      {
        "element": "wood",
        "mood": "outward",
        "nature": "곧게 자라는 나무를 닮아 새로운 일을 시작할 때 힘이 나고, 여린 것을 보살필 줄 아는 성향이에요.",
        "many": "나무의 기운이 넉넉해서 하고 싶은 일이 많고 앞으로 나아가는 힘이 좋아요. 한 가지를 끝까지 매듭짓는 연습을 더하면 더 빛나요.",
        "missing": "나무의 기운은 보이지 않아서 처음 발을 떼는 순간에 조금 망설일 수 있어요. 곁에서 등을 살짝 밀어 주면 금세 뻗어 가요."
      },
      {
        "element": "fire",
        "mood": "outward",
        "nature": "환하게 타는 불을 닮아 마음을 솔직하게 드러내고, 함께 있는 사람까지 밝게 만드는 성향이에요.",
        "many": "불의 기운이 넉넉해서 표현이 풍부하고 금세 몰두해요. 잠깐 숨을 고르는 여유를 곁들이면 힘이 오래가요.",
        "missing": "불의 기운은 보이지 않아서 속마음을 겉으로 꺼내는 데 시간이 걸릴 수 있어요. 작은 칭찬이 큰 불씨가 돼요."
      },
      {
        "element": "earth",
        "mood": "steady",
        "nature": "넓은 땅을 닮아 믿음직하고, 여러 사람을 편안하게 품어 주는 성향이에요.",
        "many": "흙의 기운이 넉넉해서 꾸준하고 듬직해요. 가끔은 낯선 길로도 가 보면 시야가 넓어져요.",
        "missing": "흙의 기운은 보이지 않아서 한자리에 뿌리내리기까지 시간이 걸릴 수 있어요. 하루의 차례를 정해 두면 마음이 편안해져요."
      },
      {
        "element": "metal",
        "mood": "inward",
        "nature": "잘 다듬은 쇠를 닮아 옳고 그름을 또렷이 가리고, 맺고 끊음이 분명한 성향이에요.",
        "many": "쇠의 기운이 넉넉해서 야무지고 판단이 빨라요. 부드러운 말 한마디를 보태면 곁에 사람이 더 모여요.",
        "missing": "쇠의 기운은 보이지 않아서 거절하거나 마무리하는 일을 미룰 수 있어요. 작은 일부터 끝맺는 버릇이 힘이 돼요."
      },
      {
        "element": "water",
        "mood": "inward",
        "nature": "깊이 흐르는 물을 닮아 생각이 깊고, 어떤 자리에도 유연하게 어우러지는 성향이에요.",
        "many": "물의 기운이 넉넉해서 생각이 깊고 눈치가 빨라요. 떠오른 생각을 하나씩 해 보면 고민이 가벼워져요.",
        "missing": "물의 기운은 보이지 않아서 잠시 멈춰 쉬는 일을 잊기 쉬워요. 조용히 혼자 있는 시간이 힘을 채워 줘요."
      }
    ],
    "sources": [
      {
        "id": "DV-D29",
        "locator": "卷一 「論五行」: 木者其性仁 · 火者其性禮 · 惟土主信 · 金者其性義 · 水者其性智"
      },
      {
        "id": "CM-D06",
        "locator": "卷一 五行의 성질"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-numbers",
    "variant": "default",
    "title": "81수의 갈래와 짧은 풀이",
    "description": "marks는 자료 셋(DV-D69 · DV-D70 · DV-D71)이 그 수를 어떻게 적었는지다. good은 吉, half는 半吉·中吉, care는 凶, none은 말이 없음. 갈래는 엔진이 셋의 평균으로 정한다. title과 text는 자료의 문장을 옮기지 않고 이 서비스가 새로 썼다.",
    "rows": [
      {
        "number": 1,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "새싹이 트는 수",
        "text": "무엇이든 처음 여는 힘이 좋아요. 앞장서는 자리가 어울려요."
      },
      {
        "number": 2,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "갈림길의 수",
        "text": "마음이 둘로 나뉘기 쉬워요. 하나를 고르고 천천히 가면 힘이 붙어요."
      },
      {
        "number": 3,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "뜻이 피는 수",
        "text": "재주와 밝은 기운이 함께 있어요. 사람을 이끄는 매력이 있어요."
      },
      {
        "number": 4,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "기초를 다지는 수",
        "text": "바탕을 다시 살피라는 수예요. 작은 약속부터 지키면 단단해져요."
      },
      {
        "number": 5,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "고르게 갖춘 수",
        "text": "어느 한쪽으로 기울지 않고 두루 원만해요."
      },
      {
        "number": 6,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "이어받는 수",
        "text": "물려받은 덕과 곁의 도움이 든든해요."
      },
      {
        "number": 7,
        "marks": [
          "good",
          "half",
          "good"
        ],
        "title": "굳센 수",
        "text": "스스로 밀고 나가는 힘이 좋아요. 부드러운 말이 더해지면 더 빛나요."
      },
      {
        "number": 8,
        "marks": [
          "good",
          "half",
          "good"
        ],
        "title": "갈고닦는 수",
        "text": "꾸준함으로 이루는 수예요. 늦더라도 단단하게 쌓아요."
      },
      {
        "number": 9,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "재주를 감춘 수",
        "text": "솜씨는 좋은데 때를 놓치기 쉬워요. 끝맺는 습관이 열쇠예요."
      },
      {
        "number": 10,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "비워 두는 수",
        "text": "한 바퀴를 돌고 쉬어 가는 자리예요. 욕심을 덜고 다시 채워 보세요."
      },
      {
        "number": 11,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "다시 살아나는 수",
        "text": "봄을 맞은 나무처럼 차근차근 뻗어 가요."
      },
      {
        "number": 12,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "힘을 아끼는 수",
        "text": "벌인 일에 견줘 힘이 모자라기 쉬워요. 일을 줄이면 숨통이 트여요."
      },
      {
        "number": 13,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "슬기로운 수",
        "text": "머리가 빠르고 말솜씨가 좋아요. 배우고 가르치는 일에 어울려요."
      },
      {
        "number": 14,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "홀로 걷는 수",
        "text": "외로움을 타기 쉬운 수예요. 곁의 사람에게 먼저 말을 걸어 보세요."
      },
      {
        "number": 15,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "덕이 모이는 수",
        "text": "너그러워서 사람이 따라요. 윗사람과도 잘 지내요."
      },
      {
        "number": 16,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "우두머리의 수",
        "text": "사람을 모으고 이끄는 힘이 있어요."
      },
      {
        "number": 17,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "뚫고 나가는 수",
        "text": "뜻을 세우면 끝까지 가요. 고집만 조금 누르면 좋아요."
      },
      {
        "number": 18,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "뜻을 이루는 수",
        "text": "계획을 세우고 밀어붙이는 힘이 좋아요."
      },
      {
        "number": 19,
        "marks": [
          "care",
          "half",
          "care"
        ],
        "title": "구름에 가린 달의 수",
        "text": "재주는 뛰어난데 빛을 보기까지 시간이 걸려요. 서두르지 마세요."
      },
      {
        "number": 20,
        "marks": [
          "care",
          "half",
          "care"
        ],
        "title": "빈 그릇의 수",
        "text": "허전함을 느끼기 쉬운 수예요. 작은 것부터 채우는 재미를 찾아보세요."
      },
      {
        "number": 21,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "높이 뜬 달의 수",
        "text": "스스로 서서 앞에 나서는 힘이 커요."
      },
      {
        "number": 22,
        "marks": [
          "care",
          "half",
          "care"
        ],
        "title": "서리를 견디는 풀의 수",
        "text": "하던 일이 중간에 멈추기 쉬워요. 쉬는 때를 미리 정해 두세요."
      },
      {
        "number": 23,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "떠오르는 해의 수",
        "text": "맨손으로 시작해도 크게 일어서는 기운이 있어요."
      },
      {
        "number": 24,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "차곡차곡 쌓는 수",
        "text": "작은 것을 모아 넉넉하게 만드는 재주가 있어요."
      },
      {
        "number": 25,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "영리한 수",
        "text": "재주와 판단이 빨라요. 말을 둥글게 하면 사람도 얻어요."
      },
      {
        "number": 26,
        "marks": [
          "care",
          "half",
          "half"
        ],
        "title": "파도를 넘는 수",
        "text": "굴곡이 있지만 그만큼 큰일을 해내는 힘도 있어요."
      },
      {
        "number": 27,
        "marks": [
          "care",
          "half",
          "half"
        ],
        "title": "밀고 당기는 수",
        "text": "뜻이 높아 부딪치는 일이 있어요. 한발 물러서면 길이 보여요."
      },
      {
        "number": 28,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "물결을 타는 수",
        "text": "바뀌는 일이 잦아요. 마음 둘 자리를 하나 정해 두면 좋아요."
      },
      {
        "number": 29,
        "marks": [
          "good",
          "half",
          "half"
        ],
        "title": "슬기가 깊은 수",
        "text": "머리가 좋고 바라는 것도 커요. 만족할 줄 알면 더 좋아요."
      },
      {
        "number": 30,
        "marks": [
          "none",
          "half",
          "half"
        ],
        "title": "뜨고 지는 수",
        "text": "좋은 때와 쉬는 때가 번갈아 와요. 잘될 때 조금 남겨 두세요."
      },
      {
        "number": 31,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "꽃이 피는 수",
        "text": "슬기와 용기와 어짊을 고루 갖춰 두루 믿음을 얻어요."
      },
      {
        "number": 32,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "귀한 만남의 수",
        "text": "좋은 사람을 만나 일이 풀리는 기운이에요."
      },
      {
        "number": 33,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "하늘로 오르는 수",
        "text": "기세가 크고 당당해요. 겸손하면 오래가요."
      },
      {
        "number": 34,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "비바람을 지나는 수",
        "text": "고비가 있는 수예요. 혼자 안고 있지 말고 나눠 보세요."
      },
      {
        "number": 35,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "온화한 수",
        "text": "글과 예술, 가르치는 일에 어울리는 부드러운 힘이에요."
      },
      {
        "number": 36,
        "marks": [
          "care",
          "half",
          "care"
        ],
        "title": "앞장서다 지치는 수",
        "text": "남의 일에 먼저 나서느라 스스로 지치기 쉬워요. 내 몫도 챙기세요."
      },
      {
        "number": 37,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "믿음직한 수",
        "text": "맡은 일을 끝까지 해내서 사람들이 기대요."
      },
      {
        "number": 38,
        "marks": [
          "good",
          "half",
          "good"
        ],
        "title": "솜씨가 빛나는 수",
        "text": "글과 그림, 기술처럼 한 가지를 깊이 파는 일에 좋아요."
      },
      {
        "number": 39,
        "marks": [
          "good",
          "half",
          "good"
        ],
        "title": "구름이 걷히는 수",
        "text": "어려움을 지나 이름이 알려지는 기운이에요."
      },
      {
        "number": 40,
        "marks": [
          "none",
          "half",
          "care"
        ],
        "title": "물러설 줄 아는 수",
        "text": "재주는 좋은데 모험을 즐겨요. 지키는 쪽이 편해요."
      },
      {
        "number": 41,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "큰 그릇의 수",
        "text": "덕과 실력을 함께 갖춰 여러 사람의 본보기가 돼요."
      },
      {
        "number": 42,
        "marks": [
          "none",
          "care",
          "care"
        ],
        "title": "여러 갈래의 수",
        "text": "할 줄 아는 것이 많아 흩어지기 쉬워요. 하나에 모아 보세요."
      },
      {
        "number": 43,
        "marks": [
          "care",
          "half",
          "care"
        ],
        "title": "꽃비가 내리는 수",
        "text": "겉은 화려한데 속이 허전하기 쉬워요. 씀씀이를 살펴보세요."
      },
      {
        "number": 44,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "안개 낀 길의 수",
        "text": "앞이 흐려 보일 때가 있어요. 계획을 작게 나누면 걸을 만해요."
      },
      {
        "number": 45,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "순풍을 탄 수",
        "text": "큰 뜻을 품고 순하게 나아가는 힘이에요."
      },
      {
        "number": 46,
        "marks": [
          "care",
          "half",
          "care"
        ],
        "title": "짐을 실은 배의 수",
        "text": "마음의 짐이 무겁기 쉬워요. 덜어 낼 것을 먼저 찾아보세요."
      },
      {
        "number": 47,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "열매 맺는 수",
        "text": "함께하는 사람 덕에 애쓴 일이 열매를 맺어요."
      },
      {
        "number": 48,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "길을 일러 주는 수",
        "text": "생각이 깊어 남에게 길을 알려 주는 자리에 어울려요."
      },
      {
        "number": 49,
        "marks": [
          "care",
          "care",
          "half"
        ],
        "title": "바뀌는 때의 수",
        "text": "좋고 나쁨이 자주 바뀌어요. 잘될 때 서두르지 않으면 좋아요."
      },
      {
        "number": 50,
        "marks": [
          "care",
          "half",
          "care"
        ],
        "title": "반씩 섞인 수",
        "text": "한 번 이루고 나서 느슨해지기 쉬워요. 처음 마음을 적어 두세요."
      },
      {
        "number": 51,
        "marks": [
          "care",
          "half",
          "half"
        ],
        "title": "오르내리는 수",
        "text": "일찍 피었다가 쉬어 가는 모양이에요. 기본을 챙기면 다시 올라요."
      },
      {
        "number": 52,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "앞을 내다보는 수",
        "text": "눈이 밝아 기회를 먼저 알아봐요."
      },
      {
        "number": 53,
        "marks": [
          "none",
          "half",
          "care"
        ],
        "title": "속을 살피는 수",
        "text": "겉은 번듯한데 속으로 애쓰는 수예요. 힘들면 말해도 괜찮아요."
      },
      {
        "number": 54,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "천천히 가는 수",
        "text": "뜻대로 되지 않아 답답할 때가 있어요. 길게 보면 편해요."
      },
      {
        "number": 55,
        "marks": [
          "none",
          "care",
          "care"
        ],
        "title": "겉과 속이 다른 수",
        "text": "겉보기보다 속이 바빠요. 일을 줄이고 마음을 돌보세요."
      },
      {
        "number": 56,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "한 걸음 모자란 수",
        "text": "마지막 힘이 달리기 쉬워요. 끝내는 날을 먼저 정해 보세요."
      },
      {
        "number": 57,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "눈 속의 푸른 솔 수",
        "text": "어려운 때를 견디고 더 푸르러지는 힘이에요."
      },
      {
        "number": 58,
        "marks": [
          "good",
          "half",
          "half"
        ],
        "title": "늦게 피는 수",
        "text": "앞은 더디지만 뒤로 갈수록 좋아지는 모양이에요."
      },
      {
        "number": 59,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "망설이는 수",
        "text": "마음먹기까지 오래 걸려요. 작은 결정부터 빨리 해 보세요."
      },
      {
        "number": 60,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "방향을 찾는 수",
        "text": "방향을 자주 바꾸기 쉬워요. 한 가지만 끝까지 해 보세요."
      },
      {
        "number": 61,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "이름과 실속의 수",
        "text": "이름도 얻고 실속도 챙기는 힘이에요. 겸손이 지켜 줘요."
      },
      {
        "number": 62,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "기대가 앞서는 수",
        "text": "바라는 것과 되는 것이 어긋나기 쉬워요. 목표를 작게 잡아 보세요."
      },
      {
        "number": 63,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "순하게 풀리는 수",
        "text": "큰 막힘 없이 하는 일이 잘 자라는 모양이에요."
      },
      {
        "number": 64,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "쉬어 가는 수",
        "text": "애쓴 만큼 남지 않는다고 느끼기 쉬워요. 쉬는 시간을 꼭 넣으세요."
      },
      {
        "number": 65,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "해가 한가운데 뜬 수",
        "text": "집안도 일도 고르게 밝은 모양이에요."
      },
      {
        "number": 66,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "발이 묶이는 수",
        "text": "나아가지도 물러서지도 못할 때가 있어요. 도와 달라고 말해 보세요."
      },
      {
        "number": 67,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "하늘이 돕는 수",
        "text": "스스로 애쓰는 데다 돕는 사람도 있어 순하게 나아가요."
      },
      {
        "number": 68,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "집안을 일으키는 수",
        "text": "부지런하고 생각이 깊어 믿음을 얻어요."
      },
      {
        "number": 69,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "마음이 바쁜 수",
        "text": "걱정이 앞서기 쉬워요. 할 일을 적어 두면 가벼워져요."
      },
      {
        "number": 70,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "고요한 수",
        "text": "기운이 가라앉기 쉬워요. 햇볕을 쬐고 사람을 만나 보세요."
      },
      {
        "number": 71,
        "marks": [
          "none",
          "half",
          "half"
        ],
        "title": "때를 기다리는 수",
        "text": "힘은 있는데 망설여요. 용기를 한 번 내면 달라져요."
      },
      {
        "number": 72,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "반쯤 찬 달의 수",
        "text": "앞은 환하고 뒤는 흐린 모양이에요. 좋을 때 뒤를 준비하세요."
      },
      {
        "number": 73,
        "marks": [
          "none",
          "half",
          "half"
        ],
        "title": "잔잔한 수",
        "text": "크게 튀지 않아도 뒤로 갈수록 편안해요."
      },
      {
        "number": 74,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "헤매는 수",
        "text": "어디로 갈지 정하기 어려울 때가 있어요. 잘하는 것 하나를 붙드세요."
      },
      {
        "number": 75,
        "marks": [
          "none",
          "half",
          "half"
        ],
        "title": "지키는 수",
        "text": "벌이기보다 지킬 때 좋은 수예요."
      },
      {
        "number": 76,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "흩어진 수",
        "text": "모은 것이 흩어지기 쉬워요. 식구와 자주 이야기하세요."
      },
      {
        "number": 77,
        "marks": [
          "none",
          "half",
          "half"
        ],
        "title": "앞뒤가 다른 수",
        "text": "도움을 받는 때와 홀로 서는 때가 갈려요. 받은 만큼 나누면 좋아요."
      },
      {
        "number": 78,
        "marks": [
          "none",
          "half",
          "half"
        ],
        "title": "노을 지는 수",
        "text": "앞이 화려한 만큼 뒤를 차분히 챙기면 좋아요."
      },
      {
        "number": 79,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "숨 고르는 수",
        "text": "힘은 있는데 쓸 곳을 못 찾기 쉬워요. 가까운 일부터 해 보세요."
      },
      {
        "number": 80,
        "marks": [
          "care",
          "care",
          "care"
        ],
        "title": "물러나 쉬는 수",
        "text": "한 발 물러나 쉬면 마음이 편해지는 수예요."
      },
      {
        "number": 81,
        "marks": [
          "good",
          "good",
          "good"
        ],
        "title": "다시 처음으로 오는 수",
        "text": "한 바퀴를 돌아 새로 시작하는 넉넉한 힘이에요."
      }
    ],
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
        "locator": "81수리"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-surnames",
    "variant": "default",
    "title": "성씨에 흔히 쓰는 한자",
    "description": "같은 소리의 성이 여럿이면 가장 흔한 글자를 처음에 골라 둔다. 화면에서 바꿀 수 있다.",
    "rows": [
      {
        "surname": "김",
        "hanja": "金"
      },
      {
        "surname": "이",
        "hanja": "李"
      },
      {
        "surname": "박",
        "hanja": "朴"
      },
      {
        "surname": "최",
        "hanja": "崔"
      },
      {
        "surname": "정",
        "hanja": "鄭"
      },
      {
        "surname": "강",
        "hanja": "姜"
      },
      {
        "surname": "조",
        "hanja": "趙"
      },
      {
        "surname": "윤",
        "hanja": "尹"
      },
      {
        "surname": "장",
        "hanja": "張"
      },
      {
        "surname": "임",
        "hanja": "林"
      },
      {
        "surname": "한",
        "hanja": "韓"
      },
      {
        "surname": "오",
        "hanja": "吳"
      },
      {
        "surname": "서",
        "hanja": "徐"
      },
      {
        "surname": "신",
        "hanja": "申"
      },
      {
        "surname": "권",
        "hanja": "權"
      },
      {
        "surname": "황",
        "hanja": "黃"
      },
      {
        "surname": "안",
        "hanja": "安"
      },
      {
        "surname": "송",
        "hanja": "宋"
      },
      {
        "surname": "류",
        "hanja": "柳"
      },
      {
        "surname": "유",
        "hanja": "劉"
      },
      {
        "surname": "전",
        "hanja": "全"
      },
      {
        "surname": "홍",
        "hanja": "洪"
      },
      {
        "surname": "고",
        "hanja": "高"
      },
      {
        "surname": "문",
        "hanja": "文"
      },
      {
        "surname": "양",
        "hanja": "梁"
      },
      {
        "surname": "손",
        "hanja": "孫"
      },
      {
        "surname": "배",
        "hanja": "裵"
      },
      {
        "surname": "백",
        "hanja": "白"
      },
      {
        "surname": "허",
        "hanja": "許"
      },
      {
        "surname": "남",
        "hanja": "南"
      },
      {
        "surname": "심",
        "hanja": "沈"
      },
      {
        "surname": "노",
        "hanja": "盧"
      },
      {
        "surname": "하",
        "hanja": "河"
      },
      {
        "surname": "곽",
        "hanja": "郭"
      },
      {
        "surname": "성",
        "hanja": "成"
      },
      {
        "surname": "차",
        "hanja": "車"
      },
      {
        "surname": "주",
        "hanja": "朱"
      },
      {
        "surname": "우",
        "hanja": "禹"
      },
      {
        "surname": "구",
        "hanja": "具"
      },
      {
        "surname": "민",
        "hanja": "閔"
      },
      {
        "surname": "나",
        "hanja": "羅"
      },
      {
        "surname": "지",
        "hanja": "池"
      },
      {
        "surname": "엄",
        "hanja": "嚴"
      },
      {
        "surname": "채",
        "hanja": "蔡"
      },
      {
        "surname": "원",
        "hanja": "元"
      },
      {
        "surname": "천",
        "hanja": "千"
      },
      {
        "surname": "방",
        "hanja": "方"
      },
      {
        "surname": "공",
        "hanja": "孔"
      },
      {
        "surname": "현",
        "hanja": "玄"
      },
      {
        "surname": "함",
        "hanja": "咸"
      },
      {
        "surname": "변",
        "hanja": "卞"
      },
      {
        "surname": "염",
        "hanja": "廉"
      },
      {
        "surname": "여",
        "hanja": "呂"
      },
      {
        "surname": "추",
        "hanja": "秋"
      },
      {
        "surname": "도",
        "hanja": "都"
      },
      {
        "surname": "소",
        "hanja": "蘇"
      },
      {
        "surname": "석",
        "hanja": "石"
      },
      {
        "surname": "선",
        "hanja": "宣"
      },
      {
        "surname": "설",
        "hanja": "薛"
      },
      {
        "surname": "마",
        "hanja": "馬"
      },
      {
        "surname": "길",
        "hanja": "吉"
      },
      {
        "surname": "연",
        "hanja": "延"
      },
      {
        "surname": "위",
        "hanja": "魏"
      },
      {
        "surname": "표",
        "hanja": "表"
      },
      {
        "surname": "명",
        "hanja": "明"
      },
      {
        "surname": "기",
        "hanja": "奇"
      },
      {
        "surname": "반",
        "hanja": "潘"
      },
      {
        "surname": "왕",
        "hanja": "王"
      },
      {
        "surname": "금",
        "hanja": "琴"
      },
      {
        "surname": "옥",
        "hanja": "玉"
      },
      {
        "surname": "육",
        "hanja": "陸"
      },
      {
        "surname": "인",
        "hanja": "印"
      },
      {
        "surname": "맹",
        "hanja": "孟"
      },
      {
        "surname": "제",
        "hanja": "諸"
      },
      {
        "surname": "모",
        "hanja": "牟"
      },
      {
        "surname": "탁",
        "hanja": "卓"
      },
      {
        "surname": "국",
        "hanja": "鞠"
      },
      {
        "surname": "어",
        "hanja": "魚"
      },
      {
        "surname": "은",
        "hanja": "殷"
      },
      {
        "surname": "편",
        "hanja": "片"
      },
      {
        "surname": "용",
        "hanja": "龍"
      },
      {
        "surname": "남궁",
        "hanja": "南宮"
      },
      {
        "surname": "독고",
        "hanja": "獨孤"
      },
      {
        "surname": "제갈",
        "hanja": "諸葛"
      },
      {
        "surname": "황보",
        "hanja": "皇甫"
      },
      {
        "surname": "사공",
        "hanja": "司空"
      },
      {
        "surname": "선우",
        "hanja": "鮮于"
      },
      {
        "surname": "서문",
        "hanja": "西門"
      }
    ],
    "sources": [
      {
        "id": "DV-D68",
        "locator": "인명용 한자 목록"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-tones",
    "variant": "default",
    "title": "홀소리와 끝소리의 느낌",
    "description": "bright는 ㅏㅑㅗㅛ 무리(양), dark는 ㅓㅕㅜㅠ 무리(음), plain은 ㅡㅣ 무리다. 밝고 깊은 갈래는 해례본을 따르고, 느낌의 말은 이 서비스가 썼다.",
    "rows": [
      {
        "tone": "bright",
        "text": "밝은 홀소리만 모여 가볍고 환하게 들려요."
      },
      {
        "tone": "dark",
        "text": "깊은 홀소리만 모여 차분하고 무게 있게 들려요."
      },
      {
        "tone": "mixed",
        "text": "밝은 홀소리와 깊은 홀소리가 섞여 듣기에 고르고 편안해요."
      },
      {
        "tone": "plain",
        "text": "가운데에 놓인 홀소리가 많아 담백하고 반듯하게 들려요."
      },
      {
        "tone": "open",
        "text": "끝소리가 열려 있어 부를 때 여운이 길게 남아요."
      },
      {
        "tone": "closed",
        "text": "끝소리가 받침으로 닫혀 부를 때 야무지게 맺혀요."
      }
    ],
    "sources": [
      {
        "id": "DV-D64",
        "locator": "「制字解」 ㅏㅗ는 陽, ㅓㅜ는 陰"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-traits",
    "variant": "default",
    "title": "이름에 담을 바람",
    "description": "이름 후보를 나누는 갈래다. 이 서비스가 정했다.",
    "rows": [
      {
        "id": "sports",
        "korean": "운동과 힘",
        "text": "튼튼한 몸과 이기는 힘을 바라는 이름"
      },
      {
        "id": "health",
        "korean": "건강과 장수",
        "text": "오래도록 편안하기를 바라는 이름"
      },
      {
        "id": "looks",
        "korean": "빼어난 외모",
        "text": "고운 얼굴과 맵시를 바라는 이름"
      },
      {
        "id": "fame",
        "korean": "이름을 날림",
        "text": "세상에 널리 알려지기를 바라는 이름"
      },
      {
        "id": "wisdom",
        "korean": "배움과 슬기",
        "text": "총명하고 생각이 깊기를 바라는 이름"
      },
      {
        "id": "wealth",
        "korean": "넉넉한 살림",
        "text": "여유롭고 베풀 줄 알기를 바라는 이름"
      },
      {
        "id": "harmony",
        "korean": "사람 복과 화목",
        "text": "사랑받고 사랑하기를 바라는 이름"
      },
      {
        "id": "art",
        "korean": "예술과 재능",
        "text": "솜씨와 감각이 빛나기를 바라는 이름"
      }
    ],
    "sources": [
      {
        "id": "DV-D82",
        "locator": "작명법의 갈래"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "name-voices",
    "variant": "default",
    "title": "이름 첫 글자의 소리 느낌",
    "description": "첫소리가 나는 자리마다의 느낌이다. 자리의 갈래는 해례본을 따르고, 느낌의 말은 이 서비스가 썼다.",
    "rows": [
      {
        "soundClass": "molar",
        "text": "첫소리가 목 안쪽에서 단단하게 열려 또렷하고 곧은 인상을 줘요."
      },
      {
        "soundClass": "tongue",
        "text": "첫소리가 혀끝에서 톡 터져 활발하고 정겨운 인상을 줘요."
      },
      {
        "soundClass": "lip",
        "text": "첫소리가 입술에서 부드럽게 모여 포근하고 믿음직한 인상을 줘요."
      },
      {
        "soundClass": "tooth",
        "text": "첫소리가 이 사이로 맑게 스쳐 산뜻하고 세련된 인상을 줘요."
      },
      {
        "soundClass": "throat",
        "text": "첫소리가 걸림 없이 열려 편안하고 너그러운 인상을 줘요."
      },
      {
        "soundClass": "half-tongue",
        "text": "첫소리가 혀 위에서 구르듯 이어져 경쾌하고 사랑스러운 인상을 줘요."
      }
    ],
    "sources": [
      {
        "id": "DV-D64",
        "locator": "「制字解」 牙舌脣齒喉"
      }
    ],
    "references": []
  }
];
