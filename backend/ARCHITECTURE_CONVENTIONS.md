# 백엔드 아키텍처 컨벤션

이 문서는 `backend/`의 구조 규칙을 설명하고, 각 규칙을 어떤 ArchUnit 테스트가 지켜 주는지 연결해 둡니다.
규칙을 어기면 `./gradlew :architecture-test:test`에서 테스트가 실패합니다. 새 규칙은 아래 두 파일에 추가하세요.

- `architecture-test/src/test/kotlin/com/ark/architecture/ArchitectureRulesTest.kt` — 레이어, 도메인 독립성, 순환, 네이밍, 코딩 규칙
- `architecture-test/src/test/kotlin/com/ark/architecture/PackageDependencyTest.kt` — 기능(feature) 패키지 간 의존 방향

## 1. 모듈 구조

| 모듈 | 역할 | 의존하는 모듈 |
|------|------|----------------|
| `domain` | 엔티티, Repository 인터페이스, 도메인 이벤트, 외부 시스템 포트(`*Client` 인터페이스) | 없음 |
| `clients` | 포트의 구현체(어댑터): SMTP, Slack, Kakao, FCM, SMS, SSE, MinIO, OAuth HTTP | `domain` |
| `api` | 실행 가능한 Spring Boot 앱: 컨트롤러, 서비스, 설정, 보안 | `domain`, `clients` |
| `tools` | 수동 테스트용 HTML/요청 파일 (코드 모듈 아님) | - |
| `architecture-test` | ArchUnit 아키텍처 테스트 전용. 프로덕션 코드 없음 | `api`, `domain`, `clients` (테스트 전용) |

ArchUnit은 `architecture-test` 모듈에 모아 두었습니다. `api`/`domain`/`clients`의 프로덕션 클래스만 분석하고, 이 모듈 자신은 분석 대상에서 제외합니다.

이 규칙을 통째로 없애려면 다음 두 가지만 지우면 됩니다.

1. `backend/architecture-test/` 디렉터리
2. `backend/settings.gradle.kts`의 `include(...)`에 있는 `"architecture-test"`

다른 모듈의 빌드 파일에는 ArchUnit 의존성이 없습니다.

## 2. 패키지 구조

루트 패키지는 `com.ark`입니다.

```
com.ark
├── base                      공통 기능 (다른 기능 패키지에 의존하지 않음)
│   ├── ui                    웹 진입 계층 (api)
│   ├── application           유스케이스 서비스, DTO, 이벤트 핸들러 (api)
│   ├── config                Spring 설정 (api)
│   ├── common                공통 코드 (domain + api에 걸쳐 있음, 3-2 참고)
│   └── user, auth, file, notification   도메인 (domain)
├── blog                      기능 패키지: ui / application / post(도메인)
├── commerce                  기능 패키지: ui / application / config / order, product(도메인)
└── clients                   인프라 어댑터 (clients 모듈)
```

기능 패키지(`blog`, `commerce` 등)는 `base`만 사용할 수 있고, 서로 직접 의존하지 않습니다.

## 3. 레이어와 의존 방향

```mermaid
flowchart LR
    Config[config] --> Ui[ui]
    Config --> App[application]
    Ui --> App
    App --> Domain[domain]
    Ui -. 금지 .-> Domain
    Clients[clients] --> Domain
    Domain -. 금지 .-> Ui
    Domain -. 금지 .-> App
    Domain -. 금지 .-> Clients
```

| 레이어 | 책임 | 접근할 수 있는 곳 |
|--------|------|-------------------|
| `ui` | HTTP 요청/응답, 뷰 모델 구성, 인증 필터, 권한 검사. 비즈니스 로직과 DB 접근은 하지 않음 | config |
| `application` | 유스케이스, 트랜잭션 경계(`@Transactional`), DTO 변환. Repository는 여기서만 사용 | ui, config |
| `domain` | 엔티티, 규칙, Repository 인터페이스, 외부 시스템 포트 | ui(엔티티·enum·포트 타입 사용은 허용), application, clients |
| `clients` | 포트 구현. api 모듈을 알지 못함 | 아무도 직접 참조하지 않음 (DI로만 연결) |
| `config` | Bean 조립 | 아무도 참조하지 않음 |

