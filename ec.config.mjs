import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { pluginCodeblocks } from 'starlight-codeblocks/expressive-code';
import vite from './grammars/vite.mjs';
import vitest from './grammars/vitest.mjs';
import pnpm from './grammars/pnpm.mjs';

const codeblockPlugins = pluginCodeblocks().map((plugin) => {
  if (plugin.name !== 'starlight-codeblocks:shell-copy') return plugin;
  // Shell copy strips output colours after a "$" prompt. These transcripts
  // need output highlighting even when they include the command that was run.
  const preprocessCode = plugin.hooks?.preprocessCode;
  return {
    ...plugin,
    hooks: {
      ...plugin.hooks,
      preprocessCode(context) {
        if (['vitest', 'pnpm'].includes(context.codeBlock.language)) return;
        return preprocessCode?.(context);
      },
    },
  };
});

/** @type {import('@astrojs/starlight/expressive-code').StarlightExpressiveCodeOptions} */
export default {
  plugins: [pluginCollapsibleSections(), pluginLineNumbers(), codeblockPlugins],
  shiki: { langs: [vite, vitest, pnpm] },
  customizeTheme(theme) {
    const dark = theme.type === 'dark';
    const foreground = theme.colors['editor.foreground'] ?? (dark ? '#d4d4d4' : '#24292e');
    const green = dark ? '#00d787' : '#007a43';
    const cyan = dark ? '#00cfff' : '#006b85';
    theme.settings.push(
      { scope: 'vite.banner', settings: { foreground: green, fontStyle: 'bold' } },
      { scope: 'vite.green', settings: { foreground: green } },
      { scope: 'vite.url', settings: { foreground: cyan } },
      { scope: 'vite.tag', settings: { foreground: cyan, fontStyle: 'bold' } },
      { scope: 'vite.muted', settings: { foreground: dark ? '#858585' : '#626262' } },
      { scope: 'vite.number', settings: { foreground: dark ? '#ffff00' : '#805500' } },
      { scope: 'vite.bold', settings: { foreground, fontStyle: 'bold' } },
      { scope: 'vite.normal', settings: { foreground } },
      { scope: 'vitest.banner', settings: { foreground: dark ? '#3b9eff' : '#005fba', fontStyle: 'bold' } },
      { scope: 'vitest.blue', settings: { foreground: dark ? '#3b9eff' : '#005fba' } },
      { scope: 'vitest.green', settings: { foreground: green } },
      { scope: 'vitest.passed', settings: { foreground: green, fontStyle: 'bold' } },
      { scope: 'vitest.red', settings: { foreground: dark ? '#ff6b6b' : '#b42318' } },
      { scope: 'vitest.failed', settings: { foreground: dark ? '#ff6b6b' : '#b42318', fontStyle: 'bold' } },
      { scope: 'vitest.yellow', settings: { foreground: dark ? '#e5c07b' : '#805500' } },
      { scope: 'vitest.no-tests', settings: { foreground: dark ? '#ff4444' : '#b42318' } },
      { scope: 'vitest.glob', settings: { foreground: dark ? '#ffff00' : '#805500' } },
      { scope: 'vitest.muted', settings: { foreground: dark ? '#858585' : '#626262' } },
      { scope: 'vitest.bold', settings: { foreground, fontStyle: 'bold' } },
      { scope: 'pnpm.error', settings: { foreground: dark ? '#ff4444' : '#b42318' } },
      { scope: 'pnpm.help', settings: { foreground: cyan } },
    );
  },
  defaultProps: {
    // Disable line numbers by default
    showLineNumbers: false,
    overridesByLang: { vite: { frame: 'terminal' }, vitest: { frame: 'terminal' }, pnpm: { frame: 'terminal' } },
    // But enable line numbers for certain languages
    // overridesByLang: {
    //   'js,ts,html': {
    //     showLineNumbers: true,
    //   },
    // },
  },
}
