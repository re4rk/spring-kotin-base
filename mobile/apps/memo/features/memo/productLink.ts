import { openExternalUrl } from '@base/native';

export async function openProductApp(path = '(tabs)'): Promise<boolean> {
  const normalized = path.replace(/^\//, '');
  return openExternalUrl(`base://${normalized}`);
}
