import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { BuyButton } from '@/components/BuyButton'
import { useLang } from '@/lib/i18n'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const { t } = useLang()

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(ellipse at center, #1a1a1a 0%, #080808 70%)`,
          }}
        />
        {/* Gold ornament lines */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="w-[600px] h-[600px] border border-gold rounded-full" />
          <div className="absolute w-[400px] h-[400px] border border-gold rounded-full" />
          <div className="absolute w-[200px] h-[200px] border border-gold rounded-full" />
        </div>

        <div className="relative z-10 text-center px-4 animate-fade-up">
          <p className="text-xs tracking-[0.5em] text-gold uppercase mb-6">✦ {t('tagline')} ✦</p>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            <span className="text-pearl block">{t('heroTitle')}</span>
            <span className="gold-shimmer block italic text-4xl md:text-6xl lg:text-7xl mt-2">
              {t('siteName')}
            </span>
          </h1>
          <p className="text-pearl/60 max-w-xl mx-auto text-base md:text-lg leading-relaxed mb-10">
            {t('heroSubtitle')}
          </p>
          <a
            href="#collection"
            className="btn-gold inline-block px-12 py-4 rounded-sm text-xs tracking-[0.2em] cursor-pointer"
          >
            {t('shopNow')}
          </a>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-obsidian to-transparent" />
      </section>

      {/* Collection */}
      <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Section title */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.5em] text-gold uppercase mb-3">✦ Exclusive ✦</p>
          <h2
            className="text-3xl md:text-4xl font-bold text-pearl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {t('featured')}
          </h2>
          <div className="gold-divider max-w-48 mx-auto mt-6" />
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-smoke py-4 overflow-hidden">
        <div className="flex gap-8 whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="text-xs tracking-[0.4em] text-gold/50 uppercase flex-shrink-0">
              ✦ Free Worldwide Shipping &nbsp;&nbsp; ✦ Authentic Luxury &nbsp;&nbsp; ✦ Secure Payment &nbsp;&nbsp; ✦ Crypto Accepted &nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product }: { product: (typeof products)[0] }) {
  const { t } = useLang()

  return (
    <div className="luxury-card rounded-sm overflow-hidden group">
      {/* Image */}
      <Link
        to="/products/$productId"
        params={{ productId: product.id.toString() }}
        className="block relative aspect-[4/3] overflow-hidden bg-charcoal"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Category */}
        <div className="absolute top-3 left-3">
          <span className="text-[9px] tracking-widest uppercase text-muted bg-obsidian/80 px-2 py-1 rounded-sm">
            {product.category}
          </span>
        </div>
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 right-3">
            <span className="luxury-badge rounded-sm">{product.badge}</span>
          </div>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/30 transition-all duration-500 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs tracking-[0.3em] uppercase text-gold border border-gold px-4 py-2">
            {t('viewDetails')}
          </span>
        </div>
      </Link>

      {/* Info */}
      <div className="p-5">
        <h3
          className="text-pearl font-medium text-base mb-1 leading-snug"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {product.name}
        </h3>
        <p className="text-muted text-xs leading-relaxed mb-4 line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-muted tracking-widest uppercase mb-0.5">{t('from')}</p>
            <p className="text-gold font-semibold text-lg">${product.price.toLocaleString()}</p>
          </div>
          <BuyButton product={product} variant="cart" />
        </div>
      </div>
    </div>
  )
}
