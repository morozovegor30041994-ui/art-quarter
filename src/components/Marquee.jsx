const WORDS = ['Стрижка', 'Борода', 'Опасное лезвие', 'Тонирование', 'Отец + Сын', 'Горячий воск']

export default function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k}>
            {row.map((w, i) => (
              <span key={i} className={i % 2 ? 'is-outline' : ''}>
                {w}
                <svg viewBox="0 0 20 20">
                  <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
