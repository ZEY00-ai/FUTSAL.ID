import { useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { uploadPaymentProof } from '../../services/mabarService'
import { useMabarStore } from '../../store/useMabarStore'
import { formatRupiah } from '../../utils/format'

const MAX_MB = 5

export default function PaymentProofModal({ open, onClose, session, participant }) {
  const submitProof = useMabarStore((s) => s.submitProof)
  const setPaid = useMabarStore((s) => s.setPaid)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!session || !participant) return null
  const info = session.paymentInfo

  const pick = (e) => {
    const f = e.target.files?.[0]
    setError('')
    if (!f) return setFile(null)
    if (!f.type.startsWith('image/')) return setError('Hanya file gambar (JPG/PNG).')
    if (f.size > MAX_MB * 1024 * 1024) return setError(`Ukuran maksimal ${MAX_MB} MB.`)
    setFile(f)
  }

  const send = async () => {
    if (!file) return setError('Pilih foto bukti transfer dulu.')
    setBusy(true)
    const res = await uploadPaymentProof(file)
    submitProof(session.shortCode, participant.id, res.proofName)
    setPaid(session.shortCode, participant.id, false) // menunggu verifikasi host
    setBusy(false)
    setFile(null)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} eyebrow="[ PATUNGAN MABAR ]" title="UNGGAH BUKTI TRANSFER"
      footer={<><Button variant="secondary" onClick={onClose}>BATAL</Button><Button onClick={send} disabled={busy}>{busy ? 'MENGIRIM…' : 'KIRIM BUKTI'}</Button></>}>
      <div className="border-2 border-outline bg-surface p-gutter-md flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">TRANSFER KE</span>
        <span className="font-mono text-mono-md text-primary tabular-nums">{info.bank} {info.accountNumber}</span>
        <span className="font-body text-body-md text-on-surface">a.n. {info.accountName}</span>
        <span className="font-mono text-mono-sm text-on-surface tabular-nums">NOMINAL {formatRupiah(session.pricePerPerson)}</span>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="proof-file" className="font-mono text-label-md text-on-surface-variant uppercase">Foto bukti transfer</label>
        <input id="proof-file" type="file" accept="image/*" onChange={pick}
          className="w-full bg-surface border-2 border-outline p-gutter-sm font-body text-body-md text-on-surface file:mr-gutter-md file:border-2 file:border-obsidian file:bg-primary file:text-on-primary file:px-gutter-md file:py-gutter-xs file:font-mono file:text-label-md file:uppercase" />
        {file && <span className="font-mono text-label-sm text-primary">{file.name}</span>}
        {error && <span role="alert" className="font-mono text-label-sm text-error uppercase">{error}</span>}
      </div>
    </Modal>
  )
}