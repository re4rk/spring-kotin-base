# 백엔드 아키텍처 컨벤션

이 문서는 `backend/`의 구조 규칙을 설명하고, 각 규칙을 어떤 ArchUnit 테스트가 지켜 주는지 연결해 둡니다.
규칙을 어기면 `./gradlew :architecture-test:test`에서 테스트가 실패합니다. 새 규칙은 아래 두 파일에 추가하세요.

- `architecture-test/src/test/kotlin/com/ark/architecture/ArchitectureRulesTest.kt` — 레이어, 도메인 독립성, 순환, 네이밍, 코딩 규칙
- `architecture-test/src/test/kotlin/com/ark/architecture/PackageDependencyTest.kt` — 기능(feature) 패키지 간 의존 방향
- `architecture-test/src/test/kotlin/com/ark/architecture/SpringConventionsTest.kt` — Spring 애너테이션 위치, 예외, 생성자 주입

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

기능 패키지(`blog`, `commerce` 등)는 `base`만 사용할 수 있고, 서로 직접 의존하지 않습니다. `base`도 공개 표면만 사용할 수 있습니다 (3-8).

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
| `ui` | HTTP 요청/응답, 뷰 모델 구성, 인증 필터, `@Authorize` AOP. 비즈니스 로직, DB 접근, 예외 생성은 하지 않음 | config |
| `application` | 유스케이스, 트랜잭션 경계(`@Transactional`), DTO 변환, 권한 가드(`application.auth`). Repository는 여기서만 사용 | ui, config |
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

### 3-3. 외부 클라이언트 격리

외부 연동 라이브러리(SDK, 아웃바운드 HTTP 클라이언트)는 `com.ark.clients..`에서만 사용합니다.
`ui`, `application`, `config`, `domain`은 도메인이 정의한 포트 인터페이스로만 접근합니다.

| 포트(domain) | 어댑터(clients) | 사용하는 외부 라이브러리 |
|--------------|-----------------|--------------------------|
| `FileClient` | `MinioFileClient` | `io.minio` |
| `EmailClient` | `SmtpEmailClient` | `org.springframework.mail` (`jakarta.mail`) |
| `SlackClient` | `SlackMessageClient` | `org.springframework.web.client.RestClient` |
| `KakaoClient`, `SmsClient`, `PushClient`, `SseClient` | `KakaoMessageClient`, `SmsMessageClient`, `FcmPushClient`, `SseEventClient` | 현재 외부 SDK 없음(향후 연동도 clients 안에서만) |
| `OAuthHttpClient` | `KakaoOAuthHttpClient`, `GoogleOAuthHttpClient`, `NaverOAuthHttpClient` | `org.springframework.web.client.RestClient` |

금지 패키지: `io.minio`, `jakarta.mail`/`javax.mail`/`org.eclipse.angus`, `org.springframework.mail`,
`org.springframework.web.client`(RestClient/RestTemplate), `org.springframework.web.reactive`(WebClient),
`org.springframework.http.client`, `org.springframework.cloud.openfeign`/`feign`,
`org.springframework.security.oauth2.client`, `java.net.http`, `okhttp3`, `org.apache.hc`, Firebase, Slack SDK.

허용되는 예외는 없습니다. 외부 클라이언트 설정(Bean 조립)도 `com.ark.clients.config`에 있습니다.
의도적으로 대상에서 뺀 것: JJWT(로컬 토큰 서명, 아웃바운드 호출 아님), Spring Data JPA/Redis(도메인이 소유한 저장소), Spring Security core.

새 외부 연동을 붙일 때는 `domain`에 포트를 정의하고 `clients`에 구현을 두세요. 새 라이브러리 패키지는 `externalIntegrationLibrariesAreOnlyUsedInClients`의 목록에 추가합니다.

### 3-4. Spring 애너테이션 위치

| 애너테이션 | 위치 |
|-----------|------|
| `@Configuration` 클래스 | `..config..` 패키지 (`com.ark.<feature>.config`, `com.ark.clients.config`) |
| `@Bean` 메서드 | `..config..` 패키지 |
| `@ControllerAdvice`, `@RestControllerAdvice` | `..ui..` 패키지 |

- `@SpringBootApplication`(`ArkApplication`)은 메타 애너테이션으로 `@Configuration`을 포함하지만, ArchUnit의 `areAnnotatedWith`는 직접 붙은 애너테이션만 보므로
  규칙에 걸리지 않습니다. 코드로 예외를 만든 것이 아니라 "실행 진입점은 설정 클래스가 아니다"라는 의미의 자연스러운 제외입니다.
- 과거에 `ui.auth`에 있던 `WebMvcAuthConfig`는 `com.ark.base.config`로 옮겼습니다 (config → ui 접근은 허용).

### 3-5. 예외 규칙

- 유일한 공통 예외는 `BaseException(ErrorCode)`입니다. 새 예외 타입이 필요하면 `ErrorCode`를 추가하거나 `BaseException`을 상속하세요
  (`com.ark..` 안의 `Throwable` 하위 클래스는 모두 `BaseException`의 하위 타입이어야 함).
