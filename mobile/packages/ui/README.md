# @base/mobile-ui

Expo 앱 여러 개가 공유하는 **React Native UI·훅** 패키지입니다. `@base/mobile-design-system` 위에 올립니다.

## 구조

```
src/
  hooks/       useInfiniteScroll (페이지네이션 상태)
  components/  InfiniteScrollView (FlatList + refresh / footer)
```

앱별 화면·API·mock 데이터는 각 Expo 앱(`mobile/app/` 또는 추후 `mobile/apps/*`)에 둡니다.

## 사용

```tsx
import { InfiniteScrollView, useInfiniteScroll } from '@base/mobile-ui';

const infinite = useInfiniteScroll({
  pageSize: 16,
  fetchPage: (page, size) => myApi.list({ page, size }),
});

<InfiniteScrollView
  infinite={infinite}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Row item={item} />}
/>
```

다른 앱에서 쓰려면 workspace에 `"@base/mobile-ui": "*"`를 추가하고 Metro `watchFolders`에 `packages/`가 포함되면 됩니다.
