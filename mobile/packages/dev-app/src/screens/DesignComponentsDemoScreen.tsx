import type { ReactNode } from 'react';
import { useCallback } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Badge,
  Button,
  Divider,
  EmptyState,
  HStack,
  IconButton,
  ScreenHeader,
  Stack,
  Surface,
  Text,
  textVariants,
  useTheme,
  VStack,
  type TextVariant,
} from '@base/mobile-design-system';
import {
  GlassSurface,
  ListRow,
  NativeHeaderTextButton,
  useGlassTone,
  useNativeHeaderScreen,
} from '@base/mobile-ui';

const typographyVariants = Object.keys(textVariants) as TextVariant[];

export function DesignComponentsDemoScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { primary: glassTone, muted: glassMuted } = useGlassTone();

  const headerRight = useCallback(
    () => (
      <NativeHeaderTextButton
        label="안내"
        onPress={() => Alert.alert('Native header', 'headerRight · UINavigationBar / Material toolbar')}
      />
    ),
    [],
  );

  useNativeHeaderScreen({
    title: '디자인',
    headerRight,
  });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background.secondary }}
      contentContainerStyle={{
        paddingTop: theme.spacing.x4,
        paddingBottom: insets.bottom + theme.spacing.x8,
        paddingHorizontal: theme.spacing.x6,
        gap: theme.spacing.x6,
      }}
      keyboardShouldPersistTaps="handled">
      <ScreenHeader
        title="Design Components"
        subtitle="상단 바 = Expo Router 네이티브 헤더 (useNativeHeaderScreen)"
        style={{ marginBottom: theme.spacing.x2 }}
      />

      <Section title="Native header · headerRight">
        <Surface variant="default" radius="xl" padding="x5">
          <Text variant="body" tone="secondary">
            우측 상단 「안내」는 NativeHeaderTextButton입니다. iOS/Android 시스템 navigation bar에
            그려집니다.
          </Text>
        </Surface>
      </Section>

      <Section title="Typography">
        <Surface variant="elevated" radius="xl" padding="x5">
          <Stack gap="x3">
            {typographyVariants.map((variant) => (
              <Text key={variant} variant={variant} tone="primary">
                {variant} — 가나다 ABC 123
              </Text>
            ))}
          </Stack>
        </Surface>
      </Section>

      <Section title="Layout · HStack / Divider">
        <Surface variant="elevated" radius="xl" padding="x5">
          <VStack gap="x3">
            <HStack gap="x2" align="center">
              <Badge label="NEW" variant="primary" />
              <Badge label="Beta" variant="neutral" />
              <Badge label="OK" variant="success" />
            </HStack>
            <Divider />
            <HStack gap="x3" align="center" justify="space-between">
              <Text variant="body" tone="primary">
                ListRow 패턴
              </Text>
              <IconButton accessibilityLabel="더 보기" onPress={() => {}}>
                <Text variant="title" tone="muted">
                  ⋯
                </Text>
              </IconButton>
            </HStack>
          </VStack>
        </Surface>
      </Section>

      <Section title="EmptyState">
        <Surface variant="default" radius="xl" padding="none">
          <EmptyState
            title="항목 없음"
            message="새로 만들거나 필터를 바꿔 보세요."
            actionLabel="새로 만들기"
            onAction={() => {}}
          />
        </Surface>
      </Section>

      <Section title="ListRow (@base/mobile-ui)">
        <Surface variant="elevated" radius="xl" padding="none">
          <ListRow title="일반 행" subtitle="subtitle" onPress={() => {}} />
          <ListRow title="값 표시" value="v1.0" showChevron={false} showSeparator={false} />
        </Surface>
      </Section>

      <Section title="Button">
        <Stack gap="x3">
          <Button label="Primary" variant="primary" onPress={() => {}} />
          <Button label="Secondary" variant="secondary" onPress={() => {}} />
          <Button label="Ghost" variant="ghost" onPress={() => {}} />
        </Stack>
      </Section>

      <Section title="Surface">
        <Stack gap="x3">
          <Surface variant="default" radius="lg" padding="x4">
            <Text variant="body" tone="primary">
              default
            </Text>
          </Surface>
          <Surface variant="elevated" radius="lg" padding="x4">
            <Text variant="body" tone="primary">
              elevated
            </Text>
          </Surface>
          <Surface variant="glassFallback" radius="lg" padding="x4" bordered={false}>
            <Text variant="body" tone="onSurface">
              glassFallback
            </Text>
          </Surface>
        </Stack>
      </Section>

      <Section title="GlassSurface">
        <GlassSurface radius="xl" padding="x5" isInteractive>
          <Text variant="title" tone={glassTone}>
            GlassSurface
          </Text>
          <Text variant="body" tone={glassMuted}>
            iOS 26+ Liquid Glass · fallback은 DS glassFallback
          </Text>
        </GlassSurface>
      </Section>

      <Section title="Semantic colors">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.x2 }}>
          <Swatch label="primary" color={theme.colors.interactive.primary} />
          <Swatch label="error" color={theme.colors.status.error} />
          <Swatch label="success" color={theme.colors.status.success} />
          <Swatch label="border" color={theme.colors.border.default} />
        </View>
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const theme = useTheme();

  return (
    <Stack gap="x3">
      <Text variant="label" tone="secondary">
        {title}
      </Text>
      {children}
    </Stack>
  );
}

function Swatch({ label, color }: { label: string; color: string }) {
  const theme = useTheme();

  return (
    <View style={{ alignItems: 'center', gap: theme.spacing.x1 }}>
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: theme.radius.md,
          backgroundColor: color,
          borderWidth: 1,
          borderColor: theme.colors.border.muted,
        }}
      />
      <Text variant="caption" tone="muted">
        {label}
      </Text>
    </View>
  );
}
