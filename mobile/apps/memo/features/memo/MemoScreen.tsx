import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@base/design-system';
import { ContentScreen } from '@base/ui';
import { createLogger } from '@base/utils';

import { readMemoBody, writeMemoBody } from './memoStorage';

const log = createLogger('Memo');
const SAVE_DEBOUNCE_MS = 400;

type MemoScreenProps = {
  title?: string;
  idleSubtitle?: string;
  includeTopInset?: boolean;
};

export function MemoScreen({
  title,
  idleSubtitle = 'DEV · AsyncStorage 자동 저장',
  includeTopInset = true,
}: MemoScreenProps) {
  const theme = useTheme();
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestBody = useRef('');

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const text = await readMemoBody();
        if (!cancelled) {
          setBody(text);
          latestBody.current = text;
        }
      } catch (e) {
        log.error('load failed', e);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const flushSave = useCallback(async (text: string) => {
    setSaving(true);
    try {
      await writeMemoBody(text);
    } catch (e) {
      log.error('save failed', e);
    } finally {
      setSaving(false);
    }
  }, []);

  const scheduleSave = useCallback(
    (text: string) => {
      latestBody.current = text;
      if (saveTimer.current) {
        clearTimeout(saveTimer.current);
      }
      saveTimer.current = setTimeout(() => {
        void flushSave(text);
      }, SAVE_DEBOUNCE_MS);
    },
    [flushSave],
  );

  useEffect(
    () => () => {
      if (saveTimer.current) {
        clearTimeout(saveTimer.current);
      }
      void flushSave(latestBody.current);
    },
    [flushSave],
  );

  return (
    <ContentScreen
      title={title}
      subtitle={saving ? '저장 중…' : idleSubtitle}
      keyboardAvoiding
      includeTopInset={includeTopInset}>
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator color={theme.colors.interactive.primary} />
        </View>
      ) : (
        <TextInput
          value={body}
          onChangeText={(text) => {
            setBody(text);
            scheduleSave(text);
          }}
          placeholder="메모를 입력하세요…"
          placeholderTextColor={theme.colors.text.muted}
          multiline
          textAlignVertical="top"
          style={[
            theme.typography.variants.body,
            styles.input,
            {
              color: theme.colors.text.primary,
              backgroundColor: theme.colors.background.secondary,
              borderColor: theme.colors.border.muted,
              borderRadius: theme.radius.md,
            },
          ]}
        />
      )}
    </ContentScreen>
  );
}

const styles = StyleSheet.create({
  loader: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  input: {
    minHeight: 280,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    lineHeight: 22,
  },
});
