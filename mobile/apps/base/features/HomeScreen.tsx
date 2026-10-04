import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, Text, useTheme } from '@base/design-system';

export function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: theme.colors.background.primary }]}
      contentContainerStyle={{
        paddingTop: insets.top + theme.spacing.x8,
        paddingBottom: insets.bottom + theme.spacing.x8,
        paddingHorizontal: theme.spacing.x6,
      }}>
      <Stack gap="x4">
        <Stack gap="x2">
          <Text variant="display" tone="primary">
            base
          </Text>
          <Text variant="body" tone="secondary">
            이 화면은 사용법입니다. 앱은 목록 탭에서 엽니다.
          </Text>
        </Stack>

        <Stack gap="x3">
          <Text variant="label" tone="secondary">
            탭
          </Text>
          <Text variant="body" tone="primary">
            Home — 사용법
          </Text>
          <Text variant="body" tone="primary">
            목록 — Auth, Memo, Chat, Photos, Dev
          </Text>
          <Text variant="body" tone="primary">
            Settings — 앱 설정
          </Text>
        </Stack>

        <Stack gap="x2">
          <Text variant="label" tone="secondary">
            목록에서 열기
          </Text>
          <Text variant="body" tone="secondary">
            목록의 앱은 base 화면 스택 위에 올라갑니다. 각 앱은 자기 화면만 바꾸고, 뒤로 가면
            목록으로 돌아옵니다.
          </Text>
          <Text variant="body" tone="secondary">
            Auth는 로그인 · 회원가입, Chat은 Gemini 채팅, Photos는 촬영 · 앨범입니다. 카메라
            같은 기기 기능은 base 앱에 포함되어 있습니다.
          </Text>
          <Text variant="body" tone="secondary">
            Memo는 Archive · Add · Search · Close 탭입니다. Close를 누르면 목록으로 돌아옵니다.
            Dev는 디자인 시스템 예시 앱(`base-dev://`)으로 이동합니다.
          </Text>
        </Stack>
      </Stack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
