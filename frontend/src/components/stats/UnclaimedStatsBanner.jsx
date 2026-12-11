import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

export default function UnclaimedStatsBanner({ rows, claimed, claiming, onClaim }) {
  if (!rows.length) return null
  const sum = (k) => rows.reduce((a, r) => a + r[k], 0)
  if (claimed) {
    return (
      <Card variant="plain" padding="md" className="flex items-center gap-gutter-sm">
        <Badge variant="lime">TERKLAIM</Badge>
        <span className="font-body text-body-md text-on-surface-variant">{sum('goals')} gol, {sum('assists')} assist dari {rows.length} sesi mabar sudah masuk profilmu.</span>
      </Card>
    )
  }
  return (
    <Card variant="red" padding="lg" className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-sm text-error uppercase">[ STATISTIK BELUM DIKLAIM ]</span>
        <h2 className="font-headline text-headline-sm uppercase text-on-surface">ADA {sum('goals')} GOL & {sum('assists')} ASSIST ATAS NOMORMU</h2>
        <p className="font-body text-body-md text-on-surface-variant">Dari {rows.map((r) => r.sessionTitle).join(' & ')}. Klaim agar masuk profil dan klasemen.</p>
      </div>
      <Button onClick={onClaim} disabled={claiming}>{claiming ? 'MENGKLAIM…' : 'KLAIM SEKARANG'}</Button>
    </Card>
  )
}