- `domain`/`application` 코드는 예외 **생성자 호출**로 검사합니다(`throw X(...)`, `orElseThrow { X() }`, Kotlin `error()`/`check()`/`require()`).
  허용: `BaseException`(업무 오류), `IllegalStateException`/`IllegalArgumentException`(깨진 불변식 같은 프로그래머 오류. 처리되지 않으면 `GlobalExceptionHandler`가 500으로 변환).
  Kotlin 컴파일러가 만드는 `NoWhenBranchMatchedException`, `$default` 브리지 메서드의 `UnsupportedOperationException`은 제외합니다.
- 명시적 예외: `UserDetailsService`는 Spring Security 규약상 `UsernameNotFoundException`을 던져야 합니다.
- `ui`는 예외를 만들지 않습니다(어떤 `Throwable`도 생성자 호출 금지). 오류는 application/가드가 `BaseException`으로 던지고 `GlobalExceptionHandler`가 응답으로 바꿉니다.
  `GlobalExceptionHandler`는 예외를 만들지 않고 `catch`/변환만 하므로 별도 예외가 필요 없습니다.
- 명시적 예외: `AuthorizationAspect`는 `@Authorize`의 `param` 이름이 틀렸거나 값이 null일 때(개발자 설정 오류) 즉시 실패합니다. 요청 오류가 아니므로 500으로 남깁니다.
- 검사하지 않는 것: 잡은 예외를 그대로 다시 던지는 `throw e`(clients의 어댑터 등), 인자 없는 `Optional.orElseThrow()`.
- 권한 가드는 `application`에 둡니다: `AccessGuard`, `AccessType`, `AccessTypeHandler`는 `com.ark.base.application.auth`,
  커머스 핸들러(`CommerceAccessHandlers`)는 `com.ark.commerce.application.auth`. `@Authorize`/`AuthorizationAspect`/`InjectCurrentUser`는 `ui.auth`에 남아 가드를 호출만 합니다.
  컨트롤러에서 `?: throw BaseException(USER_NOT_FOUND)`가 필요하면 서비스의 `get…`(예: `UserService.getAdminUserByEmail`)를 쓰세요.

### 3-6. 의존성 주입: 생성자 주입만

대상 Spring 빈: `@Component`, `@Service`, `@Controller`, `@RestController`, `@Repository`, `@Configuration`, `@ControllerAdvice`, `@RestControllerAdvice`.

- `lateinit var` 금지. ArchUnit은 `lateinit`을 직접 볼 수 없어서, 모든 `lateinit` 접근에 컴파일러가 넣는
  `Intrinsics.throwUninitializedPropertyAccessException` 호출을 표식으로 검사합니다(가시성 무관).
- 필드/세터 주입 애너테이션 금지: `@Autowired`, `@Inject`, `@Resource`는 필드(`noFieldInjection`)와 메서드, `@Value`는 필드·메서드에서 금지.
- `@Value`는 **생성자 파라미터에서는 허용**합니다. Kotlin의 `-Xannotation-default-target=param-property` 때문에 생성자 프로퍼티의 `@Value`가 필드에도 복사되므로
  (예: `JwtProvider`), 빈의 `@Value` 필드 수가 `@Value` 생성자 파라미터 수 이하이면 복사본으로 보고 통과시킵니다. 바이트코드에는 이름이 없어 개수로 비교하는 휴리스틱입니다.
- JPA 엔티티는 Spring 빈이 아니므로 대상이 아닙니다 (예: `ProductSku.product`, `ProductOptionGroup.product`의 `lateinit var`).

### 3-7. 트랜잭션 위치

- `@Transactional`(`org.springframework.transaction.annotation`과 `jakarta.transaction` 둘 다)은 클래스든 메서드든 `..application..` 패키지에서만 씁니다.
  트랜잭션 경계는 유스케이스 경계이기 때문입니다.
- 예외는 없습니다. 도메인 Repository는 Spring Data 인터페이스(트랜잭션은 `SimpleJpaRepository`가 제공)이고 `RedisRefreshTokenRepository`는 트랜잭션을 쓰지 않으며,
  `clients` 어댑터·`ui`·`config`도 트랜잭션을 열지 않습니다.
- 과거에 `commerce.config.LocalCommerceDataInitializer`(local 프로필 시드 러너)가 직접 `@Transactional`을 달고 있었습니다.
  시드 로직을 `commerce.application.LocalProductSeedService`로 옮기고, 러너는 이를 호출만 합니다 (실행 순서 `@Order(2)`, `local` 프로필, 동작 동일).
- 클래스 단위 `@Transactional`은 현재 없어서 클래스 규칙은 `allowEmptyShould`입니다(없어도 통과하되, 생기면 검사).

### 3-8. 기능 패키지(blog, commerce)와 `base`의 경계

- `com.ark.blog`와 `com.ark.commerce`는 서로 어떤 클래스도 참조하지 않습니다.
- 기능 패키지가 `base`에서 쓸 수 있는 것(공개 표면):

