# Adaptive Travel Guide

**Adaptive Travel Guide** — інтелектуальний вебзастосунок, 
що надає персоналізовані туристичні рекомендації 
на основі профілю користувача. 
Реалізований на стеку Django + React.

## Стек технологій

- **Backend**: Python, Django, Django REST Framework, PostgreSQL (Neon), pgvector
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Локалізація**: react-i18next (UA/EN)
- **Аутентифікація**: JWT, Google OAuth
- **DevOps**: Docker, Docker Compose
- **Документація API**: drf-spectacular (OpenAPI 3.0, Swagger UI)

## Встановлення та запуск
Проєкт можна запускати за допомогою Docker або локально.

### Запуск через Docker
*Попередні вимоги: встановлений Docker та Docker Compose*

- Налаштуйте змінні оточення: створіть файли .env у папках backend/ та frontend/ на основі прикладів .env.example
- Зберіть та запустіть контейнери:
```bash
	docker compose up --build
```
- Виконайте міграції та створіть адміністратора:
```bash
	docker compose exec backend python manage.py migrate
	docker compose exec backend python manage.py createsuperuser
```

### Локальне встановлення
Попередні вимоги:
- Python 3.12+
- Node.js 20+ та npm
- PostgreSQL або Neon PostgreSQL
- Git

### Клонування репозиторію

```bash
git clone https://github.com/olyflower/adaptive-travel-guide
cd adaptive-travel-guide

cd backend
python -m venv .venv

source .venv/bin/activate   # Linux / macOS
.venv\Scripts\activate      # Windows

pip install -r requirements.txt

python manage.py migrate
python manage.py runserver 8000


cd ../frontend
npm install
npm run dev
```
## Основні можливості

- Реєстрація та автентифікація користувачів (JWT, Google OAuth)
- Персоналізовані рекомендації туристичних локацій
- Створення та керування планами подорожей
- Створення автомобільного маршруту подорожі
- Інтерактивна карта локацій
- Отримання актуальних даних про погоду та валютний курс
- Підтримка української та англійської мов

## Доступ до сервісів
Після запуску застосунок доступний за адресами:

- Фронтенд: http://localhost:5173
- Бекенд: http://localhost:8000
- Адмін-панель: http://localhost:8000/<ADMIN_PATH>/ 
(шлях задається через змінну оточення `ADMIN_PATH` у `.env`)
- Документація API: http://localhost:8000/api/docs/

## Демо

Проєкт задеплоєно: 
- Фронтенд: [adaptive-travel-guide.vercel.app](https://adaptive-travel-guide.vercel.app)
- Бекенд: [adaptive-travel-guide.onrender.com](https://adaptive-travel-guide.onrender.com)

**Примітка**: через обмеження пам'яті хостингу (512MB RAM) генерація 
AI-ембедінгів на проді вимкнена — ML-модель (PyTorch + Sentence 
Transformers) обчислюється локально розробником і записується 
в спільну базу даних. Прод лише використовує вже готові ембедінги 
для рекомендацій (легка операція, що не потребує PyTorch).

Повний функціонал, включно з генерацією ембедінгів у реальному часі, 
доступний при локальному запуску через Docker Compose.

## Технології рекомендацій
Для побудови персоналізованих рекомендацій використовуються:

- Sentence Transformers
- Векторні ембедінги
- pgvector
- Косинусна схожість
- Профіль користувача та його вподобання