핵심 규칙: **`ui`는 Repository를 직접 쓰지 않고 `application` 서비스를 거칩니다.**
컨트롤러/필터/권한 핸들러에서 사용자·주문·상품 정보가 필요하면 서비스 메서드를 호출하세요
(예: `UserService.findByEmail`, `UserService.findById`, `OrderService.getSellerId`).

### 3-1. 도메인 독립성

- 도메인은 JPA/Redis(Spring Data)는 쓸 수 있지만 웹, 보안, 메일, MinIO 등 어댑터 기술은 쓰지 않습니다.
- 도메인에 `@Service`, `@Controller`, `@RestController`, `@Configuration`을 두지 않습니다.

### 3-2. 예외: 분리된 `common` 패키지

`com.ark.base.common`은 `domain`(`BaseEntity`, `ErrorCode`, `BaseException` ...)과
`api`(`JwtProvider`, `SecurityUser`, `BcryptPasswordEncoder` ...)에 걸쳐 있는 split package입니다.
그래서 레이어 규칙과 `base` 내부 순환 검사에서 제외되어 있습니다.
(언젠가 한쪽을 다른 패키지로 옮기면 이 예외를 없앨 수 있습니다.)

## 4. 네이밍 / 위치 규칙

| 대상 | 규칙 |
|------|------|
| `@RestController`, `@Controller` | `..ui..` 패키지, 이름은 `*Controller` |
| `@Service` | `..application..` 패키지, 이름은 `*Service` |
| `*Repository` | 도메인 패키지에만 정의 |
| `@Entity`, `@MappedSuperclass` | 도메인 패키지(또는 `base.common`)에만 정의 |
| 컨트롤러 | `ui` 밖에서 참조하지 않음 (`application`이 컨트롤러를 알면 안 됨) |
| 컨트롤러와 JPA 엔티티 | `@Controller`/`@RestController`는 `@Entity`를 반환·파라미터로 쓰지 않음 (`List`/`Page`/`ResponseEntity` 안의 타입 인자 포함). Thymeleaf `Model`에 넣을 때도 엔티티 대신 DTO(`*Response`, `Admin*View`)를 씁니다. |

REST API는 `*Response`/`*Request`를 쓰고, 관리자 Thymeleaf 화면처럼 기존 JSON 형태를 바꾸면 안 되는 경우에는 `Admin*View`를 씁니다. 뷰 DTO의 프로퍼티 이름은 템플릿이 쓰던 엔티티 필드와 같게 둡니다.

컨트롤러 시그니처만 검사하면 관리자 화면처럼 반환 타입이 `String`(뷰 이름)인 경우는 놓칩니다. 그래서 이 규칙은 컨트롤러가 `@Entity` 타입에 의존하는 것도 함께 금지합니다. 로그 목록처럼 서비스가 `Page<*>`로 엔티티를 넘기던 경우도, 시그니처에는 엔티티가 안 보이므로 애플리케이션에서 DTO로 바꿔 넘깁니다.

## 5. 코딩 규칙

- 필드 주입 금지(`@Autowired`, `@Inject`, `@Resource` 필드). 생성자 주입을 씁니다.
- `java.util.logging` 금지 (SLF4J `LoggerFactory` 사용).
- 표준 출력/에러(`System.out`, `System.err`) 사용 금지.
- `RuntimeException`, `Exception` 같은 범용 예외를 직접 던지지 않음 (`BaseException(ErrorCode.…)` 사용).

> 참고: ArchUnit 기본 제공 `NO_CLASSES_SHOULD_USE_FIELD_INJECTION`은 쓰지 않습니다.
> Kotlin 컴파일 옵션 `-Xannotation-default-target=param-property` 때문에 생성자 프로퍼티의 `@Value`가
> 백킹 필드에도 복사되어(예: `JwtProvider`) 오탐이 나기 때문입니다.
> 대신 `@Autowired`/`@Inject`/`@Resource`가 붙은 필드만 금지하는 규칙을 직접 정의했습니다.

## 6. Jackson / Kotlin 기본값

`JsonMapper` 빈을 `JsonMapper.builder().build()`처럼 직접 만들지 마세요.
Spring Boot 자동 설정이 `jackson-module-kotlin`을 등록해야, Kotlin 데이터 클래스의
기본 파라미터(예: `sortOrder: Int = 0`)가 JSON에서 생략되어도 적용됩니다.
직접 만든 빈으로 자동 설정을 가리면 생략된 primitive 필드가 null로 들어가 역직렬화가 실패합니다.

