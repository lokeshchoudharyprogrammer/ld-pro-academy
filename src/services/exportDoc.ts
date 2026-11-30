import { Share } from 'react-native';

/** Save markdown to a file and open the share sheet; falls back to sharing plain text. */
export async function exportMarkdown(filename: string, markdown: string) {
  try {
    const { File, Paths } = await import('expo-file-system');
    const Sharing = await import('expo-sharing');
    const safe = filename.replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    const file = new File(Paths.cache, `${safe}.md`);
    if (file.exists) file.delete();
    file.create();
    file.write(markdown);
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(file.uri, { mimeType: 'text/markdown', dialogTitle: filename });
      return;
    }
  } catch {
    // fall through to text share
  }
  await Share.share({ title: filename, message: markdown });
}
