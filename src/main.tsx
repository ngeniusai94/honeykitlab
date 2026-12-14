import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'

// index.html의 #root에 앱을 연결합니다. 페이지 선택과 레이아웃은 App이 담당합니다.
const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('index.html에서 React를 표시할 #root 요소를 찾을 수 없습니다.')
}
createRoot(rootElement).render(<App />)
