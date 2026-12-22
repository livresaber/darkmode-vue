<script setup>
import Nucleus, { NucleusCode, NucleusBox } from 'nucleus-vue';
import DarkModeVue, { useDarkModeVue } from './main-darkmode';
import { configApp } from './App.config';

const { mode, toggleMode } = useDarkModeVue()
</script>

<template>
  <Nucleus :config="configApp">
  <NucleusBox class="example" title="Default">
    <NucleusCode language="html">
      {{`<DarkModeVue />`}}
    </NucleusCode>
    <DarkModeVue />
  </NucleusBox>
  <NucleusBox class="example" title="Prop hiddenLabel">
    <NucleusCode language="html">
      {{`<DarkModeVue :hiddenLabel="true" />`}}
    </NucleusCode>
    <DarkModeVue :hiddenLabel="true" />
  </NucleusBox>
  <NucleusBox class="example" title="Prop hiddenIcon">
    <NucleusCode language="html">
      {{`<DarkModeVue :hiddenIcon="true" />`}}
    </NucleusCode>
    <DarkModeVue :hiddenIcon="true" />
  </NucleusBox>
  <NucleusBox class="example" title="Props labelDark and labelLight">
    <NucleusCode language="html">
      {{`<DarkModeVue
  labelDark="Tema escuro"
  labelLight="Tema claro"
/>`}}
    </NucleusCode>
    <DarkModeVue
      labelDark="Tema escuro"
      labelLight="Tema claro"
    />
  </NucleusBox>
  <NucleusBox class="example" title="Slots for custom icons and labels">
    <NucleusCode language="html">
      {{`<DarkModeVue>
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
</DarkModeVue>`}}
    </NucleusCode>
    <DarkModeVue>
      <template #iconDark>
        <svg viewBox="0 0 24 24" width="30"><path fill="currentColor" d="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z"></path></svg>
      </template>
      <template #iconLight>
        <svg viewBox="0 0 24 24" width="30"><path fill="currentColor" d="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z"></path></svg>
      </template>
      <template #labelDark>
        Off
      </template>
      <template #labelLight>
        On
      </template>
    </DarkModeVue>
  </NucleusBox>
  <NucleusBox class="example" title="Style modification and usage in your styles">
    <NucleusCode language="css">
      {{`body {
  --dm-color-primary: #41b883;
  --dm-color-secondary: #34495e;
  --dm-color-text: #222;
  --dm-color-background: #fff;
}

body.darkmode {
  --dm-color-text: #fff;
  --dm-color-background: #222;
}`}}
    </NucleusCode>
    <p>Create your color variables and update them with the <code>.darkmode</code> class.</p>
  </NucleusBox>
  <NucleusBox class="example" title="Composable useDarkModeVue">
    <NucleusCode language="html">
      {{`<script setup>
import { useDarkModeVue } from 'darkmode-vue'

const { mode, toggleMode } = useDarkModeVue()
</script>

<template>
  <button @click="toggleMode">DarkModeVue \{\{ mode \}\}</button>
</template>`}}
    </NucleusCode>

    <button class="nucleus-button" type="button" @click="toggleMode">DarkModeVue {{ mode }}</button>
  </NucleusBox>
  <NucleusBox class="example" title="How it works">
    <p>When DarkModeVue is on a page, the <code>darkmode</code> or <code>lightmode</code> class is set on the document body.</p>
    <p>The current mode is saved in localStorage under the <code>darkmode</code> key.</p>
    <p>Use <code>body.darkmode</code> in your styles, ideally with CSS color variables that change with the body class.</p>
  </NucleusBox>
  </Nucleus>
</template>

<style>
.btn-mode.hiddenLabel.darkmode-button {
  display: none;
}
.example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}
.example p {
  margin: 0;
}
/* Only the demo buttons: the code block copy button keeps its own spacing */
.example > button {
  margin: 0;
}
</style>
