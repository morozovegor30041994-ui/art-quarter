import { ADDRESS, HOURS, MAP_WIDGET, PHONE, PHONE_HREF, ROUTE, SOCIALS } from '../data'
import { Button, Eyebrow, Magnetic, Reveal, SplitLines } from './ui'

export default function Contacts({ onBook }) {
  return (
    <section id="contacts" className="contacts section">
      <div className="container">
        <div className="contacts__grid">
          <div className="contacts__info">
            <Eyebrow>Контакты</Eyebrow>
            <SplitLines className="h2" lines={['Ждём вас', <em key="e">в Арт Квартале</em>]} />
            <dl className="clist">
              <Reveal className="clist__row">
                <dt>Адрес</dt>
                <dd>{ADDRESS}</dd>
              </Reveal>
              <Reveal className="clist__row" delay={0.08}>
                <dt>Часы</dt>
                <dd>{HOURS}</dd>
              </Reveal>
              <Reveal className="clist__row" delay={0.16}>
                <dt>Телефон</dt>
                <dd>
                  <a href={PHONE_HREF} className="ulink">
                    {PHONE}
                  </a>
                </dd>
              </Reveal>
              <Reveal className="clist__row" delay={0.24}>
                <dt>Соцсети</dt>
                <dd className="clist__socials">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="ulink">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </Reveal>
            </dl>
            <Reveal className="contacts__actions" delay={0.3}>
              <Magnetic>
                <Button onClick={() => onBook()}>Записаться</Button>
              </Magnetic>
              <Button variant="ghost" href={ROUTE}>
                Построить маршрут
              </Button>
            </Reveal>
          </div>
          <Reveal className="contacts__map" y={60}>
            <iframe title="Карта: Арт Квартал" src={MAP_WIDGET} loading="lazy" allowFullScreen />
            <span className="contacts__pin">
              <i />
              ул. Гагарина, 1А
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
