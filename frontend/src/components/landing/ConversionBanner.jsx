import Button from '../ui/Button'

export default function ConversionBanner() {
  return (
    <section className="bg-primary text-on-primary border-b-2 border-obsidian">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-primary">SIAP TURUN KE LAPANGAN?</h2>
          <p className="font-body text-body-lg text-on-primary">Masuk ke portal untuk melihat jadwal GOR kosong dan tantangan sparring di kotamu.</p>
        </div>
        <Button to="/auth" variant="dark" size="lg" className="shrink-0 px-gutter-xl">MASUK KE PORTAL SEKARANG</Button>
      </div>
    </section>
  )
}