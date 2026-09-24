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

export type ContentScreenVariant = 'form' | 'settings' | 'scroll';

export type ContentScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
  /** form: 키보드 회피 · settings: safe top · scroll: 기본 패딩 */
  variant?: ContentScreenVariant;
  /** settings 기본값 true — large title safe area */
  includeTopInset?: boolean;
};

export function ContentScreen({
  title,
  subtitle,
  variant = 'scroll',
  includeTopInset = variant === 'settings',
  children,
  contentContainerStyle,
  style,
  ...props
}: ContentScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { contentMaxWidth } = useLayoutMetrics();

  const paddingTop =
    (includeTopInset ? insets.top : 0) + (variant === 'settings' ? theme.spacing.x4 : theme.spacing.x4);

  const scroll = (
    <ScrollView
      style={[{ flex: 1, backgroundColor: theme.colors.background.secondary }, style]}
      contentContainerStyle={[
        {
          paddingTop,
          paddingBottom: insets.bottom + theme.spacing.x8,
          paddingHorizontal: theme.spacing.x6,
          width: '100%',
          maxWidth: contentMaxWidth,
          alignSelf: contentMaxWidth ? 'center' : undefined,
        },
        contentContainerStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      {...props}>
      {title ? (
        <ScreenHeader title={title} subtitle={subtitle} />
      ) : subtitle ? (
        <Text variant="body" tone="secondary" style={{ marginBottom: theme.spacing.x6 }}>
          {subtitle}
        </Text>
      ) : null}
      {children}
    </ScrollView>
  );

  if (variant === 'form') {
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
