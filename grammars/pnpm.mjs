// Plain pnpm diagnostic output, without ANSI escape codes.
export default {
  name: 'pnpm',
  scopeName: 'source.pnpm',
  patterns: [
    { match: '\\bERR_PNPM_[A-Z0-9_]+\\b', name: 'pnpm.error' },
    {
      match: '^\\s*(×)(?=\\s)',
      captures: { 1: { name: 'pnpm.error' } },
    },
    {
      match: '^\\s*(help:)(?=\\s|$)',
      captures: { 1: { name: 'pnpm.help' } },
    },
  ],
};
