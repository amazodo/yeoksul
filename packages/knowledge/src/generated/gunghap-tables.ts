// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const GUNGHAP_TABLES: TableDocument[] = [
  {
    "kind": "table",
    "id": "gunghap-bonds",
    "variant": "default",
    "title": "만나는 모습마다 함께 해 볼 일",
    "description": "두 사람의 일간과 일지가 만나는 모습(bond) 다섯마다 함께 해 볼 일 하나를 적었다. 합은 가까워짐, 충·형은 부딪침, 같은 글자는 닮음으로 읽는 것은 궁합 카드와 같고, 해 볼 일은 이 서비스가 지었다.",
    "rows": [
      {
        "bond": "pull",
        "tip": "가까워지기 쉬운 만큼, 서로 혼자 있는 시간도 챙겨 주세요."
      },
      {
        "bond": "spark",
        "tip": "다툰 날에는 이기려 하지 말고, 잠깐 쉬었다가 다시 이야기하세요."
      },
      {
        "bond": "clash",
        "tip": "쉬는 날을 보내는 방법과 연락하는 횟수를 미리 이야기해 두면 훨씬 편해져요."
      },
      {
        "bond": "alike",
        "tip": "닮아서 함께 놓치는 것도 있어요. 중요한 일은 다른 사람의 눈으로 한 번 더 보세요."
      },
      {
        "bond": "calm",
        "tip": "둘이 함께하는 작은 일을 하나 정해 두면 사이가 더 빨리 깊어져요."
      }
    ],
    "sources": [
      {
        "id": "CM-D06",
        "locator": "「論合」 支合 · 「論衝破」 · 「論刑」"
      }
    ],
    "references": []
  },
  {
    "kind": "table",
    "id": "gunghap-lines",
    "variant": "default",
    "title": "두 사람 사이를 부르는 한 줄",
    "description": "두 사람의 일간과 일지가 만나는 모습(bond) 다섯과, 필요한 기운을 누가 누구에게 주는지(give) 넷을 짝지어 스무 가지로 부른다. pull은 합만, spark는 합과 충·형이 함께, clash는 충·형만, alike는 같은 글자, calm은 어느 쪽도 아닌 것이다. mine은 내가 상대에게서 받는 쪽, partner는 상대가 나에게서 받는 쪽, mutual은 둘 다이다. 판단은 궁합 카드와 같고 부르는 말은 이 서비스가 지었다. 점수나 등급이 아니다.",
    "rows": [
      {
        "bond": "pull",
        "give": "mutual",
        "headline": "서로 끌리고 서로 힘이 되는 사이"
      },
      {
        "bond": "pull",
        "give": "mine",
        "headline": "끌리는 만큼 내가 힘을 얻는 사이"
      },
      {
        "bond": "pull",
        "give": "partner",
        "headline": "끌리는 만큼 내가 힘을 주는 사이"
      },
      {
        "bond": "pull",
        "give": "none",
        "headline": "마음이 먼저 가까워지는 사이"
      },
      {
        "bond": "spark",
        "give": "mutual",
        "headline": "티격태격해도 서로 힘이 되는 사이"
      },
      {
        "bond": "spark",
        "give": "mine",
        "headline": "티격태격해도 내게 힘이 되는 사이"
      },
      {
        "bond": "spark",
        "give": "partner",
        "headline": "티격태격해도 내가 힘을 주는 사이"
      },
      {
        "bond": "spark",
        "give": "none",
        "headline": "끌리는 만큼 부딪치기도 하는 사이"
      },
      {
        "bond": "clash",
        "give": "mutual",
        "headline": "달라서 서로를 채워 주는 사이"
      },
      {
        "bond": "clash",
        "give": "mine",
        "headline": "달라도 내게 든든한 힘이 되는 사이"
      },
      {
        "bond": "clash",
        "give": "partner",
        "headline": "달라도 내가 든든한 힘이 되는 사이"
      },
      {
        "bond": "clash",
        "give": "none",
        "headline": "서로 다른 속도를 맞춰 가는 사이"
      },
      {
        "bond": "alike",
        "give": "mutual",
        "headline": "닮아서 편하고 서로 힘이 되는 사이"
      },
      {
        "bond": "alike",
        "give": "mine",
        "headline": "닮은 상대에게서 힘을 얻는 사이"
      },
      {
        "bond": "alike",
        "give": "partner",
        "headline": "닮은 상대에게 힘을 주는 사이"
      },
      {
        "bond": "alike",
        "give": "none",
        "headline": "닮은 점에서 이야기가 시작되는 사이"
      },
      {
        "bond": "calm",
        "give": "mutual",
        "headline": "조용히 서로를 채워 주는 사이"
      },
      {
        "bond": "calm",
        "give": "mine",
        "headline": "곁에 있으면 내가 든든해지는 사이"
      },
      {
        "bond": "calm",
        "give": "partner",
        "headline": "곁에서 내가 힘이 되어 주는 사이"
      },
      {
        "bond": "calm",
        "give": "none",
        "headline": "둘이서 천천히 만들어 가는 사이"
      }
    ],
    "sources": [
      {
        "id": "CM-D06",
        "locator": "「論合」 支合 · 「論衝破」 · 「論刑」"
      },
      {
        "id": "DV-D52",
        "locator": "卷五 「論男女合婚」 以男女命之五行，斟酌损益"
      }
    ],
    "references": []
  }
];
