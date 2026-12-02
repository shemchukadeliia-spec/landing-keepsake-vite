# Keepsake — landing page (Vite + Pug + SCSS)

Лабораторна робота 9. Лендінг **Keepsake** з лабораторної 7 (завдання 4), зібраний через Vite: розмітка
генерується з Pug, стилі написані на модульному SCSS, CSS обробляє PostCSS (Autoprefixer + Browserslist),
зображення подаються в AVIF/WebP/JPEG, якість коду перевіряють Prettier, Stylelint, husky та lint-staged.

**Демо:** https://shemchukadeliia-spec.github.io/landing-keepsake-vite/

## Вимоги та команди

Node.js LTS 20.19+ або 22+, npm.

| Команда           | Що робить                                                                |
| ----------------- | ------------------------------------------------------------------------ |
| `npm install`     | встановлює залежності за `package-lock.json` і git-хуки husky            |
| `npm run dev`     | dev-сервер Vite з HMR (`http://localhost:5173`)                          |
| `npm run build`   | продакшн-збірка в `dist/`                                                |
| `npm run preview` | перегляд зібраного `dist/`                                               |
| `npm run images`  | генерує AVIF, WebP і JPEG у двох ширинах з `images-src/` (sharp)         |
| `npm run format`  | форматує код Prettier, зокрема `.pug`                                    |
| `npm run lint`    | `lint:styles` (Stylelint для `src/**/*.scss`) + `lint:format` (Prettier) |

## Структура

```
landing-keepsake-vite/
├── .github/workflows/deploy.yml   # npm ci → lint → build → GitHub Pages
├── .husky/pre-commit              # npx lint-staged
├── images-src/                    # вихідні зображення для npm run images
├── scripts/optimize-images.js     # конвертація через sharp
├── src/
│   ├── assets/images/             # AVIF / WebP / JPEG (work: 400w і 800w, post: 96w і 150w)
│   ├── components/                # header.pug, footer.pug
│   │   └── sections/              # hero, works, cta, services, stats, clients, journal
│   ├── data/                      # масиви обʼєктів: меню, роботи, послуги, статистика, журнал, футер
│   ├── includes/fonts.pug         # підключення Google Fonts
│   ├── layouts/main.pug           # базовий макет: block meta / title / styles / content / scripts
│   ├── mixins/                    # btn, icon, picture, work-card, section-title, social-list
│   ├── pages/index.pug            # сторінка (extends layout)
│   ├── styles/
│   │   ├── abstracts/             # токени, mq(), rem(), міксини; _index.scss з @forward
│   │   ├── base/                  # reset, :root-змінні, helpers
│   │   ├── layout/                # container, section, header, footer
│   │   ├── components/            # один БЕМ-блок — один файл
│   │   └── main.scss              # єдина точка входу
│   └── main.js                    # синхронізує aria-expanded бургера
├── .browserslistrc  .prettierrc  .prettierignore  .stylelintrc.json
└── postcss.config.js  vite.config.js  package.json  package-lock.json
```

### Pug

- `layouts/main.pug` задає блоки `meta`, `title`, `styles`, `content` і `scripts`. Одразу після `doctype`
  він підключає дані й міксини.
- `pages/index.pug` наслідує макет. `block append meta` додає теги Open Graph, а `block prepend styles`
  підключає шрифти перед `main.scss`.
- Header, footer і кожна секція лежать в окремих файлах і підключаються через `include`.
- Повторюваний вміст зберігається в `src/data/` і виводиться через `each`. Радіокнопки й чипси фільтра
  генеруються з масиву категорій.
- Міксини: `+btn` (приймає `block` і `&attributes`), `+icon(name)` (`case`/`when`), `+picture({...})`
  (AVIF → WebP → JPEG, `if`/`else` для `loading="lazy"` або `fetchpriority="high"`), `+work-card(work)`,
  `+section-title`, `+social-list`.
- Мобільне меню працює на Popover API: `<button popovertarget>` відкриває і закриває його без JavaScript.
  `main.js` лише оновлює `aria-expanded` і закриває меню після переходу за посиланням.

### SCSS

- Модулі підключаються тільки через `@use` / `@forward`. Кожна папка має `_index.scss`, усі партіали
  починаються з `_`.
- Кольори зберігаються в map `$colors`. У `base/_root.scss` вони через `@each` стають CSS-змінними
  (`--color-accent` тощо), а компоненти використовують `var(...)`.
- `@include mq(md)` — mobile-first медіазапит із брейкпоінтами з map (`sass:map`). Окремих `@media`
  у компонентах немає.
- Функція `rem()` написана на `sass:math`. Міксини `flex-center($direction: row, $gap: 0)`,
  `visually-hidden` і `focus-ring($color, $offset)` мають параметри за замовчуванням.
- Класи за БЕМ через `&__element` і `&--modifier`, вкладеність не глибша за 3 рівні, без ID і
  `!important`. Вендорні префікси додає Autoprefixer.

## Інструменти

| Інструмент                                   | Роль                                                       |
| -------------------------------------------- | ---------------------------------------------------------- |
| Vite + Vituum + `@vituum/vite-plugin-pug`    | dev-сервер, збірка, обробка шляхів у HTML і CSS, хешування |
| Sass                                         | препроцесор CSS                                            |
| PostCSS + Autoprefixer                       | вендорні префікси за `.browserslistrc`                     |
| Вбудований мініфікатор Vite                  | мініфікує CSS під час `vite build`                         |
| sharp                                        | конвертація зображень в AVIF, WebP і JPEG                  |
| Prettier + `@prettier/plugin-pug`            | форматування                                               |
| Stylelint + `stylelint-config-standard-scss` | перевірка SCSS, БЕМ-патерн класів                          |
| husky + lint-staged                          | pre-commit-перевірка staged-файлів                         |
| GitHub Actions                               | деплой на GitHub Pages                                     |

## Цільові браузери

`.browserslistrc`: останні 2 версії Chrome, Firefox, Edge, Safari, iOS Safari, `not dead`.
Перевірити список можна командами `npx browserslist` і `npx autoprefixer --info`.

## Розміри: до / після

**Зображення** (`npm run images`, найбільша ширина кожного файлу):

| Формат       | 9 робіт + 4 прев'ю журналу |
| ------------ | -------------------------- |
| Джерела      | 97.2 KB                    |
| JPEG mozjpeg | 68.0 KB                    |
| WebP         | 36.8 KB                    |
| AVIF         | 29.7 KB                    |

**CSS:**

| Варіант                                   | Розмір                  |
| ----------------------------------------- | ----------------------- |
| Скомпільований SCSS без мініфікації       | 22.6 KB                 |
| `dist/assets/*.css` після `npm run build` | заповнити з виводу Vite |
