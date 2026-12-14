import type { ReactElement } from 'react'
import { defaultPolicy, policies } from './data/policies'
import type { PrivacyPolicy } from './data/policies/types'
import { site } from './data/site'
import { DeleteAccountPage } from './pages/DeleteAccountPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'

type Route = {
  title: string
  activePath: string
  element: ReactElement
}

/** 앱 정책을 받아 브라우저 제목, 상단 메뉴 선택 및 정책 화면 설정을 반환합니다. */
function createPrivacyRoute(policy: PrivacyPolicy): Route {
  return {
    title: policy.name + ' 개인정보처리방침',
    activePath: site.privacyPath,
    element: <PrivacyPage policy={policy} />,
  }
}

/** 앱 정책을 받아 해당 앱의 계정 삭제 화면 설정을 반환합니다. */
function createDeleteRoute(policy: PrivacyPolicy): Route {
  return {
    title: policy.name + ' 계정 삭제 안내',
    activePath: site.deleteAccountPath,
    element: <DeleteAccountPage policy={policy} />,
  }
}

// 대표 홈이 생기면 homePath에 연결하는 설정만 HomePage로 바꿉니다.
const routes = new Map<string, Route>([
  [site.homePath, createPrivacyRoute(defaultPolicy)],
  [site.privacyPath, createPrivacyRoute(defaultPolicy)],
  [site.deleteAccountPath, createDeleteRoute(defaultPolicy)],
])

for (const policy of policies) {
  routes.set(policy.path, createPrivacyRoute(policy))
  routes.set(policy.deletePath, createDeleteRoute(policy))
}

const notFoundRoute: Route = {
  title: '페이지를 찾을 수 없습니다',
  activePath: '',
  element: <NotFoundPage />,
}

/** 주소의 pathname을 받아 마지막 슬래시를 제거하고 화면 설정을 찾습니다. 일치하지 않으면 안내 화면을 반환합니다. */
export function getRoute(pathname: string): Route {
  const path = pathname.replace(/\/$/, '') || site.homePath
  return routes.get(path) ?? notFoundRoute
}
