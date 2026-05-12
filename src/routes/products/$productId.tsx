import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'
import { useLang } from '@/lib/i18n'

export const Route = createFileRoute('/products/$productId')({
  component: ProductPage,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function ProductPage() {
  const product = Route.useLoaderData()
  const { t } = useLang()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="mb-10">
        <Link
          to="/"
          className="text-xs tracking-widest text-muted hover:text-gold transition-colors uppercase"
        >
          {t('backToProducts')}
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
        {/* Image */}
        <div className="w-full lg:w-[55%]">
          <div className="relative aspect-[4/3] bg-charcoal rounded-sm overflow-hidden border border-smoke">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <div className="absolute top-4 left-4">
                <span className="luxury-badge rounded-sm">{product.badge}</span>
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-4">
            {product.category}
          </p>
          <h1
            className="text-3xl md:text-4xl font-bold text-pearl mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {product.name}
          </h1>

          <div className="gold-divider mb-6" />

          <p className="text-pearl/70 leading-relaxed mb-8 text-sm md:text-base">
            {product.description}
          </p>

          {/* Price */}
          <div className="luxury-card rounded-sm p-5 mb-6">
            <p className="text-xs tracking-widest text-muted uppercase mb-1">{t('from')}</p>
            <p className="text-3xl font-semibold text-gold mb-3">${product.price.toLocaleString()}</p>
            <p className="text-xs text-muted tracking-wider">✦ {t('freeShipping')} ✦</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <BuyButton product={product} variant="primary" className="flex-1 py-4 text-sm" />
            <BuyButton product={product} variant="cart" className="flex-1 py-4 text-sm" />
          </div>

          {/* Trust */}
          <div className="mt-8 pt-6 border-t border-smoke">
            <div className="grid grid-cols-2 gap-4 text-center">
              {[
                { icon: '🔒', label: 'Secure Payment' },
                { icon: '✈️', label: 'Free Shipping' },
                { icon: '🔄', label: '30-Day Returns' },
                { icon: '💎', label: 'Authenticity Cert.' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-xs text-muted tracking-wide">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-24">
        <div className="gold-divider mb-12" />
        <h2
          className="text-xl font-semibold text-pearl mb-8 text-center"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          You May Also Appreciate
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <Link
                key={p.id}
                to="/products/$productId"
                params={{ productId: p.id.toString() }}
                className="luxury-card rounded-sm overflow-hidden group"
              >
                <div className="aspect-square bg-charcoal overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-pearl text-xs font-medium truncate">{p.name}</p>
                  <p className="text-gold text-xs mt-1">${p.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
