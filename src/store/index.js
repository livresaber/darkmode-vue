import { ref, watch } from 'vue'

const namePack = 'darkmode'
// Guard for SSR (Nuxt, Vite SSR): there is no window/localStorage on the server.
const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined'

const readMode = () => {
  if (!isBrowser) return false
  try {
    const modeLocal = localStorage.getItem(namePack)
    return modeLocal == null ? false : Boolean(JSON.parse(modeLocal))
  } catch {
    return false
  }
}

export const mode = ref(readMode())
export const toggleMode = () => mode.value = !mode.value

const setMode = (value) => {
  if (!isBrowser) return
  const bodyClass = document.body.classList
  try {
    localStorage.setItem(namePack, JSON.stringify(value))
  } catch {
    // storage may be unavailable (private mode, quota): keep the class only
  }
  value ? bodyClass.add(namePack) : bodyClass.remove(namePack)
}

setMode(mode.value)
watch(mode, (value) => setMode(value))
