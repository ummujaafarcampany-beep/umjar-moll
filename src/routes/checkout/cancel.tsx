import { Link, createFileRoute } from '@tanstack/react-router'
import { useLang } from '@/lib/i18n'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  const { t } = useLang()

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="luxury-card rounded-sm p-12 text-center max-w-md w-full">
        <div className="text-5xl mb-6 text-muted">◇</div>
        <h1
          className="text-2xl md:text-3xl font-bold text-pearl mb-4"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {t('paymentCancelled')}
        </h1>
        <div className="gold-divider my-6" />
        <p className="text-pearl/60 mb-10 leading-relaxed">{t('noCost')}</p>
        <Link to="/" className="btn-ghost-gold inline-block px-10 py-3.5 rounded-sm text-xs tracking-[0.2em]">
          {t('backHome')}
        </Link>
      </div>
    </div>
  )
}
