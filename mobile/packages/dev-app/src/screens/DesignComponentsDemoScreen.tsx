import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Button,
  Stack,
  Surface,
  Text,
  textVariants,
  useTheme,
  type TextVariant,
} from '@base/mobile-design-system';
import { GlassSurface, useGlassTone } from '@base/mobile-ui';

const typographyVariants = Object.keys(textVariants) as TextVariant[];

export function DesignComponentsDemoScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { primary: glassTone, muted: glassMuted } = useGlassTone();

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
      <Stack gap="x2">
        <Text variant="display" tone="primary">
          Design Components
        </Text>
        <Text variant="body" tone="secondary">
          @base/mobile-design-system · @base/mobile-ui
        </Text>
      </Stack>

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
          <Surface variant="glassFallback" radius="lg" padding="x4">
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
