// Plain Vitest terminal output, not test source code.
export default {
  name: 'vitest',
  scopeName: 'source.vitest',
  patterns: [
    {
      match: '^(\\s*)(AssertionError:)(.*)$',
      captures: {
        2: { name: 'vitest.failed' },
        3: { name: 'vitest.red' },
      },
    },
    {
      // Keep diff removals distinct from the "-" skipped-test marker.
      begin: '^\\s*- Expected(?:\\s.*)?$',
      beginCaptures: { 0: { name: 'vitest.green' } },
      end: '^(?=\\s*[^\\s+-])',
      patterns: [
        { match: '^\\s*-.*$', name: 'vitest.green' },
        { match: '^\\s*\\+.*$', name: 'vitest.red' },
      ],
    },
    { match: '^\\s*(?:\\|\\s*)?\\^+\\s*$', name: 'vitest.red' },
    {
      match: '^\\s*No test files found\\b.*$',
      name: 'vitest.no-tests',
    },
    {
      match: '^(\\s*)(include:|exclude:)(\\s+)(.*)$',
      captures: {
        2: { name: 'vitest.muted' },
        4: { name: 'vitest.glob' },
      },
    },
    {
      match: '^(\\s*)(DEV|RUN)(\\s+)(v\\S+)(\\s+.*)$',
      captures: {
        2: { name: 'vitest.banner' },
        4: { name: 'vitest.blue' },
        5: { name: 'vitest.muted' },
      },
    },
    {
      begin: '^\\s*(✓|✔|√|×|✗|✘|❯|↓|-)\\s+',
      beginCaptures: {
        1: {
          patterns: [
            { match: '[✓✔√]', name: 'vitest.green' },
            { match: '[×✗✘❯]', name: 'vitest.red' },
            { match: '[↓-]', name: 'vitest.yellow' },
          ],
        },
      },
      end: '$',
      patterns: [
        { match: '\\([^)]*\\)(?=\\s*(?:[\\d.]+\\s*(?:ms|s))?\\s*$)', name: 'vitest.muted' },
        { match: '\\b[\\d.]+\\s*(?:ms|s)\\s*$', name: 'vitest.green' },
      ],
    },
    {
      begin: '^\\s*(Test Files|Tests|Start at|Duration)\\s+',
      beginCaptures: { 1: { name: 'vitest.muted' } },
      end: '$',
      patterns: [
        { match: '\\b\\d+ passed\\b', name: 'vitest.passed' },
        { match: '\\b\\d+ failed\\b', name: 'vitest.failed' },
        { match: '\\b\\d+ (?:skipped|todo|pending)\\b', name: 'vitest.yellow' },
        { match: '\\([^)]*\\)', name: 'vitest.muted' },
      ],
    },
    {
      match: '^(\\s*)(PASS)(\\s+.*)$',
      captures: {
        2: { name: 'vitest.passed' },
        3: { name: 'vitest.green' },
      },
    },
    {
      match: '^(\\s*)(FAIL)(\\s+.*)$',
      captures: {
        2: { name: 'vitest.failed' },
        3: { name: 'vitest.red' },
      },
    },
    {
      begin: '^\\s*(?=press\\s)',
      end: '$',
      contentName: 'vitest.muted',
      patterns: [
        { match: '(?<=press )[a-z]\\b', name: 'vitest.bold' },
      ],
    },
  ],
};
