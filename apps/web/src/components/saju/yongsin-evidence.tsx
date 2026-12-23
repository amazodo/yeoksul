import { specialStructureLabel } from '@/features/saju/yongsin-labels';
import { citationsLabel, type YongsinReport } from '@/features/saju/yongsin-view';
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

/** 특수 구조 보류 이유와 억부 규칙 */
function EokbuEvidence({ report }: { report: YongsinReport }) {
  const { eokbu } = report.judgment.yongsin;
  if (eokbu.status === 'held') {
    return eokbu.special.map((item) => (
      <EvidenceItem
        key={item.rule.id}
        title={`판단 보류: ${specialStructureLabel(item)}`}
        body={item.rule.description}
        quote={item.rule.quote}
        sources={citationsLabel(item.rule.sources)}
      />
    ));
  }
  if (eokbu.status === 'undecided' || eokbu.rule === null) return null;
  return (
    <EvidenceItem
      title="억부 용신 규칙"
      body={eokbu.rule.description}
      sources={citationsLabel(eokbu.rule.sources) || 'DV-D33 通神论 「十二、八格」'}
    />
  );
}

/**
 * 판단 근거 (PRD 7.1: 판단 문장마다 자료 ID): 특수 구조 보류 이유, 억부 규칙, 억부·조후 관계 카드, 조후 원문.
 * 쉬운 모드는 접어 두고 전문가 모드는 펼친다.
 */
export function EvidenceList({ report }: { report: YongsinReport }) {
  const { johu } = report.judgment.yongsin;
  const card = report.relationCard;
  return (
    <ul className="space-y-2 pt-2" aria-label="강약·용신 근거">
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
        sources={`DV-D32 ${johu.row.locator}`}
      />
    </ul>
  );
}
