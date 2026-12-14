import type { PolicySection as Section, PrivacyPolicy } from '../data/policies/types'
import { site } from '../data/site'

export const fieldLabels = {
  retention: '백업 및 별도 보존 기준, 파기 방법',
  transfers: '수탁자 정보 및 해당하는 국외 이전 안내',
  safeguards: '서비스에 적용하는 안전조치',
  disclosures: '제3자 제공 및 아동 이용 기준',
}

type PolicySectionProps = {
  section: Section
  number: number
  policy: PrivacyPolicy
}

/**
 * 정책 본문의 조항 하나를 그립니다. section은 문구와 표의 데이터, number는 화면 번호입니다.
 * policy는 앱별 추가 설명과 삭제 주소를 제공합니다. 미확정 문구에는 확인 중을 표시합니다.
 */
export function PolicySection({ section, number, policy }: PolicySectionProps) {
  const detail = section.field ? policy.details[section.field] : ''

  return (
    <section id={section.id} aria-labelledby={section.id + '-title'}>
      <h2 id={section.id + '-title'}><span>{number}.</span> {section.title}</h2>
      {section.rows && (
        <dl className="data-list">
          {section.rows.map(([label, fields, purpose]) => (
            <div key={label}><dt>{label}</dt><dd>{fields}<br /><span>{purpose}</span></dd></div>
          ))}
        </dl>
      )}
      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {section.field && <p className={detail ? '' : 'pending'}>{detail || fieldLabels[section.field] + ' 확인 중'}</p>}
      {section.link && <a className="action" href={policy.deletePath}>계정 삭제 방법 보기 <span aria-hidden="true">→</span></a>}
      {section.contact && (
        <dl className="contact">
          <div><dt>운영 형태</dt><dd>개인 운영</dd></div>
          <div><dt>개인정보 보호 담당</dt><dd>{policy.contactName || site.privacyContactName || '공개 표기 확인 중'}</dd></div>
          <div><dt>문의 이메일</dt><dd><a href={'mailto:' + site.privacyEmail}>{site.privacyEmail}</a></dd></div>
        </dl>
      )}
    </section>
  )
}
