# base

모노레포: `frontend/` · `backend/` · `mobile/` · `deployment/`  
루트에서 `yarn lint` → `mobile/` lint (또는 `cd mobile && yarn lint`).

## 로컬 개발

```bash
# 1. 인프라 (MySQL, Redis, MinIO, Mailpit)
cd deployment/docker && docker compose up -d

# 2. Backend 환경변수
cp backend/.env.example backend/.env

# 3. 실행
cd backend && ./gradlew :api:bootRun
cd frontend && npm install && npm run dev
cd mobile && yarn install && yarn start   # @base/base · feature: yarn start:chat 등
```

Frontend 추가 설정이 필요하면 `frontend/.env.example`을 참고해 `.env.local`을 만드세요.  
Mobile은 `mobile/.env.example`을 참고하세요 (현재 스캐폴드 — API 연동 전).

## 환경변수

| 파일 | 커밋 | 용도 |
|------|------|------|
| `backend/.env.example` | O | 백엔드 로컬 설정 템플릿 |
| `backend/.env` | X | 로컬 시크릿 (gitignore) |
| `frontend/.env.example` | O | Vite 공개 변수 문서 |
| `frontend/.env.local` | X | 로컬 override (gitignore) |
| `mobile/.env.example` | O | Expo 공개 변수 문서 |
| `mobile/.env` | X | 로컬 override (gitignore) |

운영(K8s)은 `deployment/k8s/configmap.yaml` + GitHub Secrets를 사용합니다. 자세한 내용은 [deployment/DEPLOYMENT.md](deployment/DEPLOYMENT.md)를 참고하세요.
