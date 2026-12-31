import { Directory, File, Paths } from 'expo-file-system';

const maxAge = 24 * 60 * 60 * 1000;

function pickerDirectory() {
  return new Directory(Paths.cache, 'DocumentPicker');
}

function remove(entry: File | Directory) {
  try {
    if (entry.exists) entry.delete();
  } catch (error) {
    console.warn('Could not remove cached sync import', error);
  }
}

export function releaseImportCopy(uri: string | null) {
  if (!uri) return;
  try {
    const file = new File(uri);
    if (file.parentDirectory.uri === pickerDirectory().uri) remove(file);
  } catch (error) {
    console.warn('Could not inspect cached sync import', error);
  }
}

export function cleanupStaleImports() {
  const cutoff = Date.now() - maxAge;
  for (const directory of [new Directory(Paths.cache), pickerDirectory()]) {
    try {
      if (!directory.exists) continue;
      for (const entry of directory.list()) {
        const owned = directory.uri === pickerDirectory().uri
          ? entry instanceof File && entry.name.toLowerCase().endsWith('.lel-package')
          : entry instanceof Directory && /^sync-import-[a-f0-9-]{36}$/i.test(entry.name);
        if (!owned) continue;
        const modified = entry instanceof File ? entry.modificationTime : entry.info().modificationTime;
        if (modified && modified < cutoff) remove(entry);
      }
    } catch (error) {
      console.warn('Could not inspect sync import cache', error);
    }
  }
}
