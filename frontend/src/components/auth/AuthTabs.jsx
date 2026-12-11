import Tabs from '../ui/Tabs'

const tabs = [
  { id: 'masuk', label: '[ MASUK ]' },
  { id: 'daftar', label: '[ DAFTAR BARU ]' },
]

export default function AuthTabs({ value, onChange }) {
  return <Tabs tabs={tabs} value={value} onChange={onChange} label="Mode autentikasi" />
}