import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function AssistPickerModal({ open, onClose, scorer, players, onPick }) {
  if (!scorer) return null
  const options = players.filter((p) => p.id !== scorer.id)
  return (
    <Modal open={open} onClose={onClose} eyebrow="[ GOL! ]" title={`SIAPA YANG ASSIST ${scorer.name.toUpperCase()}?`}
      footer={<Button variant="secondary" onClick={() => onPick(null)}>TANPA ASSIST</Button>}>
      <div className="grid grid-cols-1 gap-gutter-xs">
        {options.map((p) => (
          <button key={p.id} type="button" onClick={() => onPick(p.id)}
            className="flex items-center justify-between border-2 border-outline bg-surface px-gutter-md py-gutter-sm hover:border-primary hover:bg-surface-container-high">
            <span className="font-body text-body-md text-on-surface">{p.name}</span>
            <span className="font-mono text-label-sm text-on-surface-variant">{p.position} • A {p.assists}</span>
          </button>
        ))}
      </div>
    </Modal>
  )
}