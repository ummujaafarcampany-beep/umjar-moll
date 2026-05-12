import { useState } from 'react'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { useLang } from '@/lib/i18n'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'
import { CryptoPayment } from '@/components/CryptoPayment'

export function CartDrawer() {
  const { items, removeItem, updateQuantity, total, isOpen, setIsOpen } = useCart()
  const { t } = useLang()
  const [checkingOut, setCheckingOut] = useState(false)
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)
  const [cryptoOpen, setCryptoOpen] = useState(false)

  const handleStripeCheckout = async () => {
    if (items.length === 0) return
    setCheckingOut(true)
    try {
      if (stripeEnabled === null) {
        const enabled = await getStripeEnabled()
        setStripeEnabled(enabled)
        if (!enabled) { setCheckingOut(false); return }
      }
      // Checkout first item (single-product flow)
      const url = await createCheckoutSession({ data: items[0].product.id })
      if (url) window.location.href = url
    } catch (err) {
      console.error('Checkout error:', err)
      setCheckingOut(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] z-50 bg-onyx border-l border-smoke flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-smoke">
          <div>
            <h2 className="font-serif text-lg text-pearl tracking-wide" style={{ fontFamily: 'var(--font-serif)' }}>
              {t('cart')}
            </h2>
            {items.length > 0 && (
              <p className="text-xs text-muted mt-0.5">
                {items.reduce((s, i) => s + i.quantity, 0)}{' '}
                {items.reduce((s, i) => s + i.quantity, 0) === 1 ? t('item') : t('items')}
              </p>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-muted hover:text-gold transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-4xl mb-4 text-gold opacity-40">◇</div>
              <p className="text-muted text-sm tracking-wider">{t('cartEmpty')}</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-4 py-4 border-b border-smoke/50">
                <div className="w-20 h-20 flex-shrink-0 bg-charcoal rounded overflow-hidden">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-pearl text-sm font-medium leading-tight mb-1 truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted mb-3">{item.product.category}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-6 h-6 border border-smoke hover:border-gold text-pearl/60 hover:text-gold rounded flex items-center justify-center transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-pearl text-sm w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-6 h-6 border border-smoke hover:border-gold text-pearl/60 hover:text-gold rounded flex items-center justify-center transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gold text-sm font-semibold">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-muted hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-6 border-t border-smoke space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted tracking-wider uppercase text-xs">{t('total')}</span>
              <span className="text-xl font-semibold text-gold">${total.toLocaleString()}</span>
            </div>
            <p className="text-center text-xs text-muted tracking-widest uppercase">
              ✦ {t('freeShipping')} ✦
            </p>
            <div className="gold-divider" />
            <button
              onClick={handleStripeCheckout}
              disabled={checkingOut}
              className="btn-gold w-full py-3.5 rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-wait"
            >
              {checkingOut ? t('processing') : t('checkout')}
            </button>
            <button
              onClick={() => setCryptoOpen(true)}
              className="btn-ghost-gold w-full py-3.5 rounded-sm cursor-pointer"
            >
              {t('checkoutCrypto')}
            </button>
          </div>
        )}
      </div>

      {cryptoOpen && (
        <CryptoPayment total={total} onClose={() => setCryptoOpen(false)} />
      )}
    </>
  )
}
