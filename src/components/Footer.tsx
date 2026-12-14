import { site } from '../data/site'

/**
 * 안내 페이지 하단에 개인정보처리방침과 본문 시작 지점으로 이동하는 링크를 표시합니다.
 * 본문 시작 지점의 id는 App에서 main으로 지정합니다.
 */
export function Footer() {
  return (
    <footer className="shell footer">
      <span>{site.name}</span>
      <nav aria-label="하단 안내">
        <a href={site.privacyPath}>개인정보처리방침</a>
        <a href="#main">맨 위로 ↑</a>
      </nav>
    </footer>
  )
}
