# my-homepage

개인 포트폴리오 홈페이지 프로젝트입니다.  
현재는 정적 페이지(`index.html`) 기반으로 구성되어 있으며, 향후 Next.js + MDX 기반으로 확장하는 것을 목표로 합니다.

## 프로젝트 목적

- 방문자가 30초 안에 핵심 역량을 파악할 수 있는 포트폴리오 제공
- About/타임라인/기술 스택을 통해 개인 브랜딩 강화
- 기술 블로그(MDX)로 전문성 아카이브 구축
- Contact 폼을 통한 빠른 협업/문의 전환
- 다크모드, 반응형, 성능 최적화로 사용자 경험 개선

## 현재 구현 상태

- 상단 네비게이션 + 섹션 스크롤 구조
- Hero, About, Skills, Portfolio, Contact, Footer 섹션
- 다크모드 토글 UI
- 연락 폼(허니팟 기반 스팸 방지 필드 포함)
- 포트폴리오 카드 플레이스홀더

## 폴더 구조

```text
my-homepage/
├─ index.html
├─ style.css
├─ app.js
└─ docs/
   └─ 1-step.md
```

## 로컬 실행 방법

정적 파일 프로젝트이므로 `index.html`을 브라우저에서 직접 열어 확인할 수 있습니다.

권장 방법(간단 로컬 서버):

```bash
# VS Code Live Server 또는 기타 정적 서버 사용
# 예시 (Node가 있을 때)
npx serve .
```

## 향후 계획(기획 기준)

- Next.js 기반 구조 전환
- MDX 블로그(카테고리/태그/RSS/코드 하이라이팅)
- 프로젝트 필터(언어/도메인)
- EmailJS + reCAPTCHA 적용
- Lighthouse 90+ 목표 최적화(Performance/Accessibility/SEO)

## 배포 예정

- Vercel 또는 Netlify

## 라이선스

개인 포트폴리오 용도 프로젝트입니다.
