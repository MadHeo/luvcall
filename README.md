# LuvCall (러브콜)

인디 아티스트 공연 펀딩 플랫폼, **LuvCall**입니다.
팬들의 요청(러브콜)이 모여 실제 공연으로 이어지는 서비스를 지향합니다.

## 주요 기능

*   **아티스트 목록 조회**: 러브콜을 기다리는 다양한 인디 아티스트들을 확인할 수 있습니다.
*   **아티스트 상세 정보**: 각 아티스트의 소개와 관련 정보를 볼 수 있습니다.
*   **카카오 로그인**: 카카오 계정을 연동하여 간편하게 로그인/로그아웃 할 수 있습니다. (NextAuth.js v5 사용)
*   **러브콜 보내기 (예정)**: 좋아하는 아티스트에게 공연 요청을 보낼 수 있습니다.

## 기술 스택

*   **Framework**: Next.js 15+ (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **Auth**: NextAuth.js (v5)
*   **Data**: Static Data (현재는 JSON 데이터 기반)

## 시작하기 (Getting Started)

### 사전 요구사항

*   Node.js 18+
*   Kakao Developers 앱 키 (REST API 키, Client Secret)

### 설치 및 실행

1.  저장소 클론
    ```bash
    git clone https://github.com/MadHeo/luvcall.git
    cd luvcall
    ```

2.  패키지 설치
    ```bash
    npm install
    ```

3.  환경 변수 설정 (`.env.local` 파일 생성)
    ```env
    AUTH_SECRET="your-auth-secret"
    AUTH_KAKAO_ID="your-kakao-rest-api-key"
    AUTH_KAKAO_SECRET="your-kakao-client-secret"
    AUTH_URL="http://localhost:3000" # 또는 사용하는 포트
    ```

4.  개발 서버 실행
    ```bash
    npm run dev
    # 또는 특정 포트에서 실행 (예: 3001)
    npm run local
    ```

5.  브라우저에서 확인
    `http://localhost:3000` (또는 설정한 포트) 접속


### 카카오 로그인 설정 (Kakao Developers)

1.  [Kakao Developers](https://developers.kakao.com/)에 접속하여 '내 애플리케이션'을 생성합니다.
2.  **플랫폼** 설정:
    *   Web 플랫폼 등록: `http://localhost:3000` (및 사용하는 포트, 예: `http://localhost:3001`) 추가
3.  **카카오 로그인** 설정:
    *   활성화 설정: `ON`
    *   Redirect URI 등록: `http://localhost:3000/api/auth/callback/kakao` (포트가 다르다면 해당 포트로 추가)
4.  **카카오 로그인 > 보안**:
    *   Client Secret 코드 생성 및 복사 (`AUTH_KAKAO_SECRET`에 사용)
5.  **앱 키**:
    *   REST API 키 복사 (`AUTH_KAKAO_ID`에 사용)

## 프로젝트 구조


```
src/
├── app/                # App Router 페이지
│   ├── api/auth/       # NextAuth API 라우트
│   ├── artists/[id]/   # 아티스트 상세 페이지
│   └── page.tsx        # 메인 페이지
├── components/         # UI 컴포넌트
│   ├── auth/           # 인증 관련 (로그인/로그아웃 버튼)
│   ├── layout/         # 레이아웃 (헤더 등)
│   └── artists/        # 아티스트 관련 컴포넌트
├── data/               # 정적 데이터 (artists.ts)
└── auth.ts             # NextAuth 설정
```
