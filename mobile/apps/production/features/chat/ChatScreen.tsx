import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isApiError } from '@base/api-core';
import { Button, Text, useTheme } from '@base/design-system';
import { haptics } from '@base/native';
import { createLogger } from '@base/utils';

import { chatApi } from './chatClient';

const log = createLogger('Chat');

const MAX_CONTEXT_TURNS = 24;

type UiMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

function createId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function toTurns(messages: UiMessage[]) {
  return messages.map((m) => ({ role: m.role, text: m.text }));
}

function ChatBubble({ message }: { message: UiMessage }) {
  const theme = useTheme();
  const isUser = message.role === 'user';

  return (
    <View
      style={[
        styles.bubbleRow,
        { justifyContent: isUser ? 'flex-end' : 'flex-start' },
      ]}>
      <View
        style={{
          maxWidth: '85%',
          backgroundColor: isUser
            ? theme.colors.interactive.primary
            : theme.colors.background.primary,
          borderRadius: theme.radius.lg,
          paddingHorizontal: theme.spacing.x4,
          paddingVertical: theme.spacing.x3,
          borderWidth: isUser ? 0 : 1,
          borderColor: theme.colors.border.muted,
        }}>
        <Text
          variant="body"
          tone={isUser ? 'inverse' : 'primary'}
          style={{ lineHeight: 22 }}>
          {message.text}
        </Text>
      </View>
    </View>
  );
}

export function ChatScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<UiMessage>>(null);

  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text:
        chatApi.provider === 'gemini'
          ? '안녕하세요! Gemini 무료 티어로 대화할 수 있어요. 무엇이든 물어보세요.'
          : '안녕하세요! 지금은 mock 모드입니다. "API 키"라고 보내면 Gemini 무료 연동 방법을 알려드릴게요.',
    },
  ]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const scrollToEnd = useCallback(() => {
    requestAnimationFrame(() => {
      listRef.current?.scrollToEnd({ animated: true });
    });
  }, []);

  const onSend = async () => {
    const text = draft.trim();
    if (!text || sending) {
      return;
    }

    const userMsg: UiMessage = { id: createId(), role: 'user', text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setDraft('');
    setSending(true);
    scrollToEnd();

    try {
      const context = nextMessages.slice(-MAX_CONTEXT_TURNS);
      const replyText = await chatApi.sendMessage({ messages: toTurns(context) });
      setMessages((prev) => [
        ...prev,
        { id: createId(), role: 'assistant', text: replyText },
      ]);
      await haptics.success();
    } catch (e) {
      log.error('send failed', e);
      await haptics.error();
      const message = isApiError(e) ? e.message : '메시지를 보내지 못했습니다.';
      setMessages((prev) => [
        ...prev,
        { id: createId(), role: 'assistant', text: `오류: ${message}` },
      ]);
    } finally {
      setSending(false);
      scrollToEnd();
    }
  };

  const providerLabel =
    chatApi.provider === 'gemini' ? 'Gemini · 무료 API' : 'Mock (키 없음)';

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: theme.colors.background.secondary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}>
      <View
        style={{
          paddingTop: insets.top + theme.spacing.x3,
          paddingHorizontal: theme.spacing.x6,
          paddingBottom: theme.spacing.x2,
        }}>
        <Text variant="title" tone="primary">
          AI 채팅
        </Text>
        <Text variant="caption" tone="muted">
          {providerLabel}
        </Text>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatBubble message={item} />}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.x6,
          paddingVertical: theme.spacing.x3,
          flexGrow: 1,
        }}
        onContentSizeChange={scrollToEnd}
        keyboardShouldPersistTaps="handled"
      />

      <View
        style={{
          paddingHorizontal: theme.spacing.x4,
          paddingBottom: insets.bottom + theme.spacing.x3,
          paddingTop: theme.spacing.x2,
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: theme.colors.border.muted,
          backgroundColor: theme.colors.background.secondary,
        }}>
        <View style={styles.composerRow}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="메시지 입력…"
            placeholderTextColor={theme.colors.text.muted}
            multiline
            editable={!sending}
            style={[
              theme.typography.variants.body,
              styles.input,
              {
                color: theme.colors.text.primary,
                backgroundColor: theme.colors.background.primary,
                borderColor: theme.colors.border.muted,
                borderRadius: theme.radius.md,
              },
            ]}
            onSubmitEditing={() => void onSend()}
            blurOnSubmit={false}
          />
          {sending ? (
            <ActivityIndicator color={theme.colors.interactive.primary} />
          ) : (
            <Button
              label="전송"
              variant="primary"
              onPress={() => void onSend()}
              disabled={!draft.trim()}
            />
          )}
        </View>
        <Pressable
          onPress={() => {
            setMessages([
              {
                id: 'welcome',
                role: 'assistant',
                text:
                  chatApi.provider === 'gemini'
                    ? '대화를 초기화했어요. 이어서 질문해 주세요.'
                    : '대화를 초기화했어요. "API 키"로 Gemini 연동 방법을 볼 수 있어요.',
              },
            ]);
          }}
          disabled={sending}
          style={{ marginTop: theme.spacing.x2, alignSelf: 'center' }}>
          <Text variant="caption" tone="interactive">
            대화 초기화
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  bubbleRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
