import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Icon from '../ui/Icon'

export default function OfflineQueueBar({ offline, queueLength, onToggleOffline, onSync }) {
  return (
    <div className={`flex flex-wrap items-center gap-gutter-sm border-2 px-gutter-md py-gutter-sm ${offline ? 'border-error bg-surface' : 'border-outline bg-surface-container'}`}>
      <Icon name={offline ? 'cloud_off' : 'cloud_done'} className={offline ? 'text-error' : 'text-primary'} />
      <span className="font-mono text-label-md uppercase text-on-surface">{offline ? 'OFFLINE — KEJADIAN DISIMPAN LOKAL' : 'ONLINE — TERSINKRON'}</span>
      <Badge variant={queueLength ? 'error' : 'muted'}>{queueLength} ANTREAN</Badge>
      <div className="ml-auto flex gap-gutter-xs">
        {!offline && queueLength > 0 && <Button size="sm" onClick={onSync}>SINKRONKAN</Button>}
        <Button size="sm" variant="secondary" onClick={onToggleOffline}>{offline ? 'KEMBALI ONLINE' : 'SIMULASI OFFLINE'}</Button>
      </div>
    </div>
  )
}