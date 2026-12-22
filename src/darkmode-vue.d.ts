import type { DefineComponent, Ref } from 'vue';

export interface DarkModeVueProps {
  /** Label shown in dark mode (default "DarkMode"). */
  labelDark?: string;
  /** Label shown in light mode (default "LightMode"). */
  labelLight?: string;
  /** Hide the icon and show only the label. */
  hiddenIcon?: boolean;
  /** Hide the label and show only the icon. */
  hiddenLabel?: boolean;
}

declare const DarkModeVue: DefineComponent<DarkModeVueProps>;

/** Shared dark mode state: `mode` is true when dark mode is active. */
export declare function useDarkModeVue(): {
  mode: Ref<boolean>;
  toggleMode: () => void;
};

export default DarkModeVue;
