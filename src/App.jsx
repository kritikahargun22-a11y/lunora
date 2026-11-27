import useHashRoute from './hooks/useHashRoute'
import { StoreProvider, useStore } from './context/StoreContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Custom from './pages/Custom'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import Admin from './pages/Admin'

const Page = ({ title }) => (
  <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
    <h1 className="text-5xl">{title}</h1>
  </section>
)

function Router() {
  const path = useHashRoute()
  if (path === '/') return <Home />
  if (path.startsWith('/shop')) return <Shop cat={path.split('/')[2]} />
  if (path === '/custom') return <Custom />
  if (path === '/cart') return <Cart />
  if (path === '/checkout') return <Checkout />
  if (path.startsWith('/order/')) return <OrderSuccess id={path.split('/')[2]} />
  if (path === '/admin') return <Admin />
  if (path === '/about') return <Page title="About" />
  return <Page title="Page not found" />
}

function Toast() {
  const { toast } = useStore()
  return (
    <div
      role="status"
      className={`fixed bottom-6 left-1/2 z-[99] -translate-x-1/2 rounded-full bg-espresso px-6 py-3 text-sm text-ivory transition-all duration-500 ${
        toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {toast}
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Header />
      <main>
        <Router />
      </main>
      <Footer />
      <Toast />
    </StoreProvider>
  )
}