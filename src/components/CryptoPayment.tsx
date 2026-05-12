import { useState } from 'react'
import { X, Copy, Check } from 'lucide-react'
import { useLang } from '@/lib/i18n'

const WALLETS = [
  {
    coin: 'Bitcoin',
    symbol: 'BTC',
    address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7Divf6R',
    color: '#f7931a',
    icon: '₿',
  },
  {
    coin: 'Ethereum',
    symbol: 'ETH',
    address: '0x742d35Cc6634C0532925a3b8D4C9C0a2B5F1A2e3',
    color: '#627eea',
    icon: 'Ξ',
  },
  {
    coin: 'USDT (TRC-20)',
    symbol: 'USDT',
    address: 'TQnBmzqmU9kDT1CRW5fMK3pWuKFJxQKmcR',
    color: '#26a17b',
    icon: '₮',
  },
]

const APPROX_RATES: Record<string, number> = {
  BTC: 65000,
  ETH: 3200,
  USDT: 1,
}

export function CryptoPayment({
  total,
  onClose,
}: {
  total: number
  onClose: () => void
}) {
  const { t } = useLang()
  const [selected, setSelected] = useState(WALLETS[0])
  const [copied, setCopied] = useState(false)

  const cryptoAmount = (total / APPROX_RATES[selected.symbol]).toFixed(
    selected.symbol === 'USDT' ? 2 : 6
  )

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selected.address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-obsidian/90 backdrop-blur-md" onClick={onClose} />
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="bg-onyx border border-smoke rounded-sm w-full max-w-md shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-smoke">
            <h2 className="font-serif text-lg text-pearl" style={{ fontFamily: 'var(--font-serif)' }}>
              {t('cryptoPayment')}
            </h2>
            <button onClick={onClose} className="text-muted hover:text-gold transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Amount */}
            <div className="text-center py-4 bg-charcoal rounded-sm border border-smoke">
              <p className="text-xs text-muted tracking-widest uppercase mb-1">{t('total')}</p>
              <p className="text-3xl font-semibold text-gold">${total.toLocaleString()}</p>
              <p className="text-sm text-pearl/60 mt-1">
                ≈ {cryptoAmount} {selected.symbol}
              </p>
            </div>

            {/* Coin selector */}
            <div className="flex gap-2">
              {WALLETS.map((w) => (
                <button
                  key={w.symbol}
                  onClick={() => setSelected(w)}
                  className={`flex-1 py-2.5 px-3 rounded-sm border text-xs font-semibold tracking-wider transition-all ${
                    selected.symbol === w.symbol
                      ? 'border-gold text-gold bg-gold/10'
                      : 'border-smoke text-muted hover:border-smoke hover:text-pearl/70'
                  }`}
                >
                  <span className="block text-base mb-0.5">{w.icon}</span>
                  {w.symbol}
                </button>
              ))}
            </div>

            {/* QR placeholder */}
            <div className="flex items-center justify-center">
              <div
                className="w-32 h-32 border-2 flex items-center justify-center rounded-sm"
                style={{ borderColor: selected.color }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-1">{selected.icon}</div>
                  <p className="text-[9px] text-muted tracking-wider">QR CODE</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <p className="text-xs text-muted tracking-widest uppercase mb-2">
                {selected.coin} {t('scanQR')}
              </p>
              <div className="flex items-center gap-2 bg-charcoal border border-smoke rounded-sm p-3">
                <code className="text-[11px] text-pearl/80 flex-1 break-all leading-relaxed">
                  {selected.address}
                </code>
                <button
                  onClick={handleCopy}
                  className="flex-shrink-0 text-muted hover:text-gold transition-colors"
                  title={t('copyAddress')}
                >
                  {copied ? <Check size={16} className="text-gold" /> : <Copy size={16} />}
                </button>
              </div>
              {copied && (
                <p className="text-xs text-gold mt-1.5 tracking-wider">{t('copied')}</p>
              )}
            </div>

            <div className="gold-divider" />

            <p className="text-xs text-muted leading-relaxed text-center">
              {t('cryptoNote')}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
