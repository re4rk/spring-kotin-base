import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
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

type MessageStatus = 'done' | 'streaming' | 'error';

type UiMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  status?: MessageStatus;
};

function createId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function toTurns(messages: UiMessage[]) {
  return messages
    .filter((m) => m.text.trim().length > 0)
    .map((m) => ({ role: m.role, text: m.text }));
}

function TypingDots({ color }: { color: string }) {
  const [a] = useState(() => new Animated.Value(0.35));
  const [b] = useState(() => new Animated.Value(0.35));
  const [c] = useState(() => new Animated.Value(0.35));

  useEffect(() => {
    const pulse = (value: Animated.Value, delayMs: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delayMs),
          Animated.timing(value, { toValue: 1, duration: 320, useNativeDriver: true }),
          Animated.timing(value, { toValue: 0.35, duration: 320, useNativeDriver: true }),
        ]),
      );

    const loops = [pulse(a, 0), pulse(b, 120), pulse(c, 240)];
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [a, b, c]);

  const dot = (value: Animated.Value) => (
    <Animated.View
      style={{
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: color,
        opacity: value,
        marginHorizontal: 3,
      }}
    />
  );

  return (
    <View style={styles.typingRow}>
      {dot(a)}
      {dot(b)}
      {dot(c)}
    </View>
  );
}

function StreamCursor({ color }: { color: string }) {
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.15, duration: 420, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 420, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={{
        width: 2,
        height: 18,
        marginLeft: 2,
        borderRadius: 1,
        backgroundColor: color,
        opacity,
      }}
    />
  );
}

function ChatBubble({ message }: { message: UiMessage }) {
  const theme = useTheme();
  const isUser = message.role === 'user';
  const isStreaming = message.status === 'streaming';
  const showTyping = isStreaming && message.text.length === 0;
  const showCursor = isStreaming && message.text.length > 0;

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
          minHeight: showTyping ? 40 : undefined,
          justifyContent: 'center',
        }}>
        {showTyping ? (
          <TypingDots color={theme.colors.text.muted} />
        ) : (
          <View style={styles.bubbleTextRow}>
            <Text
              variant="body"
              tone={isUser ? 'inverse' : message.status === 'error' ? 'secondary' : 'primary'}
              style={{ lineHeight: 22, flexShrink: 1 }}>
              {message.text}
            </Text>
            {showCursor ? <StreamCursor color={theme.colors.interactive.primary} /> : null}
          </View>
        )}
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
      status: 'done',
    },
  ]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [listVersion, setListVersion] = useState(0);

  const scrollRaf = useRef<number | null>(null);

  const scheduleScroll = useCallback(() => {
    if (scrollRaf.current != null) {
      return;
    }
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = null;
      listRef.current?.scrollToEnd({ animated: false });
    });
  }, []);

  const patchAssistant = useCallback(
    (assistantId: string, patch: Partial<UiMessage>) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, ...patch } : m)),
      );
      setListVersion((v) => v + 1);
      scheduleScroll();
    },
    [scheduleScroll],
  );

  const onSend = async () => {
    const text = draft.trim();
    if (!text || sending) {
      return;
    }

    const userMsg: UiMessage = { id: createId(), role: 'user', text, status: 'done' };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setDraft('');
    setSending(true);
    scheduleScroll();

    const assistantId = createId();
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: 'assistant', text: '', status: 'streaming' },
    ]);
    setListVersion((v) => v + 1);
    scheduleScroll();

    try {
      const context = nextMessages.slice(-MAX_CONTEXT_TURNS);

      await chatApi.sendMessageStream({ messages: toTurns(context) }, {
        onDelta: (_chunk, accumulated) => {
          patchAssistant(assistantId, { text: accumulated, status: 'streaming' });
        },
      });

      patchAssistant(assistantId, { status: 'done' });
      await haptics.success();
    } catch (e) {
      log.error('send failed', e);
      await haptics.error();
      const message = isApiError(e) ? e.message : '메시지를 보내지 못했습니다.';
      patchAssistant(assistantId, {
        text: `오류: ${message}`,
        status: 'error',
      });
    } finally {
      setSending(false);
      scheduleScroll();
    }
  };

  const providerLabel =
    chatApi.provider === 'gemini' ? 'Gemini · 스트리밍' : 'Mock · 스트리밍';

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
        extraData={listVersion}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatBubble message={item} />}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.x6,
          paddingVertical: theme.spacing.x3,
          flexGrow: 1,
        }}
        onContentSizeChange={scheduleScroll}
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
            placeholder={sending ? '응답 생성 중…' : '메시지 입력…'}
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
          <Button
            label={sending ? '…' : '전송'}
            variant="primary"
            onPress={() => void onSend()}
            disabled={sending || !draft.trim()}
            loading={sending}
          />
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
                status: 'done',
              },
            ]);
            setListVersion((v) => v + 1);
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
  bubbleTextRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
  },
  typingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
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
