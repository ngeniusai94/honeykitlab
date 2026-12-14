import type { PrivacyPolicy } from '../data/policies/types'
import { site } from '../data/site'

/**
 * 정책과 계정 삭제 안내에서 공유하는 초안 표시입니다.
 * policy는 현재 앱의 문서입니다. 시행일, 담당 표기와 각 검토 항목을 모두 채우면 숨깁니다.
 */
export function DraftNotice({ policy }: { policy: PrivacyPolicy }) {
  const detailsComplete = Object.values(policy.details).every(text => text.trim() !== '')
  const contactName = policy.contactName || site.privacyContactName
  const isReady = policy.effectiveDate.trim() !== '' && contactName.trim() !== '' && detailsComplete

  if (isReady) return null

  return <p className="draft" role="note">검토용 초안입니다. 마켓 제출 전에 운영 정보를 확정해야 합니다.</p>
}
