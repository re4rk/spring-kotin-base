import { useCallback, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Button, EmptyState, Text, useTheme, VStack } from '@base/design-system';
import {
  captureAndStorePhoto,
  deleteStoredPhoto,
  haptics,
  listStoredPhotos,
  pickAndStorePhotosFromLibrary,
  type StoredPhoto,
} from '@base/native';
import { ContentScreen } from '@base/ui';
import { createLogger, formatDate } from '@base/utils';

const log = createLogger('Photos');

export function PhotosScreen() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const gap = theme.spacing.x3;
  const columns = 2;
  const tileSize = (width - theme.spacing.x6 * 2 - gap * (columns - 1)) / columns;

  const [photos, setPhotos] = useState<StoredPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setPhotos(await listStoredPhotos());
    } catch (e) {
      log.error('list failed', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  const reloadAfterImport = async () => {
    await haptics.success();
    setPhotos(await listStoredPhotos());
  };

  const onCapture = async () => {
    setBusy(true);
    try {
      const photo = await captureAndStorePhoto();
      if (photo) {
        await reloadAfterImport();
      }
    } catch (e) {
      await haptics.error();
      const message = e instanceof Error ? e.message : '사진을 저장하지 못했습니다.';
      Alert.alert('카메라', message);
    } finally {
      setBusy(false);
    }
  };

  const onPickFromLibrary = async () => {
    setBusy(true);
    try {
      const imported = await pickAndStorePhotosFromLibrary({
        allowsMultipleSelection: true,
      });
      if (imported.length > 0) {
        await reloadAfterImport();
      }
    } catch (e) {
      await haptics.error();
      const message = e instanceof Error ? e.message : '사진을 가져오지 못했습니다.';
      Alert.alert('사진 보관함', message);
    } finally {
      setBusy(false);
    }
  };

  const onDelete = (photo: StoredPhoto) => {
    Alert.alert('삭제', '이 사진을 앱 보관함에서 삭제할까요?', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => {
          void deleteStoredPhoto(photo.id).then(() => refresh());
        },
      },
    ]);
  };

  return (
    <ContentScreen
      title="사진"
      subtitle="촬영 · 앨범에서 가져오기 · 기기 documents에 보관"
      includeTopInset>
      <VStack gap="x3" style={{ marginBottom: theme.spacing.x4 }}>
        <Button
          label={busy ? '처리 중…' : '사진 찍기'}
          variant="primary"
          onPress={() => void onCapture()}
          disabled={busy}
        />
        <Button
          label="앨범에서 가져오기"
          variant="secondary"
          onPress={() => void onPickFromLibrary()}
          disabled={busy}
        />
      </VStack>

      {loading ? (
        <Text variant="body" tone="muted">
          불러오는 중…
        </Text>
      ) : photos.length === 0 ? (
        <EmptyState
          title="보관된 사진 없음"
          message="위 버튼으로 찍으면 이 기기 documents/photos에 저장됩니다."
        />
      ) : (
        <View style={[styles.grid, { gap }]}>
          {photos.map((photo) => (
            <Pressable
              key={photo.id}
              onLongPress={() => onDelete(photo)}
              style={({ pressed }) => [
                styles.tile,
                {
                  width: tileSize,
                  height: tileSize,
                  borderRadius: theme.radius.md,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}>
              <Image
                source={{ uri: photo.uri }}
                style={StyleSheet.absoluteFillObject}
                resizeMode="cover"
              />
              <View style={[styles.caption, { backgroundColor: theme.colors.background.primary }]}>
                <Text variant="caption" tone="muted" numberOfLines={1}>
                  {formatDate(photo.createdAt, {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  })}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      )}

      {photos.length > 0 ? (
        <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x4 }}>
          길게 눌러 삭제
        </Text>
      ) : null}
    </ContentScreen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tile: {
    overflow: 'hidden',
  },
  caption: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 6,
    paddingVertical: 4,
    opacity: 0.92,
  },
});
