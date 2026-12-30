import { useEffect } from 'react'
import { Provider as StoreProvider } from 'react-redux'
import { store } from './redux/store'
import { Route, Routes ,Navigate, useLocation } from 'react-router-dom'
import Home from './screens/home'
import Contact from './screens/contact'
import About from './screens/about'
import ShowCase from './screens/showcase'
import HeaderComp from './component/home/headercomp'
import wavemark from './assets/wave-mark.png'
import { LanguageProvider, useLanguage, type Language } from './i18n'
function App() {
  return (
    <StoreProvider store={store}>
      <LanguageProvider>
        <AppLayout />
      </LanguageProvider>
    </StoreProvider>
  )
}

function AppLayout() {
  const { pathname } = useLocation()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const sparkTimers = new WeakMap<HTMLElement, number>()
    const triggerButtonSpark = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const button = event.target.closest<HTMLElement>('button, [role="button"]')
      if (!button || button.matches(':disabled, [aria-disabled="true"]')) return

      const previousTimer = sparkTimers.get(button)
      if (previousTimer !== undefined) window.clearTimeout(previousTimer)
      button.classList.remove('button-sparking')
      void button.offsetWidth
      button.classList.add('button-sparking')
      sparkTimers.set(button, window.setTimeout(() => {
        button.classList.remove('button-sparking')
        sparkTimers.delete(button)
      }, 480))
    }

    document.addEventListener('click', triggerButtonSpark)
    return () => document.removeEventListener('click', triggerButtonSpark)
  }, [])

  return (
      <div className="relative h-dvh w-full overflow-hidden">
        <div className="pointer-events-none fixed left-5 top-4 z-50 sm:left-8 md:left-10">
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/45 px-2 py-1.5 backdrop-blur-lg">
            <span className="brand-mark-pulse relative grid h-10 w-10 shrink-0 place-items-center sm:h-12 sm:w-12">
              <img className="relative z-10 h-full w-full object-contain" src={wavemark} alt="Gobi Audios logo" />
            </span>
            <div className="flex flex-col gap-1 leading-none">
              <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-white sm:text-xl">
                Gobi <span className="text-[#d47ad9]">Audios</span>
              </span>
              <span className="whitespace-nowrap text-[9px] font-medium tracking-wide text-white/80 sm:text-xs">
                {t("brand.tagline")}
              </span>
            </div>
          </div>
        </div>
        <div className="pointer-events-none fixed right-4 top-4 z-50 sm:right-8 md:right-10">
          <div aria-label={t("nav.language")} className="pointer-events-auto flex items-center gap-1 whitespace-nowrap rounded-xl border border-white/10 bg-black/50 px-2 py-2.5 text-[10px] font-semibold shadow-lg backdrop-blur-lg sm:gap-2 sm:px-3 sm:py-3 sm:text-sm">
            <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en" as Language)} className={`transition-colors hover:text-[#d47ad9] ${language === "en" ? "text-white" : "text-white/60"}`}>English</button>
            <span aria-hidden="true" className="text-[#d47ad9]/70">·</span>
            <button type="button" aria-pressed={language === "ta"} onClick={() => setLanguage("ta" as Language)} className={`transition-colors hover:text-[#d47ad9] ${language === "ta" ? "text-white" : "text-white/60"}`}>தமிழ்</button>
            <span aria-hidden="true" className="text-[#d47ad9]/70">·</span>
            <button type="button" aria-pressed={language === "hi"} onClick={() => setLanguage("hi" as Language)} className={`transition-colors hover:text-[#d47ad9] ${language === "hi" ? "text-white" : "text-white/60"}`}>हिंदी</button>
          </div>
        </div>
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6">
          <div className="pointer-events-auto w-fit">
            <HeaderComp />
          </div>
        </div>
        <div key={pathname} className="app-scroll-container h-full overflow-y-auto overscroll-contain pb-24">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path='/home' element={<Home />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
            <Route path='/showcase' element={<ShowCase />} />
          </Routes>
        </div>
      </div>
  )
}

export default App
