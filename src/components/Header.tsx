import { site } from '../data/site'

type HeaderProps = {
  activePath: string
}

/**
 * 모든 안내 페이지 상단에 대표 브랜드와 내비게이션을 표시합니다.
 * activePath는 현재 문서의 공개 주소이며, 해당 링크에 현재 페이지 표시를 붙입니다.
 */
export function Header({ activePath }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href={site.homePath}>
          <span className="mark" aria-hidden="true"><span className="honey-jar" /></span>
          {site.name}
        </a>
        <nav aria-label="안내 페이지">
          <a href={site.privacyPath} aria-current={activePath === site.privacyPath ? 'page' : undefined}>
            개인정보처리방침
          </a>
          <a href={site.deleteAccountPath} aria-current={activePath === site.deleteAccountPath ? 'page' : undefined}>
            계정 삭제
          </a>
        </nav>
      </div>
    </header>
  )
}
