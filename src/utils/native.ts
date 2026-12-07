import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { SITE_URL } from './dataSource';

export const isNative = Capacitor.isNativePlatform();

// Link to the web app for share texts, or null when there is no public URL to point to
export const getShareLink = (): string | null =>
  SITE_URL ?? (isNative ? null : `${window.location.origin}/`);

// Opens the native share sheet in the app; copies to the clipboard on the web.
// Resolves to 'copied' only when the text went to the clipboard.
export const shareText = async (text: string): Promise<'shared' | 'copied' | 'failed'> => {
  if (isNative) {
    try {
      await Share.share({ text });
      return 'shared';
    } catch {
      return 'failed';
    }
  }
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return 'copied';
  }
  return 'failed';
};
