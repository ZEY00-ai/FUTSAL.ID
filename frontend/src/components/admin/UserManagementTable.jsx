import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { formatDateShort } from '../../utils/format'

const ROLE = { player: 'PEMAIN', gor_owner: 'OWNER GOR', gor_cashier: 'KASIR GOR' }

export default function UserManagementTable({ users, query, onQuery, role, onRole, onStatus }) {
  return (
    <div className="flex flex-col gap-gutter-md">
      <Card variant="plain" className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-gutter-md items-end">
        <Input id="u-q" label="Cari nama / nomor" placeholder="Raka / 62812…" value={query} onChange={(e) => onQuery(e.target.value)} />
        <div role="group" aria-label="Filter peran" className="flex flex-wrap gap-gutter-xs">
          {[['', 'SEMUA'], ['player', 'PEMAIN'], ['gor_owner', 'OWNER'], ['gor_cashier', 'KASIR']].map(([v, l]) => (
            <button key={l} type="button" aria-pressed={role === v} onClick={() => onRole(v)} className={`border-2 px-gutter-md py-gutter-sm font-mono text-label-sm uppercase ${role === v ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>{l}</button>
          ))}
        </div>
      </Card>
      <Card variant="plain" padding="none">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead><tr className="font-mono text-label-sm text-on-surface-variant uppercase border-b-2 border-outline">{['Pengguna', 'Peran', 'Kota', 'Bergabung', 'Status', ''].map((h) => <th key={h} className="px-gutter-md py-gutter-sm font-normal">{h}</th>)}</tr></thead>
            <tbody>
              {users.length === 0 && <tr><td colSpan={6} className="p-gutter-lg font-body text-body-md text-on-surface-variant">Tidak ada pengguna yang cocok.</td></tr>}
              {users.map((u) => (
                <tr key={u.id} className="border-t border-outline">
                  <td className="px-gutter-md py-gutter-sm"><span className="block font-body text-body-md text-on-surface">{u.name}</span><span className="font-mono text-label-sm text-on-surface-variant">{u.phone}</span></td>
                  <td className="px-gutter-md py-gutter-sm font-mono text-label-sm uppercase text-on-surface">{ROLE[u.role]}</td>
                  <td className="px-gutter-md py-gutter-sm font-mono text-label-sm text-on-surface-variant">{u.city}</td>
                  <td className="px-gutter-md py-gutter-sm font-mono text-label-sm text-on-surface-variant tabular-nums">{formatDateShort(u.joined)}</td>
                  <td className="px-gutter-md py-gutter-sm"><Badge variant={u.status === 'aktif' ? 'lime' : 'error'}>{u.status === 'aktif' ? 'AKTIF' : 'DIBLOKIR'}</Badge></td>
                  <td className="px-gutter-md py-gutter-sm text-right"><Button size="sm" variant={u.status === 'aktif' ? 'outlineDanger' : 'primary'} onClick={() => onStatus(u.id, u.status === 'aktif' ? 'diblokir' : 'aktif')}>{u.status === 'aktif' ? 'BLOKIR' : 'AKTIFKAN'}</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}