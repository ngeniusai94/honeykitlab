# honeyket.lab

Honey Kit Lab 대표 사이트입니다. 가계부 톡톡과 날씨톡톡의 개인정보처리방침과 앱별 계정 삭제 안내를 제공합니다. 한국어로 제공하며 React, TypeScript, Vite를 사용합니다.

## 실행과 배포

Node.js 22.12 이상에서 `npm ci`, `npm run dev`를 실행합니다. 타입만 확인하려면 `npm run typecheck`를 실행합니다. 배포 빌드는 `npm run build`입니다. Vercel에 저장소를 연결하고 Vite 프리셋으로 배포합니다. 배포 후 로그아웃 상태에서 `/privacy`와 `/delete-account`에 직접 접속해 확인합니다. 루트에서도 가계부 톡톡 처리방침을 볼 수 있습니다. 앱별 공개 주소는 /privacy/ymoney와 /privacy/yweather입니다.

## 코드 수정 위치

- `src/data/policies/ymoney.ts 및 yweather.ts`에서 운영 정보, 목차 순서, 처리방침 문구를 수정합니다.
- `src/main.tsx`는 React를 시작합니다.
- `src/styles.css`에서 색상, 간격, 모바일·인쇄 레이아웃을 수정합니다.
- 기능을 추가할 때는 [개발 지침](AGENTS.md)의 함수 명세와 컴포넌트 기준을 따릅니다.

- src/App.tsx에서 공통 레이아웃을 연결하고, src/routes.tsx에서 주소별 화면을 관리합니다.
- src/components에서 상단·하단 메뉴를, src/pages에서 정책과 계정 삭제 문서를 수정합니다.
- src/data/site.ts에서 공통 서비스명과 링크를 관리합니다. 대표 홈을 추가할 때 src/routes.tsx의 homePath 항목만 바꿉니다. 앱을 추가할 때는 src/data/policies에 앱별 파일을 만들고 index.ts 목록에 등록하면 정책 탭과 앱별 주소가 생깁니다.

## 마켓 제출 전 확인

- [ ] `src/data/policies/ymoney.ts 및 yweather.ts`에서 각 시행일을 확정하고, src/data/site.ts에서 공개할 개인정보 보호 담당 표기를 입력합니다. 삭제 요청 이메일을 실제로 접수·본인 확인·처리할 수 있어야 합니다.
- [ ] 개인정보와 운영 로그의 처리 근거·항목·보유기간, 삭제 방법, 백업 삭제 일정 및 법령상 보존 예외를 실제 기준으로 확정합니다.
- [ ] Supabase 프로젝트 리전과 수탁 범위, Vercel 호스팅 로그, 카카오의 역할, 제3자 제공 여부를 확인합니다. 국외 이전이 있으면 이전 항목·국가·시기·방법, 이전받는 자와 연락처, 목적·기간, 법적 근거 및 해당하는 거부 안내를 반영합니다. 가계부 톡톡 웹 앱과 Honey Kit Lab 정책 사이트의 호스팅·로그 설정을 각각 확인합니다.
- [ ] 만 14세 미만 이용 가능 여부와 해당하는 법정대리인 절차를 확정합니다. 실제 앱의 분석·오류 수집·광고 및 푸시 SDK를 확인합니다. 저장소의 알림 설정 저장 구현은 기기 토큰 등록·푸시 발송과 별개입니다.
- [ ] 아이디와 카카오의 운영 로그인·삭제 흐름을 확인합니다. 저장소에서 Apple 버튼은 보이지만 소셜 로그인 완료는 카카오만 허용하며 Apple 연결 계정 삭제도 차단합니다. Apple 로그인을 제공한다면 로그인, 토큰 폐기 및 계정 삭제 흐름을 출시 빌드에서 검증합니다.
- [ ] 현재 ymoney 인트로의 개인정보처리방침 버튼은 안내 동작을 사용합니다. 정책 사이트 배포 후 앱 링크를 공개 URL로 연결하고 실제 출시 빌드에서 열리는지 확인합니다.
- [ ] Play Console에 개인정보처리방침과 웹 삭제 요청 URL을 제출하고 데이터 보안 응답을 대조합니다. iOS 출시 시 App Store Connect의 개인정보처리방침 URL 및 App Privacy 응답도 대조합니다.

