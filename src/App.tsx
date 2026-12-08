import { Provider as StoreProvider } from 'react-redux'
import { store } from './redux/store'
import { Route, Routes ,Navigate } from 'react-router-dom'
import Home from './screens/home'
import Contact from './screens/contact'
import About from './screens/about'
import ShowCase from './screens/showcase'
import HeaderComp from './component/home/headercomp'
function App() {
  return (
    <StoreProvider store={store}>
      <div className="relative min-h-dvh w-full">
        <div className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 sm:px-8 md:px-10">
          <div className="pointer-events-auto">
            <HeaderComp />
          </div>
        </div>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path='/home' element={<Home />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/about' element={<About />} />
          <Route path='/showcase' element={<ShowCase />} />
        </Routes>
      </div>
    </StoreProvider>
  )
}

export default App
