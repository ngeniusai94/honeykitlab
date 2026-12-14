import { DraftNotice } from '../components/DraftNotice'
import { PolicySection } from '../components/PolicySection'
import { policies } from '../data/policies'
import type { PrivacyPolicy } from '../data/policies/types'

/**
 * 선택된 앱의 정책을 표시합니다. policy는 해당 앱의 제목, 시행일, 조항을 담습니다.
 * 앱 전환은 일반 링크를 사용하므로 북마크, 새 탭, 브라우저 뒤로 가기가 동작합니다.
 */
export function PrivacyPage({ policy }: { policy: PrivacyPolicy }) {
  return (
    <>
      <nav className="policy-tabs" aria-label="서비스별 개인정보처리방침">
        {policies.map(item => (
          <a key={item.path} href={item.path} aria-current={item.path === policy.path ? 'page' : undefined}>
            {item.name}
          </a>
        ))}
      </nav>
      <header className="article-header">
        <h1>{policy.name} 개인정보처리방침</h1>
        <p className="date">시행일 {policy.effectiveDate || '확정 예정'}</p>
        {policy.previousPolicy && (
          <p className="date"><a href={policy.previousPolicy.url}>{policy.previousPolicy.date} 시행 방침 보기</a></p>
        )}
      </header>
      <DraftNotice policy={policy} />
      <p className="intro">{policy.intro}</p>
      <nav className="contents" aria-label="개인정보처리방침 목차">
        <h2>목차</h2>
        <ol>{policy.sections.map(section => <li key={section.id}><a href={'#' + section.id}>{section.title}</a></li>)}</ol>
      </nav>
      {policy.sections.map((section, index) => (
        <PolicySection key={section.id} section={section} number={index + 1} policy={policy} />
      ))}
    </>
  )
}
