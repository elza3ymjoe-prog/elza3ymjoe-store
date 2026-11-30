import { useEffect, useRef, useState } from 'react'
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Home as HomeIcon, MessageSquare, Package, ShoppingBag, Store, User } from 'lucide-react'
import { auth } from './lib/auth'
import { LanguageProvider, useI18n } from './i18n'
import { StoreProvider, useStore } from './components/StoreProvider'
import { LangToggle } from './components/LanguageSwitcher'
import { ThemeProvider } from './components/ThemeProvider'
import HomePage from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import Account from './pages/Account'
import Admin from './pages/Admin'
import SupportChat, { OPEN_CHAT_EVENT } from './components/SupportChat'

const NAV = [
  { to: '/', key: 'nav.home', icon: HomeIcon },
  { to: '/cart', key: 'nav.cart', icon: ShoppingBag, cart: true },
  { to: '/orders', key: 'nav.orders', icon: Package },
  { to: '/account', key: 'nav.account', icon: User },
]

function Logo({ compact }) {
  const { t } = useI18n()
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/10">
        <Store className="h-5 w-5 text-primary" />
      </span>
      <span className="leading-tight">
        <span className="font-display block text-[15px] font-extrabold tracking-wide text-stone-50">
          elza3ymjoe
        </span>
        <span className="block text-[10px] font-bold uppercase tracking-[0.35em] text-primary">
          {t('brand.store')}
        </span>
      </span>
      {compact && <span className="sr-only">elza3ymjoe</span>}
    </Link>
  )
}

function ScrollReset({ scrollRef }) {
  const { pathname } = useLocation()
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [pathname, scrollRef])
  return null
}

function Shell() {
  const { t } = useI18n()
  const location = useLocation()
  const scrollRef = useRef(null)
  const { count } = useStore()
  const [isOwner, setIsOwner] = useState(() => auth.isAppOwner())

  useEffect(() => auth.onAuthChange(() => setIsOwner(auth.isAppOwner())), [])

  const hideNav = location.pathname.startsWith('/product/') || location.pathname === '/cart'

  return (
    <div className="flex h-full w-full bg-[#08080a] text-stone-100">
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden w-60 shrink-0 flex-col border-l border-white/10 bg-white/[0.02] px-4 py-6 md:flex lg:w-64">
        <Logo />
        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-primary/15 text-primary'
                    : 'text-stone-400 hover:bg-white/5 hover:text-stone-100'
                }`
              }
            >
              <n.icon className="h-[18px] w-[18px]" />
              <span className="flex-1">{t(n.key)}</span>
              {n.cart && count > 0 && (
                <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-extrabold text-black">{count}</span>
              )}
            </NavLink>
          ))}
          {isOwner && (
            <>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    isActive ? 'bg-primary/15 text-primary' : 'text-stone-400 hover:bg-white/5 hover:text-stone-100'
                  }`
                }
              >
                <Store className="h-[18px] w-[18px]" />
                {t('nav.admin')}
              </NavLink>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-stone-400 transition hover:bg-white/5 hover:text-stone-100"
              >
                <MessageSquare className="h-[18px] w-[18px]" />
                {t('nav.messages')}
              </button>
            </>
          )}
        </nav>

        <div className="mt-auto space-y-3">
          <LangToggle className="w-full justify-center" />
          <div className="rounded-2xl border border-primary/20 bg-gradient-to-b from-primary/10 to-transparent p-3">
            <p className="text-[11px] font-bold text-primary">{t('side.shipTitle')}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-stone-400">{t('side.shipSub')}</p>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* MOBILE HEADER */}
        <header className="shrink-0 border-b border-white/10 bg-[#08080a]/95 px-4 pb-3 pt-[calc(env(safe-area-inset-top,0px)+0.75rem)] backdrop-blur md:hidden">
          <div className="flex items-center justify-between">
            <Logo compact />
            <div className="flex items-center gap-2">
              <LangToggle />
              {isOwner && (
                <Link
                  to="/admin"
                  aria-label={t('nav.admin')}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary"
                >
                  <Store className="h-[18px] w-[18px]" />
                </Link>
              )}
              <Link
                to="/cart"
                aria-label={t('nav.cart')}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-stone-200"
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                {count > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-extrabold text-black">
                    {count}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </header>

        <main
          ref={scrollRef}
          className={`min-h-0 flex-1 overflow-y-auto ${hideNav ? '' : 'pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0'}`}
        >
          <ScrollReset scrollRef={scrollRef} />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/account" element={<Account />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <SupportChat />

        {/* MOBILE TAB BAR */}
        {!hideNav && (
          <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0b0b0e]/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur md:hidden">
            <div className="flex items-stretch">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) =>
                    `relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-bold transition ${
                      isActive ? 'text-primary' : 'text-stone-500'
                    }`
                  }
                >
                  <span className="relative">
                    <n.icon className="h-5 w-5" />
                    {n.cart && count > 0 && (
                      <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[9px] font-extrabold text-black">
                        {count}
                      </span>
                    )}
                  </span>
                  {t(n.key)}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <StoreProvider>
          <HashRouter>
            <Shell />
          </HashRouter>
        </StoreProvider>
      </ThemeProvider>
    </LanguageProvider>
  )
}
