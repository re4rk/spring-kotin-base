import * as Application from 'expo-application';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

export type DeviceSummary = {
  platform: typeof Platform.OS;
  modelName: string | null;
  osVersion: string | null;
  appVersion: string;
  buildVersion: string | null;
  isDevice: boolean;
};

export function getAppVersion(): string {
  return (
    Application.nativeApplicationVersion ??
    Constants.expoConfig?.version ??
    '0.0.0'
  );
}

export function getDeviceSummary(): DeviceSummary {
  return {
    platform: Platform.OS,
    modelName: Device.modelName,
    osVersion: Device.osVersion,
    appVersion: getAppVersion(),
    buildVersion: Application.nativeBuildVersion,
    isDevice: Device.isDevice,
  };
}
