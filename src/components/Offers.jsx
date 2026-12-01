import { Button, Eyebrow, Reveal, SplitLines } from './ui'

const OFFERS = [
  { big: '−200 ₽', title: 'Первое посещение', text: 'Скидка для всех, кто приходит к нам впервые. Просто скажите мастеру при записи.' },
  { big: '0 ₽', title: 'Горячий воск', text: 'Удаление волос в носу и ушах горячим воском — бесплатно, как комплимент к визиту.' },
]

function spot(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Offers({ onBook }) {
  return (
    <section id="offers" className="offers section">
      <div className="container">
        <div className="section__head">
          <div>
            <Eyebrow>Привилегии</Eyebrow>
            <SplitLines className="h2" lines={['Приятные', <em key="e">бонусы</em>]} />
          </div>
        </div>
        <div className="offers__grid">
          {OFFERS.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.12} className="ocard" onPointerMove={spot}>
              <span className="ocard__big">{o.big}</span>
              <div className="ocard__body">
                <h3 className="h3">{o.title}</h3>
                <p>{o.text}</p>
                <Button variant="ghost" small onClick={() => onBook()}>
                  Воспользоваться
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
