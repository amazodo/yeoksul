// 자동 생성 파일 — 직접 수정하지 마세요.
// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate
import type { TableDocument } from '../schema';

export const KNOWLEDGE_JUDGMENTS: TableDocument[] = [
  {
    "kind": "table",
    "id": "eokbu-yongsin",
    "variant": "officer-first",
    "title": "억부 용신 규칙 (신강이면 관살 먼저)",
    "description": "신약하면 일간을 돕는 인성·비겁을, 신강하면 일간의 힘을 빼는 식상·관성·재성을 용신으로 쓴다(旺则宜抑, 衰则宜扶). 강약이 같은 행 가운데 위에서부터 조건이 모두 맞는 첫 행을 쓴다. 가장 센 묶음이 같으면 신약은 관성·식상·재성, 신강은 비겁·인성 순으로 앞을 고른다. 중화(경계)이면 용신을 정하지 않는다.",
    "rows": [
      {
        "id": "border-output-no-resource",
        "strength": "weak",
        "monthGroup": "siksang",
        "unseen": "inseong",
        "border": "bigeop",
        "yongsin": "bigeop",
        "description": "경계인데 약 쪽이고 월령이 식상이며 인성이 일간 뺀 천간과 지지 본기에 없으면 비겁으로 일간을 돕는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (无印绶，宜用比劫)"
          }
        ]
      },
      {
        "id": "border-output-wealth-weak",
        "strength": "weak",
        "monthGroup": "siksang",
        "seen": "jaeseong",
        "border": "wealth",
        "yongsin": "jaeseong",
        "description": "경계이고 월령이 식상인데 재성이 투출하거나 지지 본기에 있으면 재성으로 식상의 힘을 받는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (伤官亦旺，宜用财)"
          }
        ]
      },
      {
        "id": "border-output-wealth-strong",
        "strength": "strong",
        "monthGroup": "siksang",
        "seen": "jaeseong",
        "border": "wealth",
        "yongsin": "jaeseong",
        "description": "경계이고 월령이 식상인데 재성이 투출하거나 지지 본기에 있으면 재성으로 식상의 힘을 받는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (伤官亦旺，宜用财)"
          }
        ]
      },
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
        "id": "strong-officer",
        "strength": "strong",
        "present": "gwanseong",
        "yongsin": "gwanseong",
        "description": "신강하면 먼저 관살로 일간을 누른다 (극제, 建禄格의 禄劫用官을 모든 신강에 넓혀 쓴다)",
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 (禄劫用官)"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「五、何知章」 任氏曰 (身旺财旺无食伤者, 必须有官有杀)"
          }
        ]
      },
      {
        "id": "strong-output",
        "strength": "strong",
        "present": "siksang",
        "yongsin": "siksang",
        "description": "관살이 없으면 식상으로 남는 힘을 흘려보낸다 (설기)",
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
    "id": "eokbu-yongsin",
    "variant": "output-first",
    "title": "억부 용신 규칙 (신강이면 식상 먼저)",
    "description": "신약하면 일간을 돕는 인성·비겁을, 신강하면 일간의 힘을 빼는 식상·관성·재성을 용신으로 쓴다(旺则宜抑, 衰则宜扶). 강약이 같은 행 가운데 위에서부터 조건이 모두 맞는 첫 행을 쓴다. 가장 센 묶음이 같으면 신약은 관성·식상·재성, 신강은 비겁·인성 순으로 앞을 고른다. 중화(경계)이면 용신을 정하지 않는다.",
    "rows": [
      {
        "id": "border-output-no-resource",
        "strength": "weak",
        "monthGroup": "siksang",
        "unseen": "inseong",
        "border": "bigeop",
        "yongsin": "bigeop",
        "description": "경계인데 약 쪽이고 월령이 식상이며 인성이 일간 뺀 천간과 지지 본기에 없으면 비겁으로 일간을 돕는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (无印绶，宜用比劫)"
          }
        ]
      },
      {
        "id": "border-output-wealth-weak",
        "strength": "weak",
        "monthGroup": "siksang",
        "seen": "jaeseong",
        "border": "wealth",
        "yongsin": "jaeseong",
        "description": "경계이고 월령이 식상인데 재성이 투출하거나 지지 본기에 있으면 재성으로 식상의 힘을 받는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (伤官亦旺，宜用财)"
          }
        ]
      },
      {
        "id": "border-output-wealth-strong",
        "strength": "strong",
        "monthGroup": "siksang",
        "seen": "jaeseong",
        "border": "wealth",
        "yongsin": "jaeseong",
        "description": "경계이고 월령이 식상인데 재성이 투출하거나 지지 본기에 있으면 재성으로 식상의 힘을 받는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (伤官亦旺，宜用财)"
          }
        ]
      },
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
    "id": "eokbu-yongsin",
    "variant": "rok-officer",
    "title": "억부 용신 규칙 (건록·양인에 관살이 통근하면 관살 먼저)",
    "description": "신약하면 일간을 돕는 인성·비겁을, 신강하면 일간의 힘을 빼는 식상·관성·재성을 용신으로 쓴다(旺则宜抑, 衰则宜扶). 강약이 같은 행 가운데 위에서부터 조건이 모두 맞는 첫 행을 쓴다. 가장 센 묶음이 같으면 신약은 관성·식상·재성, 신강은 비겁·인성 순으로 앞을 고른다. 중화(경계)이면 용신을 정하지 않는다.",
    "rows": [
      {
        "id": "border-output-no-resource",
        "strength": "weak",
        "monthGroup": "siksang",
        "unseen": "inseong",
        "border": "bigeop",
        "yongsin": "bigeop",
        "description": "경계인데 약 쪽이고 월령이 식상이며 인성이 일간 뺀 천간과 지지 본기에 없으면 비겁으로 일간을 돕는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (无印绶，宜用比劫)"
          }
        ]
      },
      {
        "id": "border-output-wealth-weak",
        "strength": "weak",
        "monthGroup": "siksang",
        "seen": "jaeseong",
        "border": "wealth",
        "yongsin": "jaeseong",
        "description": "경계이고 월령이 식상인데 재성이 투출하거나 지지 본기에 있으면 재성으로 식상의 힘을 받는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (伤官亦旺，宜用财)"
          }
        ]
      },
      {
        "id": "border-output-wealth-strong",
        "strength": "strong",
        "monthGroup": "siksang",
        "seen": "jaeseong",
        "border": "wealth",
        "yongsin": "jaeseong",
        "description": "경계이고 월령이 식상인데 재성이 투출하거나 지지 본기에 있으면 재성으로 식상의 힘을 받는다 (잠정)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十二、伤官」 任氏曰 (伤官亦旺，宜用财)"
          }
        ]
      },
      {
        "id": "weak-official-output",
        "strength": "weak",
        "dominant": "gwanseong",
        "dominantOverall": true,
        "seen": "siksang",
        "unseen": "inseong",
        "yongsin": "siksang",
        "description": "신약한데 관살이 비겁·인성보다도 세고, 인성이 일간 뺀 천간과 지지 본기에 없으며 식상이 보이면, 식상으로 관살을 누른다 (식신제살)",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "通神论 「二十七、刚柔」 任氏曰 (原局无劫印邦身，用食神制杀)"
          },
          {
            "id": "DV-D33",
            "locator": "通神论 「二十一、官杀」 例8 (妙在无金，时透食神制杀)"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「十七、反局」 例8 (足以用辛金制杀)"
          }
        ]
      },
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
        "id": "strong-rok-officer",
        "strength": "strong",
        "presentAny": [
          "jaeseong",
          "inseong"
        ],
        "monthGroup": "bigeop",
        "revealedTenGod": "jeonggwan",
        "rooted": "gwanseong",
        "monthStemNot": "siksang",
        "yongsin": "gwanseong",
        "description": "건록·양인 월령에 정관이 투출해 지지에 뿌리를 두고 재성이나 인성이 돕고 월간이 식상이 아니면 정관으로 일간을 누른다",
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 (禄劫用官，干头透出为奇)"
          },
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 (又要财印相随)"
          }
        ]
      },
      {
        "id": "strong-rok-killing",
        "strength": "strong",
        "monthGroup": "bigeop",
        "revealedTenGod": "pyeongwan",
        "rootedFree": "gwanseong",
        "seen": "siksang",
        "yongsin": "gwanseong",
        "description": "건록·양인 월령에 편관이 투출해, 일간 쪽 합에 묶이지 않은 지지에 뿌리를 두고, 식상이 편관을 다스리면 편관으로 일간을 누른다. 편관의 뿌리가 일간 쪽 합에 묶이면 통근으로 보지 않는다",
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 (禄劫用煞，必须制伏)"
          },
          {
            "id": "DV-D33",
            "locator": "六亲论 「九、奋郁」 例1 (子辰拱水，则戊土之根不固)"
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
    "variant": "combination-first",
    "title": "격국 취격 단계 (회국 먼저)",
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
    "id": "gyeokguk-selection",
    "variant": "main-first",
    "title": "격국 취격 단계 (본기 투출 먼저)",
    "description": "월지(월령)로 격을 잡는 순서. 기준(basis)이 같은 행을 위에서부터 보고 처음 격을 낸 단계를 쓴다. 투간은 연·월·시 천간(일간 제외)에 드러난 것이다. 비견은 건록, 겁재는 양간의 양인 지지이면 양인, 아니면 월겁(건록과 같은 격)으로 부른다. 사령 기준인데 절입 후 경과 일수를 모르면 투간 기준으로 잡는다.",
    "rows": [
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
        "step": "wolgeop",
        "description": "음간의 월지 본기가 겁재이고 다른 지장간이 투간하지 않았으면 월겁이고 건록과 같은 격으로 본다. 다른 지장간이 투간했으면 그 지장간으로 격을 잡는다(앞 단계).",
        "sources": [
          {
            "id": "DV-D34",
            "locator": "「论建禄月劫」 故建禄与月劫，可同一格，不必加分"
          },
          {
            "id": "DV-D34",
            "locator": "「论杂气如何取用」 透干会取其清者用之"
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
    "id": "johu-yongsin",
    "variant": "default",
    "title": "조후 용신",
    "description": "일간과 월지(태어난 달)로 정하는 조후 용신 120칸. primary는 으뜸으로 쓰는 천간, auxiliary는 다음으로 쓰거나 돕는 천간이고 원문 순서를 지킨다. 원문이 조건(若·如·或…)을 붙여 든 천간은 넣지 않고 note에 적는다. 쓰라는 말 없이 좋은 조합만 든 칸은 unranked이다. scope가 season이면 그 달 단락이 없거나 계절 단락에서 그 달을 든 것이다. 그달 중기(中氣) 앞뒤로 용신을 나눠 든 4칸(乙 午·酉월, 癸 辰월, 壬 丑월)은 halves에 보름별 값을 두고, 날짜를 모르면 primary·auxiliary를 쓴다(T3.8, 壬 丑월은 T4.4).",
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
        "quote": "臘月壬水，先取丙火，丁甲為佐",
        "halves": {
          "early": {
            "primary": [
              "丙"
            ],
            "auxiliary": [],
            "quote": "專用丙火"
          },
          "late": {
            "primary": [
              "丙"
            ],
            "auxiliary": [
              "甲"
            ],
            "quote": "亦用丙火，甲木佐之"
          }
        },
        "note": "上半月(大寒 앞)은 丙만, 下半月(大寒 뒤)은 甲으로 돕는다. 끝 줄 요약이 丁甲을 함께 든다."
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
        "note": "丁이 드러나는 것을 꺼린다. 上半月은 庚辛이 休囚라 比劫으로 돕고 下半月은 比劫이 없어도 된다고 나누지만 용신은 같아 halves를 두지 않는다(T4.4)."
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
        "id": "follow-weak-false",
        "rule": "follow-weak",
        "name": "假从",
        "minSupportRatio": 0.2,
        "maxSupportRatio": 0.3,
        "minDominantShare": 0.5,
        "falseFollow": true,
        "quote": "假从亦可发其身",
        "description": "일간을 돕는 힘이 2할을 넘어 진종에는 못 미치지만 3할 이하이고 비겁·인성에 녹왕·장생 뿌리가 없으면 가종으로 보고 억부 용신을 보류한다. 프로파일 설정 falseFollow가 켜졌을 때만 쓴다 (T4.4).",
        "sources": [
          {
            "id": "DV-D33",
            "locator": "六亲论 「十四、假从」 (假从亦可发其身)"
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
    "note": "비율 문턱(0.2·0.4·0.85, 묶음 몫 0.5·0.75)은 원문 수치가 아니라 고전 명조 테스트셋(T3.2)으로 맞춘 값이다. 화기의 辰(龙以运之), 진화·가화의 구분, 两气成形은 아직 따지지 않고 모두 보류로 묶는다. 가종(follow-weak-false)과 종아·종강·화기·전왕의 다른 조건은 프로파일 settings.special을 켤 때만 본다(T4.4)."
  },
  {
    "kind": "table",
    "id": "yongsin-roles",
    "variant": "controls-yongsin",
    "title": "용신 계열 역할 (기신 = 용신을 극하는 오행)",
    "description": "희신은 용신을 돕는 오행(辅格助用), 기신은 용신을 해치는 오행(破格损用)이다. 용신이 모자라면 용신을 생하는 오행이 희신, 용신을 극하는 오행이 기신, 기신을 생하는 오행(용신이 극하는 오행)이 구신, 용신이 생하는 오행이 한신이다. 용신이 남으면 用木 예시의 木有余 문장과 같다: 용신이 생하는 오행이 희신, 용신을 극하는 오행이 기신, 용신을 생하는 오행이 구신, 용신이 극하는 오행이 한신이다. relation은 용신 오행에서 본 관계다.",
    "rows": [
      {
        "abundance": "deficient",
        "role": "huisin",
        "relation": "generatesMe"
      },
      {
        "abundance": "deficient",
        "role": "gisin",
        "relation": "controlsMe"
      },
      {
        "abundance": "deficient",
        "role": "gusin",
        "relation": "iControl"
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
        "locator": "六亲论 「十一、闲神」 任氏曰 (喜神者, 辅格助用之神也 / 忌神者, 破格损用之神也; 木有余, 以金为忌神, 以水为仇神)"
      },
      {
        "id": "DV-D33",
        "locator": "六亲论 「五、何知章」 任氏曰 (用甲木 忌神必是庚辛申酉之金 / 寅中丙火用神 以水为忌神 / 何知其人凶 甲木为当令之忌神, 又遇水之生)"
      }
    ],
    "references": [],
    "note": "「闲神」 用木 예시의 木不足 문장(土가 忌神, 金이 仇神)과 기신·구신 이름만 서로 바뀌고, 나쁜 두 오행은 같다. 「何知章」 任氏曰은 기신을 용신을 극하는 오행으로 쓰고, 기신을 생하는 오행을 해롭게 다룬다. 일반 정의 문장만 따라 나머지 둘을 모두 한신으로 두는 안은 用木 예시의 木不足 줄과 「闲神」 例1이 기신으로 든 오행(庚金)을 한신으로 만들어 뺐다 (AI 자문 교차 검증, 2026-12-25)."
  },
  {
    "kind": "table",
    "id": "yongsin-roles",
    "variant": "hansin-example",
    "title": "용신 계열 역할 (「闲神」 예시)",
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
];
