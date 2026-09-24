import { useMemo } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type ScrollViewProps,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ScreenHeader,
  Text,
  useLayoutMetrics,
  useTheme,
} from '@base/mobile-design-system';

import { ScreenInsetsProvider } from '../../layout/ScreenInsetsContext';
import { resolveScreenInsets, type HorizontalInset } from '../../layout/screenInsets';

export type ContentScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
  keyboardAvoiding?: boolean;
  includeTopInset?: boolean;
  horizontalInset?: HorizontalInset;
};

export function ContentScreen({
  title,
  subtitle,
  keyboardAvoiding = false,
  includeTopInset = false,
  horizontalInset = 'x6',
  children,
  contentContainerStyle,
  style,
  ...props
}: ContentScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { contentMaxWidth } = useLayoutMetrics();

  const screenInsets = useMemo(
    () => resolveScreenInsets(theme, horizontalInset),
    [theme, horizontalInset],
  );

  const paddingTop = (includeTopInset ? insets.top : 0) + theme.spacing.x4;

  const headerPad =
    screenInsets.contentHorizontal === 0 ? screenInsets.labelHorizontal : 0;

  const scroll = (
    <ScreenInsetsProvider value={screenInsets}>
      <ScrollView
        style={[{ flex: 1, backgroundColor: theme.colors.background.secondary }, style]}
        contentContainerStyle={[
          {
            paddingTop,
            paddingBottom: insets.bottom + theme.spacing.x8,
            paddingHorizontal: screenInsets.contentHorizontal,
            width: '100%',
            maxWidth: contentMaxWidth,
            alignSelf: contentMaxWidth ? 'center' : undefined,
          },
          contentContainerStyle,
        ]}
        keyboardShouldPersistTaps="handled"
        {...props}>
        {title ? (
          <ScreenHeader
            title={title}
            subtitle={subtitle}
            style={{ paddingHorizontal: headerPad }}
          />
        ) : subtitle ? (
          <Text
            variant="body"
            tone="secondary"
            style={{
              marginBottom: theme.spacing.x6,
              paddingHorizontal: headerPad,
            }}>
            {subtitle}
          </Text>
        ) : null}
        {children}
      </ScrollView>
    </ScreenInsetsProvider>
  );

  if (keyboardAvoiding) {
    return (
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: theme.colors.background.secondary }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll}
      </KeyboardAvoidingView>
    );
  }

  return scroll;
}
