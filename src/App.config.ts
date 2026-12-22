import { version as vueVersion } from 'vue';
import pkg from '../package.json';
const appVersion = pkg.version;

export const configApp = {
  name: 'darkmode-vue',
  packageManagers: ['pnpm', 'yarn', 'bun'] as const,
  npm: 'https://www.npmjs.com/package/darkmode-vue',
  github: 'https://github.com/livresaber/darkmode-vue',
  linkedin: 'https://www.linkedin.com/in/lucasferreiralimax',
  appVersion,
  vueVersion,
  stepsInstall: [
    {
      name: 'Install',
      language: 'bash',
      content: 'npm install darkmode-vue',
    },
    {
      name: 'Usage',
      language: 'html',
      content: `<script setup>
import DarkModeVue from 'darkmode-vue'
</script>

<template>
  <DarkModeVue />
</template>`,
    },
  ],
}
