# Mint Dental Studio — концепт-сайт

Повноцінний проєкт на Vite + React + Framer Motion + Tailwind CSS v4.
Це вже не артефакт у чаті, а звичайний локальний проєкт — фото тут
підвантажуються напряму з інтернету (Unsplash), без обмежень пісочниці.

## Запуск

```bash
npm install
npm run dev
```

Відкриється адреса на кшталт `http://localhost:5173` — сайт запуститься
у вашому звичайному браузері, з усіма анімаціями Framer Motion і фото.

Для production-збірки:

```bash
npm run build
npm run preview
```

## Структура проєкту

```
src/
  App.jsx              — збирає всі секції докупи
  data.js               — весь контент і URL-адреси фото в одному місці
  hooks.js               — допоміжний хук для лічильників, що анімуються
  index.css              — дизайн-токени, шрифти, глобальні стилі
  sections/               — кожна секція сайту окремим файлом
    Preloader.jsx
    Navbar.jsx
    Hero.jsx
    Ticker.jsx
    Manifesto.jsx
    StudioGallery.jsx
    DoctorSpotlight.jsx
    Treatments.jsx
    SmileSlider.jsx
    Technology.jsx
    Journey.jsx
    Testimonials.jsx
    Pricing.jsx
    FAQ.jsx
    BookingWidget.jsx
    Footer.jsx
```

## Про фотографії

Усі фото — реальні, безкоштовно ліцензовані знімки з Unsplash (Unsplash
License: можна вільно використовувати, зокрема комерційно, без атрибуції).
Це **не** фотографії реальної клініки Mint Dental — я не мав права
брати їх напряму з чужого сайту навіть для приватного проєкту.

Якщо у вас є власні ліцензовані фото клініки (ваші власні знімки або
фото, на які клініка дала вам дозвіл), замінити їх дуже просто:
відкрийте `src/data.js` і підставте свої URL або локальні шляхи
(наприклад, `/images/interior-1.jpg`, якщо покладете файли в папку
`public/images/`) замість посилань на `images.unsplash.com`.

## Що використано

- **React 18** + **Vite 5** — збірка та dev-сервер
- **Framer Motion** — усі анімації: scroll-reveal, kinetic-текст у hero,
  паралакс, drag-компоненти, переходи FAQ/каруселі
- **Tailwind CSS v4** — базова розкладка (flex/grid/spacing)
- **lucide-react** — іконки

## Примітка

Це концепт-дизайн для портфоліо: контент, ціни, ім'я лікаря та адреса —
вигадані. Перед реальним використанням замініть їх на справжні дані
клініки.
"# mint-dental" 
