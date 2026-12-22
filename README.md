# darkmode-vue

A component darkmode injection in your document page with vue.js

<a href="https://darkmode-vue.web.app" target="_blank">Live Preview</a>

Install
```bash
npm install darkmode-vue
```

## Compatibility

| darkmode-vue | Vue |
| --- | --- |
| 0.5.x | 3.4.x / 3.5.x (SSR-safe, e.g. Nuxt) |
| ≤ 0.4.x | 3.x (installs extra copies of its own packages; please upgrade) |

Development (this repository) requires Node.js `^22.22.3 || ^24.15.0`.

Usage basic
```vue
<script setup>
import DarkModeVue from 'darkmode-vue';
</script>

<template>
  <DarkModeVue />
</template>
```

Prop hiddenLabel
```vue
<DarkModeVue :hiddenLabel="true" />
```

Prop hiddenIcon
```vue
<DarkModeVue :hiddenIcon="true" />
```

Prop labelDark and labelLight
```vue
<DarkModeVue labelDark="Tema escuro" labelLight="Tema claro" />
```

Slot change icon and label custom
```vue
<DarkModeVue>
  <template #iconDark>
    <svg></svg>
  </template>
  <template #iconLight>
    <svg></svg>
  </template>
  <template #labelDark>
    Off
  </template>
  <template #labelLight>
    On
  </template>
</DarkModeVue>
```

Usage useDarkModeVue with toggleMode and mode value
```vue
<script setup>
import { useDarkModeVue } from 'darkmode-vue';

const { mode, toggleMode } = useDarkModeVue();
</script>

<template>
  <button @click="toggleMode">DarkModeVue {{ mode }}</button>
</template>
```

Style modification and usage in your styles
```css
body {
  --dm-color-primary: #41b883;
  --dm-color-secondary: #34495e;
  --dm-color-text: #222;
  --dm-color-background: #fff;
}

body.darkmode {
  --dm-color-text: #fff;
  --dm-color-background: #222;
}
```
Create your variable colors and update this with class .darkmode.

### Description class of components
If DarkModeVue usage in a page, a class in body document is update with class darkmode.
In LocalStorage is created a key store with value current mode.
Do you usage children body.darkmode styles for your application.
I recomend create a variables colors in css and update this with toggle class of body document.
