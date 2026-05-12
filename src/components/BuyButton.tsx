import { useState } from 'react'
import { useCart } from '@/lib/cart'
import { useLang } from '@/lib/i18n'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'
import type { Product } from '@/data/products'

export function BuyButton({
  product,
  productId,
  variant = 'primary',
  className = '',
}: {
  product?: Product
  productId?: number
  variant?: 'primary' | 'ghost' | 'cart'
  className?: string
}) {
  const [loading, setLoading] = useState(false)
  const { addItem } = useCart()
  const { t } = useLang()

  const handleBuyNow = async () => {
    const id = product?.id ?? productId
    if (!id) return
    setLoading(true)
    try {
      const enabled = await getStripeEnabled()
      if (!enabled) {
        setLoading(false)
        return
      }
      const url = await createCheckoutSession({ data: id })
      if (url) window.location.href = url
    } catch (error) {
      console.error('Checkout error:', error)
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    addItem(product)
  }

  if (variant === 'cart' && product) {
    return (
      <button
        onClick={handleAddToCart}
        className={`btn-ghost-gold px-6 py-3 rounded-sm cursor-pointer ${className}`}
      >
        {t('addToCart')}
      </button>
    )
  }

  return (
    <button
      onClick={handleBuyNow}
      disabled={loading}
      className={`btn-gold px-8 py-3 rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-wait ${className}`}
    >
      {loading ? t('processing') : t('buyNow')}
    </button>
  )
}
