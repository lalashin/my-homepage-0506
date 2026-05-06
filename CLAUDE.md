# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

개인 포트폴리오 홈페이지 프로젝트. 아직 초기 기획 단계이며, `docs/1-step.md`에 핵심 기능 5가지가 정의되어 있다.

## 예정 기술 스택

기획 문서(`docs/1-step.md`) 기준:

- **프레임워크:** Next.js (React 기반)
- **콘텐츠:** MDX (블로그 아티클)
- **스타일링:** Tailwind CSS
- **애니메이션:** Framer Motion
- **이메일 폼:** EmailJS + reCAPTCHA (honeypot)
- **배포:** Vercel 또는 Netlify (글로벌 CDN)

## 핵심 기능 요구사항

1. **포트폴리오 쇼케이스** — 카드형 그리드, 기술 스택 태그, 필터(언어/도메인별), 썸네일
2. **About Me + 타임라인** — 한 줄 포지셔닝 문구, 세로 타임라인, 기술 스택 시각화
3. **블로그** — MDX 기반, 카테고리/태그, 코드 하이라이팅, RSS 피드, OG 이미지 자동 생성
4. **Contact 폼** — 이메일 + 폼 병행, 스팸 방지, 소셜 링크, 자동 응답 이메일
5. **다크모드 + 반응형 + 성능** — 시스템 설정 연동 토글, Mobile-first, Lighthouse 90점 이상, WebP + lazy loading

## 성능 목표

- Lighthouse: Performance / Accessibility / SEO 각 **90점 이상**
- 이미지: WebP 포맷 + lazy loading 필수
- 다크모드: 시스템 설정 자동 연동 + 수동 전환 모두 지원

## 개발 명령어

> 프로젝트가 초기화되면 아래 명령어를 사용한다. (Next.js 기준)

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 빌드 결과 미리보기
npm run start

# 린트
npm run lint
```
