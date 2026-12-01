import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ALL_SERVICES, PHONE, PHONE_HREF, TELEGRAM, WHATSAPP } from '../data'
import { lockScroll } from '../scroll'
import { EASE } from './ui'

const SLOTS = Array.from({ length: 10 }, (_, i) => `${String(10 + i).padStart(2, '0')}:00`)

function formatPhone(raw) {
  let d = raw.replace(/\D/g, '')
  if (d.startsWith('8')) d = '7' + d.slice(1)
  if (!d.startsWith('7')) d = '7' + d
  d = d.slice(0, 11)
  const p = d.slice(1)
  let out = '+7'
  if (p.length) out += ' (' + p.slice(0, 3)
  if (p.length >= 3) out += ')'
  if (p.length > 3) out += ' ' + p.slice(3, 6)
  if (p.length > 6) out += '-' + p.slice(6, 8)
  if (p.length > 8) out += '-' + p.slice(8, 10)
  return out
}

const today = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export default function BookingModal({ initialService, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', service: initialService || '', date: today(), time: '', comment: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const groups = useMemo(() => [...new Set(ALL_SERVICES.map((s) => s.group))], [])

  useEffect(() => {
    lockScroll(true)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const set = (k) => (e) => {
    const v = k === 'phone' ? formatPhone(e.target.value) : e.target.value
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Укажите имя'
    if (form.phone.replace(/\D/g, '').length !== 11) er.phone = 'Введите номер полностью'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const message = () => {
    const date = form.date ? new Date(form.date + 'T00:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : ''
    return [
      'Здравствуйте! Хочу записаться в «Арт Квартал».',
      `Имя: ${form.name.trim()}`,
      `Телефон: ${form.phone}`,
      form.service && `Услуга: ${form.service}`,
      (date || form.time) && `Когда: ${[date, form.time].filter(Boolean).join(', ')}`,
      form.comment.trim() && `Комментарий: ${form.comment.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const send = async (channel) => {
    if (!validate()) return
    const text = message()
    if (channel === 'wa') {
      window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    } else {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        /* clipboard unavailable */
      }
      window.open(TELEGRAM, '_blank', 'noopener')
    }
    setSent(channel)
  }

  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="modal__backdrop" onClick={onClose} />
      <motion.div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Онлайн-запись"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        data-lenis-prevent
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Закрыть">
          <span />
          <span />
        </button>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="ok"
              className="modal__ok"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <svg viewBox="0 0 80 80" className="modal__check">
                <motion.circle cx="40" cy="40" r="38" fill="none" stroke="currentColor" strokeWidth="1"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: EASE }} />
                <motion.path d="M25 41 l10 10 l20 -22" fill="none" stroke="currentColor" strokeWidth="1.5"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.7, ease: EASE }} />
              </svg>
              <h3 className="h3">Почти готово</h3>
              <p>
                {sent === 'wa'
                  ? 'Мы открыли WhatsApp с готовым сообщением — осталось нажать «Отправить». Администратор подтвердит время.'
                  : 'Текст заявки скопирован. Вставьте его в открывшийся чат Telegram и отправьте — администратор подтвердит время.'}
              </p>
              <p className="muted">
                Удобнее позвонить? <a href={PHONE_HREF} className="ulink">{PHONE}</a>
              </p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
                <span className="btn__fill" />
                <span className="btn__text" data-text="Вернуться на сайт">Вернуться на сайт</span>
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="bform"
              onSubmit={(e) => {
                e.preventDefault()
                send('wa')
              }}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -20 }}
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.35 } } }}
              noValidate
            >
              {[
                <div key="h" className="bform__head">
                  <span className="eyebrow"><span className="eyebrow__dash" />Онлайн-запись</span>
                  <h3 className="h2 h2--sm">Запись <em>к мастеру</em></h3>
                </div>,
                <label key="n" className={`field ${errors.name ? 'is-error' : ''}`}>
                  <input value={form.name} onChange={set('name')} placeholder=" " autoComplete="name" />
                  <span>Ваше имя</span>
                  {errors.name && <small>{errors.name}</small>}
                </label>,
                <label key="p" className={`field ${errors.phone ? 'is-error' : ''}`}>
                  <input value={form.phone} onChange={set('phone')} onFocus={() => !form.phone && setForm((f) => ({ ...f, phone: '+7' }))}
                    placeholder=" " inputMode="tel" autoComplete="tel" />
                  <span>Телефон</span>
                  {errors.phone && <small>{errors.phone}</small>}
                </label>,
                <label key="s" className="field field--select">
                  <select value={form.service} onChange={set('service')}>
                    <option value="">Выберу на месте</option>
                    {groups.map((g) => (
                      <optgroup key={g} label={g}>
                        {ALL_SERVICES.filter((s) => s.group === g).map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name} — {s.price}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <span className="is-up">Услуга</span>
                </label>,
                <label key="d" className="field">
                  <input type="date" value={form.date} min={today()} onChange={set('date')} />
                  <span className="is-up">Дата</span>
                </label>,
                <div key="t" className="slots">
                  <span className="slots__label">Удобное время</span>
                  <div className="slots__grid">
                    {SLOTS.map((t) => (
                      <button type="button" key={t} className={`slot ${form.time === t ? 'is-active' : ''}`}
                        onClick={() => setForm((f) => ({ ...f, time: f.time === t ? '' : t }))}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>,
                <label key="c" className="field">
                  <textarea rows={2} value={form.comment} onChange={set('comment')} placeholder=" " />
                  <span>Комментарий (необязательно)</span>
                </label>,
                <div key="a" className="bform__actions">
                  <button type="submit" className="btn btn--primary">
                    <span className="btn__fill" />
                    <span className="btn__text" data-text="Отправить в WhatsApp">Отправить в WhatsApp</span>
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={() => send('tg')}>
                    <span className="btn__fill" />
                    <span className="btn__text" data-text="Через Telegram">Через Telegram</span>
                  </button>
                </div>,
                <p key="f" className="bform__note">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных. Или позвоните:{' '}
                  <a href={PHONE_HREF} className="ulink">{PHONE}</a>
                </p>,
              ].map((el, i) => (
                <motion.div key={i} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
                  {el}
                </motion.div>
              ))}
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
