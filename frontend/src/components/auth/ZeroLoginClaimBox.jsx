import Icon from '../ui/Icon'
import { countClaimTokens } from '../../store/useMabarStore'

export default function ZeroLoginClaimBox() {
  const found = countClaimTokens()
  return (
    <aside className="bg-surface-container border-2 border-primary p-gutter-md flex flex-col gap-gutter-sm brutal-shadow-lime">
      <div className="flex items-center gap-gutter-sm">
        <Icon name="bolt" className="text-primary text-title-md" />
        <span className="font-mono text-label-md text-primary uppercase">KLAIM STATISTIK MABAR</span>
      </div>
      <p className="font-body text-body-md text-on-surface-variant">
        <strong className="text-on-surface">PERNAH IKUT MABAR TANPA LOGIN?</strong> Daftar pakai nomor WhatsApp yang sama untuk
        otomatis menarik riwayat Gol, Assist &amp; Save lamamu ke Klasemen Kota.
      </p>
      {found > 0 && (
        <span className="font-mono text-label-sm text-primary uppercase border-t-2 border-outline pt-gutter-sm">
          ● {found} SESI MABAR TERDETEKSI DI PERANGKAT INI
        </span>
      )}
    </aside>
  )
}