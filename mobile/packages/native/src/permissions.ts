export type NativePermissionKind =
  | 'camera'
  | 'photos'
  | 'location'
  | 'notifications'
  | 'microphone';

export type PermissionStatus = 'granted' | 'denied' | 'undetermined';

/**
 * OS 권한 요청 — expo-image-picker / expo-location / expo-notifications 등으로 구현 예정.
 *
 * TODO: kind별 모듈 매핑 + 설정 deep link 안내
 */
export async function requestNativePermission(
  _kind: NativePermissionKind,
): Promise<PermissionStatus> {
  void _kind;
  return 'undetermined';
}

export async function getNativePermissionStatus(
  _kind: NativePermissionKind,
): Promise<PermissionStatus> {
  void _kind;
  return 'undetermined';
}