모든 운영 정보 값이 채워지면 화면의 초안 안내가 사라집니다. 값 입력 후에도 실제 출시 빌드와 문구를 대조해야 합니다.

- [ ] 날씨톡톡 운영 빌드에서 위치 권한 안내, 카카오 로컬 API 전송, FCM 지원 기기와 탈퇴 후 삭제 범위를 확인합니다. 위치기반서비스 관련 약관과 동의 요건의 적용 여부도 확인합니다.
- [ ] 가계부 톡톡의 Apple 로그인이나 FCM 푸시를 공개할 때 인증 정보, 기기 토큰, 권한과 삭제 흐름을 검증한 뒤 가계부 톡톡 문서에 반영합니다.

### 운영자가 확인한 사실

- 두 앱은 같은 운영 Supabase 프로젝트를 사용합니다. 프로젝트의 정확한 리전과 플랫폼 로그의 항목·보유기간은 대시보드에서 확인합니다.
- 운영자는 별도로 DB를 내보내거나 백업본을 보관하지 않습니다. 공개 정책에 요금제는 기재하지 않습니다.
- 날씨톡톡 개정 방침은 대표 사이트 첫 공개에 맞춰 적용합니다. 실제 공개 날짜가 정해지면 날짜를 정책에 기록합니다.
- 날씨톡톡은 iPhone 시스템 팝업으로 위치 접근 권한을 요청합니다. 위치정보 관련 약관과 동의 의무의 적용 여부는 운영 범위에 따라 확인합니다.

## 앱 소스에서 처리방침 업데이트하기

1. 공개 GitHub 저장소 링크와 운영 중인 버전의 태그 또는 커밋을 확인합니다. 릴리스 식별자가 있으면 검토한 변경 범위를 기록합니다.
2. 이전 검토 버전과 비교해 로그인, 권한, SDK, API 전송, 저장, 계정 삭제 변경을 찾습니다. 새 코드가 배포됐는지는 스토어 등록 정보나 운영자가 확인합니다.
3. 코드로 확인할 수 없는 Supabase 리전·백업, 외부 서비스의 데이터 처리 조건, 운영 로그, 미성년자 이용 기준, 시행일은 운영 설정에서 확인합니다.
4. `src/data/policies`에서 해당 앱 문서만 수정하고 타입 검사와 빌드를 실행합니다. 담당자가 정책 내용과 스토어 개인정보 라벨을 대조한 뒤 게시합니다.

날씨톡톡은 [App Store](https://apps.apple.com/kr/app/id6804687362)에서 버전 1.0.1의 공개 라벨을 확인했습니다. 라벨에는 대략적 위치·기기 ID·광고 데이터가 계정에 연결되지 않는 데이터로 표시됩니다. 운영자는 광고·이용 분석 기능을 사용하지 않는다고 확인했으므로 광고 데이터 선택 여부를 App Store Connect에서 재확인합니다. 예약 알림용 토큰이 계정과 연결되는 방식 및 카카오로 전달되는 좌표의 처리도 Apple 기준에 맞게 대조합니다.

## 외부 cron과 Supabase

외부 cron에서는 별도의 Supabase Edge Function URL을 호출하도록 구성합니다. 프로젝트 ref와 기존 함수 유무, cron 서비스가 지원하는 인증 헤더를 확인한 뒤 연결합니다. Supabase는 무료 프로젝트의 비활성을 최근 일주일간의 충분한 사용자 DB 활동으로 판단하므로 Edge Function의 HTTP 응답만으로 정지 방지를 보장할 수 없습니다. 운영 DB 활동과 프로젝트 상태를 별도로 확인하세요.

## 확인한 자료

- [ymoney 공개 소스](https://github.com/ngeniusai94/ymoney)
- [개인정보보호위원회 2026 개인정보 처리방침 작성지침](https://www.privacy.go.kr/front/bbs/bbsView.do?bbsNo=BBSMSTR_000000000049&bbscttNo=20885)
- [Google Play 사용자 데이터 정책](https://support.google.com/googleplay/android-developer/answer/10144311)
- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#privacy)
- [Vercel Vite 배포 문서](https://vercel.com/docs/frameworks/frontend/vite)
- [Supabase 프로젝트 일시중지 조건](https://supabase.com/docs/guides/platform/free-project-pausing)
