import { View, type ViewProps } from 'react-native';
import { Button, useTheme } from '@base/mobile-design-system';

export type FormActionsProps = ViewProps & {
  primaryLabel?: string;
  onPrimaryPress?: () => void;
  primaryLoading?: boolean;
  primaryDisabled?: boolean;
  secondaryLabel?: string;
  onSecondaryPress?: () => void;
};

export function FormActions({
  primaryLabel,
  onPrimaryPress,
  primaryLoading,
  primaryDisabled,
  secondaryLabel,
  onSecondaryPress,
  style,
  ...props
}: FormActionsProps) {
  const theme = useTheme();

  return (
    <View style={[{ gap: theme.spacing.x3, marginTop: theme.spacing.x2 }, style]} {...props}>
      {primaryLabel && onPrimaryPress ? (
        <Button
          label={primaryLabel}
          variant="primary"
          onPress={onPrimaryPress}
          loading={primaryLoading}
          disabled={primaryDisabled}
        />
      ) : null}
      {secondaryLabel && onSecondaryPress ? (
        <Button label={secondaryLabel} variant="secondary" onPress={onSecondaryPress} />
      ) : null}
    </View>
  );
}
