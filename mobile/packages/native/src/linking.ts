import * as ExpoLinking from 'expo-linking';

/** 외부 URL (https, mailto, …) */
export async function openExternalUrl(url: string): Promise<boolean> {
  try {
    const canOpen = await ExpoLinking.canOpenURL(url);
    if (!canOpen) {
      return false;
    }
    await ExpoLinking.openURL(url);
    return true;
  } catch {
    return false;
  }
}

/** Expo Router path → 앱 deep link (scheme은 app.json) */
export function createAppUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return ExpoLinking.createURL(normalized);
}

export function parseIncomingUrl(url: string): ExpoLinking.ParsedURL {
  return ExpoLinking.parse(url);
}
