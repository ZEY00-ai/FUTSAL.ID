import Input from '../ui/Input'
import { SCOPES } from '../../data/mockLeaderboard'

export default function LeaderboardScopeTabs({ scope, onScope, options, scopeKey, onScopeKey }) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <div role="tablist" aria-label="Cakupan klasemen" className="grid grid-cols-3 border-2 border-outline">
        {SCOPES.map((s) => (
          <button key={s.id} type="button" role="tab" aria-selected={scope === s.id} onClick={() => onScope(s.id)}
            className={`py-gutter-sm font-mono text-label-md uppercase ${scope === s.id ? 'bg-primary text-on-primary' : 'bg-surface text-on-surface hover:bg-surface-container-high'}`}>{s.label}</button>
        ))}
      </div>
      {scope !== 'kota' && (
        <Input id="lb-scope" as="select" label={scope === 'gor' ? 'Pilih GOR' : 'Pilih Grup Mabar'} value={scopeKey} onChange={(e) => onScopeKey(e.target.value)}>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </Input>
      )}
    </div>
  )
}