커스터마이징이 필요하면 `JsonMapper.Builder`를 주입받거나 `JacksonJsonMapperBuilderCustomizer`를 쓰세요.

## 7. 규칙 ↔ 테스트 매핑


`ArchitectureRulesTest`

| 테스트(필드명) | 규칙 |
|----------------|------|
| `layerDependencyDirection` | 3장의 레이어 방향 (ui ← config, application ← ui/config, clients/config는 참조 불가) |
| `uiMustNotDependOnRepositories` | `ui`는 도메인 `*Repository`에 의존 금지 |
| `domainMustNotDependOnUpperLayersOrAdapters` | 도메인은 ui/application/config/clients에 의존 금지 |
| `domainMustNotUseWebOrSecurityFrameworks` | 도메인은 web/http/security/boot/mail/servlet/minio 사용 금지 |
| `domainMustNotBeSpringBeansOfWebOrServiceKind` | 도메인에 Service/Controller/Configuration 금지 |
| `clientsMustNotDependOnApiLayers` | clients는 ui/application/api config에 의존 금지 |
| `noCyclesBetweenTopLevelPackages` | base / blog / commerce / clients 사이 순환 금지 |
| `noCyclesBetweenBasePackages` | `com.ark.base.*` 하위 패키지 사이 순환 금지 (`common` 제외) |
| `noCyclesBetweenCommercePackages` | `com.ark.commerce.*` 하위 패키지 사이 순환 금지 |
| `controllersMustNotExposeJpaEntities` | 컨트롤러가 JPA 엔티티를 반환·파라미터·의존(Thymeleaf Model 포함)으로 노출하지 않음 |
| `controllersLiveInUiAndAreNamedController` | 컨트롤러 위치/이름 |
| `servicesLiveInApplicationAndAreNamedService` | 서비스 위치/이름 |
| `repositoriesLiveInDomain` | Repository 위치 |
| `entitiesLiveInDomain` | 엔티티 위치 |
| `controllersMustNotBeAccessedByOtherClasses` | ui 밖에서 컨트롤러 참조 금지 |
| `applicationMustNotDependOnControllers` | application → 컨트롤러 의존 금지 |
| `noFieldInjection` | 필드 주입 금지 |
| `noJavaUtilLogging` | java.util.logging 금지 |
| `noStandardStreams` | System.out/err 금지 |
| `noGenericExceptions` | 범용 예외 throw 금지 |

`PackageDependencyTest`

| 테스트 | 규칙 |
|--------|------|
| `baseMustNotDependOnOtherArkPackages` | `com.ark.base`는 다른 `com.ark.*` 기능 패키지에 의존 금지 |
| `featurePackagesMayOnlyDependOnBaseAmongArkPackages` | 기능 패키지는 `base` 외 다른 기능 패키지에 의존 금지 |

## 8. 새 코드를 추가할 때

- 새 화면/API 추가: `ui`에 컨트롤러 → `application`에 서비스 메서드(`@Transactional` 지정) → 필요하면 `domain`에 Repository.
- 컨트롤러에서 사용자 정보가 필요하면 `UserService`를, 권한 검사는 `AccessGuard`를 씁니다.
- 외부 시스템 연동: `domain`에 포트 인터페이스(`*Client`)를 정의하고 `clients`에 구현을 둡니다.
- 규칙이 어긋나는 게 정말 필요하면 코드를 우회하지 말고 이 문서와 테스트를 함께 고쳐 팀이 합의한 예외로 남깁니다.

## 9. 실행 방법

JDK 21이 필요합니다 (macOS 예시).

```bash
cd backend
export JAVA_HOME=$(/usr/libexec/java_home -v 21)

# 아키텍처 테스트만
./gradlew :architecture-test:test

# 코드 스타일(ktlint) + 컴파일 + 전체 테스트 (`architecture-test` 포함)
./gradlew ktlintCheck build
```

`api`의 통합 테스트(Spring 컨텍스트)는 로컬 MinIO(`localhost:9000`)가 필요합니다.
`cd deployment/docker && docker compose up -d minio`로 띄운 뒤 실행하세요.
