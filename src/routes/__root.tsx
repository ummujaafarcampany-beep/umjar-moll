import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { LanguageProvider } from '@/lib/i18n'
import { CartProvider } from '@/lib/cart'
import { Header } from '@/components/Header'
import { CartDrawer } from '@/components/CartDrawer'
import '@/styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'UMJAR MOLL — Luxury Redefined' },
      { name: 'description', content: 'UMJAR MOLL — A curated collection of the world\'s finest luxury goods.' },
      { name: 'theme-color', content: '#080808' },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-obsidian text-pearl">
        <LanguageProvider>
          <CartProvider>
            <Header />
            <main className="pt-16 md:pt-20 min-h-screen">
              {children}
            </main>
            <CartDrawer />
            <Footer />
          </CartProvider>
        </LanguageProvider>
        <Scripts />
      </body>
    </html>
  )
}

function Footer() {
  return (
    <footer className="border-t border-smoke mt-24 py-12 px-4">
      <div className="max-w-7xl mx-auto text-center space-y-4">
        <p
          className="text-lg tracking-[0.4em] text-pearl font-serif uppercase"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          UMJAR MOLL
        </p>
        <div className="gold-divider max-w-xs mx-auto" />
        <p className="text-xs text-muted tracking-widest uppercase">
          Luxury Redefined · Est. 2024
        </p>
        <p className="text-xs text-muted/50">
          © {new Date().getFullYear()} UMJAR MOLL. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
