# Adaptive Travel Guide

[English](README.md) | **Українська**

Вебзастосунок, який рекомендує місця для подорожі відповідно до інтересів користувача. Він порівнює профіль мандрівника з описами місць за допомогою семантичного пошуку, а потім допомагає скласти план подорожі з маршрутом на карті.

**[Відкрити сайт](https://adaptive-travel-guide.vercel.app)**

> Бекенд працює на безкоштовному тарифі й «засинає» без відвідувачів, тому перший запит може тривати до хвилини.

![Головна сторінка](frontend/src/assets/Screen_home.webp)

| Рекомендації                                                     | План подорожі                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![Персональні рекомендації](frontend/src/assets/Screen_rec.webp) | ![План подорожі з маршрутом](frontend/src/assets/Screen_plan.webp) |

## Основні можливості

- Персональні рекомендації місць за інтересами та стилем подорожі
- Плани подорожей із датами та обраними місцями
- Автомобільний маршрут між місцями на інтерактивній карті
- Актуальна погода та курс валют для місця призначення
- Реєстрація та вхід через email або Google
- Українська та англійська мови, світла й темна теми

## Стек технологій

- **Бекенд:** Python 3.12, Django 6, Django REST Framework, PostgreSQL (Neon), pgvector
- **Рекомендації:** Sentence Transformers (`paraphrase-multilingual-MiniLM-L12-v2`)
- **Фронтенд:** React 19, TypeScript, Vite, Tailwind CSS 4, React Leaflet
- **Локалізація:** react-i18next, django-modeltranslation
- **Автентифікація:** JWT у cookies, Google OAuth
- **Зовнішні сервіси:** OSRM (маршрути), OpenWeather, API курсів валют
- **Документація API:** drf-spectacular (OpenAPI 3.0, Swagger UI)
- **Розгортання:** Docker, Render (бекенд), Vercel (фронтенд)

## Як працюють рекомендації

1. Опис кожного місця перетворюється на вектор із 384 чисел і зберігається в PostgreSQL.
2. Обрані інтереси та текстові побажання користувача перетворюються на такий самий вектор.
3. pgvector сортує місця обраного міста за косинусною відстанню до вектора користувача, і застосунок показує найближчі.
4. Якщо достатньо схожих місць мало, список доповнюється наступними за близькістю.
5. Якщо користувач ще не має вектора, першими йдуть місця з обраних категорій.

**Примітка:** на проді генерацію векторів вимкнено через обмеження пам'яті хостингу (512 МБ). Вектори обчислюються локально й записуються в базу даних, а прод використовує вже готові. Щоб працювало все, включно з генерацією векторів, запустіть проєкт локально.

## Встановлення та запуск

### Вимоги

- PostgreSQL із розширенням [pgvector](https://github.com/pgvector/pgvector) або база даних [Neon](https://neon.tech)
- Docker і Docker Compose **або** Python 3.12+ і Node.js 20.19+

### 1. Клонуйте репозиторій

```bash
git clone https://github.com/olyflower/adaptive-travel-guide
cd adaptive-travel-guide
```

### 2. Підготуйте базу даних

Виконайте один раз у своїй базі:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

### 3. Налаштуйте змінні оточення

Створіть файли `backend/.env` і `frontend/.env` на основі `.env.example` у тих самих папках і впишіть свої значення.

Docker Compose не запускає базу даних. Якщо PostgreSQL працює на вашому комп'ютері, `DB_HOST=localhost` не спрацює з контейнера: використайте базу Neon або адресу свого комп'ютера.

### 4а. Запуск через Docker

```bash
docker compose up --build
```

Міграції застосовуються автоматично. Створіть адміністратора в другому терміналі:

```bash
docker compose exec backend python manage.py createsuperuser
```

### 4б. Запуск без Docker

Бекенд:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8000
```

Фронтенд, у другому терміналі з кореня проєкту:

```bash
cd frontend
npm install
npm run dev
```

### Локальні адреси

- Сайт: http://localhost:5173
- API: http://localhost:8000
- Документація API: http://localhost:8000/api/docs/
- Адмін-панель: http://localhost:8000/admin/ (шлях можна змінити через `ADMIN_PATH` у `backend/.env`)

У новій базі немає місць. Додайте міста, категорії та місця в адмін-панелі.

## Ліцензія

[MIT](LICENSE)
