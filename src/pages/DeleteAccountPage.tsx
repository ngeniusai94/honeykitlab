import { DraftNotice } from '../components/DraftNotice'
import type { PrivacyPolicy } from '../data/policies/types'
import { site } from '../data/site'

/**
 * policy에 담긴 앱별 삭제 절차와 삭제 범위를 표시합니다.
 * 이이메일 문의처는 복사할 수 있는 일반 텍스트로 표시합니다.
 */
export function DeleteAccountPage({ policy }: { policy: PrivacyPolicy }) {
  return (
    <>
      <header className="article-header"><h1>{policy.name} 계정 삭제 안내</h1></header>
      <DraftNotice policy={policy} />
      <p className="intro">{policy.name} 계정과 연결된 데이터를 삭제하는 방법입니다.</p>
      <section>
        <h2>앱에서 계정 삭제하기</h2>
        <ol>{policy.deletionSteps.map(step => <li key={step}>{step}</li>)}</ol>
      </section>
      <section>
        <h2>계정 삭제 문의</h2>
        <p>계정 삭제 문의 이메일은 <strong>{site.privacyEmail}</strong>입니다. 문의할 때 비밀번호나 서비스 이용 기록을 적지 마세요.</p>
      </section>
      <section>
        <h2>삭제되는 기록</h2>
        <p>{policy.deletionSummary}</p>
        <p className={policy.details.retention ? '' : 'pending'}>
          {policy.details.retention || '추가로 보존하는 기록과 보유기간은 확인 중입니다.'}
        </p>
        <p><a href={policy.path}>{policy.name} 개인정보처리방침 보기</a></p>
      </section>
    </>
  )
}
