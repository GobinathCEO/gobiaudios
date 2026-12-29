import { Provider as StoreProvider } from 'react-redux'
import { store } from './redux/store'
import { Route, Routes ,Navigate, useLocation } from 'react-router-dom'
import Home from './screens/home'
import Contact from './screens/contact'
import About from './screens/about'
import ShowCase from './screens/showcase'
import HeaderComp from './component/home/headercomp'
import wavemark from './assets/wave-mark.png'
function App() {
  const { pathname } = useLocation()
  return (
    <StoreProvider store={store}>
      <div className="relative h-dvh w-full overflow-hidden">
        <div className="pointer-events-none fixed left-5 top-4 z-50 sm:left-8 md:left-10">
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/45 px-2 py-1.5 backdrop-blur-lg">
            <img className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12" src={wavemark} alt="Gobi Audios logo" />
            <div className="flex flex-col gap-1 leading-none">
              <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-white sm:text-xl">
                Gobi <span className="text-[#d47ad9]">Audios</span>
              </span>
              <span className="whitespace-nowrap text-[9px] font-medium tracking-wide text-white/80 sm:text-xs">
                Custom Amplifier Assembly
              </span>
            </div>
          </div>
        </div>
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6">
          <div className="pointer-events-auto w-fit">
            <HeaderComp />
          </div>
        </div>
        <div key={pathname} className="h-full overflow-y-auto overscroll-contain pb-24">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path='/home' element={<Home />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
            <Route path='/showcase' element={<ShowCase />} />
          </Routes>
        </div>
      </div>
    </StoreProvider>
  )
}

export default App
