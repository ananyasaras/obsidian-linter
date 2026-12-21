import { TFile } from 'obsidian';
import { createRunLinterRulesOptions } from '../src/rules-runner/rules-runner';
import { DEFAULT_SETTINGS } from '../src/settings-data';

describe('createRunLinterRulesOptions', () => {
  const defaultMisspellings = new Map([['teh', 'the']]);

  it('uses the default file value when no file is provided', () => {
    const options = createRunLinterRulesOptions('original text', undefined, 'en', DEFAULT_SETTINGS, defaultMisspellings);

    expect(options).toMatchObject({
      oldText: 'original text',
      newText: '',
      momentLocale: 'en',
      fileInfo: { path: '', name: '' },
      settings: DEFAULT_SETTINGS,
      skipFile: false,
      disabledRules: [],
      logsFromRun: [],
      defaultMisspellings,
    });
    expect(options.fileInfo.createdAtFormatted).not.toBe('');
    expect(options.fileInfo.modifiedAtFormatted).not.toBe('');
  });

  it('uses the supplied file metadata and timestamps', () => {
    const file = Object.assign(new TFile(), {
      path: 'folder/note.md',
      basename: 'note',
      stat: {
        ctime: Date.UTC(2024, 0, 2),
        mtime: Date.UTC(2024, 1, 3),
      },
    });
    const options = createRunLinterRulesOptions('original text', file, 'en', DEFAULT_SETTINGS, defaultMisspellings);

    expect(options.fileInfo).toMatchObject({
      path: 'folder/note.md',
      name: 'note',
    });
    expect(options.fileInfo.createdAtFormatted).toContain('2024-01-02');
    expect(options.fileInfo.modifiedAtFormatted).toContain('2024-02-03');
  });
});
