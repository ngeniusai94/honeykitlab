import { site } from '../data/site'

/** 라우트 목록에 없는 주소를 열면 안내 문구와 정책 페이지 링크를 표시합니다. */
export function NotFoundPage() {
  return (
    <>
      <header className="article-header"><h1>페이지를 찾을 수 없습니다</h1></header>
      <p><a href={site.privacyPath}>개인정보처리방침으로 이동</a></p>
    </>
  )
}
