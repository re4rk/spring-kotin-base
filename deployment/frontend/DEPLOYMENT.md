# Frontend 배포

## 개요

프론트엔드는 Vite SPA를 nginx 이미지로 빌드해 Kubernetes에 배포합니다.

```
push to main / dev (frontend/** 변경 시)
       │
       └─ Docker 빌드 (frontend/Dockerfile)
            → ghcr.io/.../base-frontend:<sha>
                 │
                 └─ kubectl apply deployment/frontend/k8s/
```

## 매니페스트

| 파일 | 설명 |
|------|------|
| `k8s/deployment.yaml` | Frontend Deployment |
| `k8s/service.yaml` | ClusterIP Service (:80) |

Ingress는 `deployment/backend/k8s/ingress.yaml`의 `app-ingress`가 `/` 경로를 frontend로 라우팅합니다.

## 로컬 Docker 빌드

```bash
cd frontend
docker build -t base-frontend:local .
```

## 관련 문서

- 시크릿·인프라·전체 배포 흐름: [deployment/backend/DEPLOYMENT.md](../backend/DEPLOYMENT.md)
- 모니터링 (Faro): [deployment/backend/k8s/monitoring/README.md](../backend/k8s/monitoring/README.md)
