# Система прокату автомобілів (варіант 19)

Курсова робота з дисципліни «Документування програмного забезпечення та шаблони проектування».
Веб-застосунок для обліку фінансових показників пункту прокату автомобілів.

## Можливості
- Автопарк: різні марки, типи, роки випуску, власна ціна прокату та застава кожного авто
- Реєстрація клієнтів (ПІБ, адреса, телефон), історія звернень
- Угоди: дата видачі, очікувана дата повернення, застава (повертається після здачі авто)
- Вартість залежить від авто, терміну прокату та року випуску; штрафи за прострочення та стан авто
- Звіти: зайнятість авто, фінансові показники
- Клієнтська частина (`/`) та адмін-частина (`/admin`) — React SPA, REST API (`/docs` - Swagger)

## GoF-патерни
Singleton (`app/database.py`), Factory Method (`patterns/factory.py`), Builder (`patterns/builder.py`),
Facade (`patterns/facade.py`), Strategy та Decorator (`patterns/pricing.py`),
Observer (`patterns/observer.py`), Template Method (`patterns/report.py`).

## Технології
Бекенд: Python, FastAPI, SQLAlchemy (SQLite). Фронтенд: React 18 + React Router + Vite (`frontend/`).
Готова збірка фронтенду лежить у `static/` і вже закомічена, тому **Node.js для запуску не потрібен**.

## Запуск
Потрібен Python 3.10+.
```bash
git clone <URL-репозиторію> && cd carrental
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Відкрийте http://127.0.0.1:8000 (клієнт), http://127.0.0.1:8000/admin (адмін), http://127.0.0.1:8000/docs (API).
При першому запуску створюється SQLite-файл `carrental.db` і наповнюється демо-даними.

## Розробка фронтенду (потрібен Node.js 18+)
```bash
cd frontend
npm install
npm run dev      # http://localhost:5173, запити /api проксуються на бекенд :8000
npm run build    # збірка в ../static (її віддає FastAPI)
```
Структура: `src/pages` — сторінки клієнта й адміна, `src/components` — layout-и, `src/api.js` — обгортка над REST API.

Ключ адміністратора за замовчуванням: `admin123` (змінюється змінною середовища `ADMIN_KEY`).
Інша БД: `CARRENTAL_DB=sqlite:///./my.db`.

## Тести
```bash
pytest -q
```
