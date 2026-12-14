import { useEffect } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { site } from './data/site'
import { getRoute } from './routes'

/**
 * 현재 URL의 화면을 공통 헤더·본문·푸터에 배치합니다.
 * 브라우저 제목은 화면을 그린 뒤, 제목이 바뀔 때 갱신합니다.
 */
export function App() {
  const route = getRoute(window.location.pathname)

  useEffect(() => {
    document.title = route.title + ' | ' + site.name
  }, [route.title])

  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <Header activePath={route.activePath} />
      <main className="shell article" id="main" tabIndex={-1}>{route.element}</main>
      <Footer />
    </>
  )
}
