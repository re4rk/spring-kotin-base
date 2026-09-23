import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, Surface, Text, useTheme } from '@base/mobile-design-system';

import { InfiniteScrollView, useInfiniteScroll } from '@base/mobile-ui';
import { fetchFeedPage, type FeedItem } from '@/lib/mockFeed';

const BACKGROUND_URI =
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=1800&fit=crop';

const PAGE_SIZE = 16;

export default function FeedScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const infinite = useInfiniteScroll<FeedItem>({
    pageSize: PAGE_SIZE,
    fetchPage: fetchFeedPage,
  });

  return (
    <View style={styles.root}>
      <Image source={{ uri: BACKGROUND_URI }} style={styles.background} accessibilityIgnoresInvertColors />
      <View style={[styles.scrim, { backgroundColor: theme.colors.background.scrim }]} />

      <InfiniteScrollView
        infinite={infinite}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: insets.top + theme.spacing.x4,
          paddingHorizontal: theme.spacing.x6,
          paddingBottom: insets.bottom + theme.spacing.x6,
        }}
        ListHeaderComponent={
          <Stack gap="x1" style={{ marginBottom: theme.spacing.x4 }}>
            <Text variant="display" tone="onGlass">
              Feed
            </Text>
            <Text variant="body" tone="onGlassMuted">
              아래로 스크롤하면 더 불러옵니다. 당겨서 새로고침할 수 있습니다.
            </Text>
          </Stack>
        }
        renderItem={({ item }) => (
          <Surface variant="glassFallback" radius="xl" padding="x4" style={{ marginBottom: theme.spacing.x3 }}>
            <Stack gap="x2">
              <Text variant="label" tone="onSurfaceMuted">
                #{item.index}
              </Text>
              <Text variant="title" tone="onSurface">
                {item.title}
              </Text>
              <Text variant="body" tone="onSurfaceMuted">
                {item.excerpt}
              </Text>
            </Stack>
          </Surface>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFill,
  },
  scrim: {
    ...StyleSheet.absoluteFill,
  },
});
