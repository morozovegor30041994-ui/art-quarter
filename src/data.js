export const PHONE = '+7 (977) 570-80-70'
export const PHONE_HREF = 'tel:+79775708070'
export const ADDRESS = 'Коломна, ул. Гагарина, 1А'
export const HOURS = 'Ежедневно 10:00 – 20:00'
export const WHATSAPP = 'https://wa.me/79775708070'
export const TELEGRAM = 'https://t.me/+79775708070'
export const VK = 'https://vk.com/club226288387'
export const ROUTE = 'https://yandex.ru/maps/?text=' + encodeURIComponent('Коломна, улица Гагарина, 1А')
export const MAP_WIDGET =
  'https://yandex.ru/map-widget/v1/?text=' + encodeURIComponent('Коломна, улица Гагарина, 1А') + '&z=16'

export const SOCIALS = [
  { label: 'WhatsApp', href: WHATSAPP },
  { label: 'Telegram', href: TELEGRAM },
  { label: 'ВКонтакте', href: VK },
]

export const NAV = [
  ['#services', 'Услуги'],
  ['#about', 'О нас'],
  ['#ritual', 'Ритуал'],
  ['#gallery', 'Галерея'],
  ['#contacts', 'Контакты'],
]

export const CATEGORIES = [
  {
    id: 'hair',
    title: 'Стрижки',
    image: 'hair',
    items: [
      { name: 'Мужская стрижка', desc: 'Классика или тренд — форма под черты лица и ваш образ жизни', price: '1 400 ₽' },
      { name: 'Детская стрижка', desc: 'Аккуратно, спокойно и с вниманием к маленькому гостю', price: '1 300 ₽' },
      { name: 'Стрижка «Отец + Сын»', desc: 'Совместный визит — традиция, которая объединяет', price: '2 500 ₽' },
      { name: 'Бритьё головы опасным лезвием', desc: 'Идеально гладкий результат и чистая линия', price: '1 400 ₽' },
      { name: 'Тонирование волос', desc: 'Деликатная маскировка седины, естественный оттенок', price: '1 000 ₽' },
    ],
  },
  {
    id: 'beard',
    title: 'Борода',
    image: 'beard',
    items: [
      { name: 'Оформление бороды триммером', desc: 'Форма, длина и симметрия — быстро и точно', price: '1 100 ₽' },
      { name: 'Оформление бороды опасным лезвием', desc: 'Графичные контуры, которые держатся дольше', price: '1 200 ₽' },
      { name: 'Бритьё опасным лезвием', desc: 'Классическое бритьё — ритуал, а не процедура', price: '1 300 ₽' },
      { name: 'Тонирование бороды', desc: 'Ровный цвет и плотность без эффекта «краски»', price: '900 ₽' },
    ],
  },
  {
    id: 'combo',
    title: 'Комплекс',
    image: 'combo',
    items: [
      { name: 'Стрижка + борода триммером', desc: 'Полное обновление образа за один визит', price: '2 300 ₽' },
      { name: 'Стрижка + борода опасным лезвием', desc: 'Максимальная чёткость линий и контуров', price: '2 400 ₽' },
      { name: 'Стрижка + бритьё опасным лезвием', desc: 'Свежая стрижка и безупречно гладкое лицо', price: '2 500 ₽' },
    ],
  },
  {
    id: 'promo',
    title: 'Акции',
    image: 'promo',
    items: [
      { name: 'Первое посещение', desc: 'Скидка для новых гостей барбершопа', price: '−200 ₽' },
      { name: 'Горячий воск', desc: 'Удаление волос в носу и ушах — комплимент от мастера', price: 'Бесплатно' },
    ],
  },
]

export const ALL_SERVICES = CATEGORIES.filter((c) => c.id !== 'promo').flatMap((c) =>
  c.items.map((i) => ({ group: c.title, name: i.name, price: i.price })),
)

export const RITUAL = [
  {
    n: '01',
    title: 'Консультация',
    text: 'Знакомимся, обсуждаем ваш стиль, ритм жизни и пожелания. Подбираем форму, которая подчеркнёт черты лица.',
    image: 'r1',
  },
  {
    n: '02',
    title: 'Стрижка',
    text: 'Ножницы и машинка в руках мастера. Чистые переходы, выверенная геометрия и внимание к каждой детали.',
    image: 'r2',
  },
  {
    n: '03',
    title: 'Опасное лезвие',
    text: 'Классическая техника для идеальных контуров бороды и безупречно гладкого бритья.',
    image: 'r3',
  },
  {
    n: '04',
    title: 'Финальный штрих',
    text: 'Укладка, горячий воск в подарок и рекомендации по уходу — чтобы образ держался до следующего визита.',
    image: 'r4',
  },
]
