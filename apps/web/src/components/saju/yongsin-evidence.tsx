import { FOLLOWED_YONGSIN_BASIS, type EokbuJudgment } from '@yeoksul/engine';

import { specialStructureLabel } from '@/features/saju/yongsin-labels';
import { citationsLabel, eokbuRuleText, type YongsinReport } from '@/features/saju/yongsin-view';
import { webfontText } from '@/lib/hanja-forms';

/** 근거 한 항목: 제목, 설명, 원문 구절, 자료 ID (웹폰트에 없는 간체자는 정자로) */
function EvidenceItem({
  title,
  body,
  quote,
  sources,
}: {
  title: string;
  body: string;
  quote?: string;
  sources: string;
}) {
  return (
    <li className="space-y-1 rounded-lg border bg-card p-3">
      <p className="text-sm font-semibold">{webfontText(title)}</p>
      <p className="text-sm leading-relaxed">{webfontText(body)}</p>
      {quote !== undefined && (
        <p className="font-hanja text-xs text-muted-foreground">「{webfontText(quote)}」</p>
      )}
      <p className="text-xs text-muted-foreground">근거: {webfontText(sources)}</p>
    </li>
  );
}

/** 강약 셈법 한 줄 (T3.3: 득령·득지·득세 점수, 경계 폭 STRENGTH_BALANCED_MARGIN) */
const STRENGTH_METHOD_TEXT =
  '득령·득지·득세로 일간을 돕는 힘과 빼는 힘을 점수로 셈합니다. 지지 한 글자가 나를 도울 때는 본기와 뿌리(지장간에 든 일간과 같은 오행) 가운데 큰 쪽 하나만 셉니다. 본기가 힘을 빼는 기운이면 그 본기는 빼는 힘으로도 셉니다. 월지는 두 배로 셉니다. 돕는 몫은 돕는 힘 ÷ (돕는 힘 + 빼는 힘)으로 강약 기여 표 밑에 나오며, 45~55%면 경계로 두고 단정하지 않습니다.';

/** 특수 구조의 규칙 행들: 보류 이유, 전왕 순세 용신이면 순세 근거도 (T8.3 RV-037) */
function SpecialEvidence({ eokbu }: { eokbu: Extract<EokbuJudgment, { special: unknown }> }) {
  const held = eokbu.status === 'held';
  const items = eokbu.special.map((item) => (
    <EvidenceItem
      key={item.rule.id}
      title={`${held ? '판단 보류' : '특수 구조'}: ${specialStructureLabel(item)}`}
      body={item.rule.description}
      quote={item.rule.quote}
      sources={citationsLabel(item.rule.sources)}
    />
  ));
  if (held) return items;
  return [
    ...items,
    <EvidenceItem
      key="followed-yongsin"
      title="순세 용신"
      body={FOLLOWED_YONGSIN_BASIS.description}
      quote={FOLLOWED_YONGSIN_BASIS.quote}
      sources={citationsLabel(FOLLOWED_YONGSIN_BASIS.sources)}
    />,
  ];
}

/** 특수 구조 이유와 억부 규칙 */
function EokbuEvidence({ report }: { report: YongsinReport }) {
  const { eokbu } = report.judgment.yongsin;
  if ('special' in eokbu) return <SpecialEvidence eokbu={eokbu} />;
  const body = eokbuRuleText(eokbu);
  if (body === null) return null;
  return (
    <EvidenceItem
      title="억부 용신 규칙"
      body={body}
      sources={citationsLabel(report.sources.eokbu)}
    />
  );
}

/**
 * 판단 근거 (PRD 7.1: 판단 문장마다 자료 ID): 강약 셈법, 특수 구조 보류 이유, 억부 규칙, 억부·조후 관계 카드, 조후 원문.
 * 쉬운 모드는 접어 두고 전문가 모드는 펼친다.
 */
export function EvidenceList({ report }: { report: YongsinReport }) {
  const { johu } = report.judgment.yongsin;
  const card = report.relationCard;
  return (
    <ul className="space-y-2 pt-2" aria-label="강약·용신 근거">
      <EvidenceItem
        title="강약 셈법"
        body={STRENGTH_METHOD_TEXT}
        sources={citationsLabel(report.sources.strength)}
      />
      <EokbuEvidence report={report} />
      {card !== undefined && (
        <EvidenceItem
          title={card.title}
          body={card.then.statement}
          sources={citationsLabel(card.sources)}
        />
      )}
      <EvidenceItem
        title="조후 용신 원문"
        body={`${johu.row.locator}에서 든 천간입니다.`}
        quote={johu.row.quote}
        sources={citationsLabel(report.sources.johu)}
      />
    </ul>
  );
}