| 허용 패키지 | 예 |
|-------------|----|
| `com.ark.base.common..` | `BaseException`, `ErrorCode`, `CurrentUser`, `BaseEntity`, `BaseAggregateEntity` 같은 공유 타입 |
| `com.ark.base.application..` | `UserService` 같은 서비스, DTO, 가드(`application.auth`: `AccessGuard`, `AccessType`, `AccessTypeHandler`) |
| `com.ark.base.ui.auth..` | `@Authorize`, `@InjectCurrentUser` |
| `com.ark.base.notification..` | `EmailClient`, `KakaoClient` 같은 도메인 포트 (이벤트 핸들러가 사용) |

- 위 목록 밖(`base.user`, `base.auth`, `base.file`, `base.config`, 그 밖의 `base.ui`)은 내부 구현이므로 쓰지 않습니다.
- 허용 패키지 안에서도 base의 `*Repository`와 `@Entity`는 쓰지 않습니다(예: `EmailLogRepository`, `User`, `UserRepository`).
  공유 `@MappedSuperclass`(`BaseEntity`, `BaseAggregateEntity`)는 일부러 허용합니다.
- 현재 사용자 참조 방식: 기능 패키지는 User 엔티티 연관을 두지 않고 **ID로만** 참조합니다 (`Post.authorId: Long`, `Order.userId: Long`, 상품 소유자는 서비스 메서드 `ProductService.getOwnerId`).
  이미 규칙을 지키고 있어서 코드 수정은 없었습니다. 사용자 정보가 필요하면 `UserService`가 돌려주는 DTO를 씁니다 (예: `UserService.findAdminUserByEmail` → `AdminUserView`).
- 앞으로 User 엔티티와의 `@ManyToOne` 연관이 필요해지면 이 규칙과 충돌합니다. 그때는 ID + 서비스 조회를 유지하거나, 규칙에 명시적 예외를 합의해 문서에 남기세요.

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

- 필드 주입 금지(`@Autowired`, `@Inject`, `@Resource` 필드). 생성자 주입을 씁니다. (Spring 빈의 `lateinit`/세터 주입 금지는 3-6)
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
| `externalIntegrationLibrariesAreOnlyUsedInClients` | 외부 SDK/아웃바운드 HTTP 클라이언트는 `com.ark.clients..`에서만 사용 (3-3 참고) |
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
| `blogMustNotDependOnCommerce`, `commerceMustNotDependOnBlog` | blog ↔ commerce 상호 의존 금지 (위 규칙의 명시적 버전, 실패 시 어느 쪽인지 바로 보임) |
| `featuresMayOnlyUseBasePublicSurface` | blog/commerce는 `base`의 common / application / ui.auth / notification 포트만 사용 (3-8) |
| `featuresMustNotUseBaseRepositories` | blog/commerce의 `base` `*Repository` 사용 금지 |
| `featuresMustNotUseBaseEntities` | blog/commerce의 `base` `@Entity` 사용 금지 (공유 `@MappedSuperclass` 제외) |

`SpringConventionsTest`

| 테스트 | 규칙 |
|--------|------|
| `configurationClassesLiveInConfigPackages` | `@Configuration`은 `..config..`에만 (3-4) |
| `beanMethodsLiveInConfigPackages` | `@Bean` 메서드는 `..config..`에만 |
| `controllerAdviceLivesInUi` | `@ControllerAdvice`/`@RestControllerAdvice`는 `..ui..`에만 |
| `exceptionTypesMustExtendBaseException` | `com.ark..`의 예외 타입은 `BaseException` 하위 (3-5) |
| `domainAndApplicationMustThrowOnlyErrorCodeExceptions` | domain/application은 `BaseException`(+IllegalState/IllegalArgument) 외 예외 생성 금지. `UserDetailsService`만 `UsernameNotFoundException` 허용 |
| `uiMustNotCreateExceptions` | `ui`는 예외 생성 금지 (`AuthorizationAspect`만 예외) |
| `springBeansMustNotUseLateinit` | Spring 빈에서 `lateinit var` 금지 (3-6) |
| `springBeansMustNotUseValueFieldInjection` | `@Value` 필드 주입 금지 (생성자 파라미터 `@Value`의 필드 복사본은 허용) |
| `springBeansMustNotUseSetterInjection` | Spring 빈 메서드에 `@Autowired`/`@Value`/`@Inject`/`@Resource` 금지 |
| `transactionalClassesLiveInApplication` | `@Transactional`(Spring/jakarta) 클래스는 `..application..`에만 (3-7) |
| `transactionalMethodsLiveInApplication` | `@Transactional` 메서드는 `..application..` 클래스에만 |

## 8. 새 코드를 추가할 때

- 새 화면/API 추가: `ui`에 컨트롤러 → `application`에 서비스 메서드(`@Transactional` 지정) → 필요하면 `domain`에 Repository.
- 컨트롤러에서 사용자 정보가 필요하면 `UserService`를, 권한 검사는 `@Authorize`(ui) → `AccessGuard`/`AccessTypeHandler`(application)를 씁니다.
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
