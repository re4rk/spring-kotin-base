import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AvatarPlaceholder, Badge, HStack, useTheme } from '@base/mobile-design-system';
import {
  FormActions,
  FormField,
  FormScreen,
  FormSection,
  NativeDateTimePicker,
  NativeField,
  NativeHeaderTextButton,
  NativePicker,
  useNativeHeaderScreen,
} from '@base/mobile-ui';

const ROLES = [
  { label: '독자', value: 'reader' },
  { label: '에디터', value: 'editor' },
  { label: '관리자', value: 'admin' },
] as const;

export function ProfileExampleScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [name, setName] = useState('김민수');
  const [handle, setHandle] = useState('minsu.k');
  const [bio, setBio] = useState('모바일 UI 실험 중');
  const [role, setRole] = useState<(typeof ROLES)[number]['value']>('reader');
  const [birthday, setBirthday] = useState(() => new Date(1995, 2, 15));

  const save = useCallback(
    () => Alert.alert('저장됨', `${name} · @${handle} · ${role}`),
    [name, handle, role],
  );

  const headerRight = useCallback(() => <NativeHeaderTextButton label="저장" onPress={save} />, [save]);

  useNativeHeaderScreen({
    title: '프로필',
    headerRight,
  });

  return (
    <FormScreen>
      <View style={{ alignItems: 'center', marginBottom: theme.spacing.x6 }}>
        <AvatarPlaceholder size={88} initials="KM" />
        <HStack gap="x2" style={{ marginTop: theme.spacing.x3 }}>
          <Badge label="Pro" variant="primary" />
          <Badge label="검증됨" variant="success" />
        </HStack>
      </View>

      <FormSection title="공개 정보">
        <FormField label="이름" required value={name} onChangeText={setName} />
        <FormField
          label="사용자명"
          hint="@handle"
          value={handle}
          onChangeText={setHandle}
          autoCapitalize="none"
          style={{ marginBottom: 0 }}
        />
      </FormSection>

      <FormSection title="역할 · 생일">
        <NativeField label="역할">
          <NativePicker
            selectedValue={role}
            onValueChange={(v) => typeof v === 'string' && setRole(v as typeof role)}
            items={[...ROLES]}
          />
        </NativeField>
        <NativeField label="생일" hint="NativeDateTimePicker · inline">
          <NativeDateTimePicker
            value={birthday}
            mode="date"
            presentation="inline"
            onValueChange={(_e, date) => setBirthday(date)}
          />
        </NativeField>
      </FormSection>

      <FormSection title="소개">
        <FormField
          label="한 줄 소개"
          value={bio}
          onChangeText={setBio}
          multiline
          style={{ marginBottom: 0 }}
        />
      </FormSection>

      <FormActions secondaryLabel="취소" onSecondaryPress={() => router.back()} />
    </FormScreen>
  );
}
