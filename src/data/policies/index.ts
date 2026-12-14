import { ymoneyPolicy } from './ymoney'
import { yweatherPolicy } from './yweather'

// 정책 탭 순서와 라우트 목록을 함께 관리합니다. 첫 번째 앱이 기본 정책입니다.
export const policies = [ymoneyPolicy, yweatherPolicy]
export const defaultPolicy = ymoneyPolicy
