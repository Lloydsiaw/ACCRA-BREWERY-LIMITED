# Accra Brewery Limited

A modern predictive maintenance and waste monitoring system for Accra Brewery Limited.

## 🚀 One-Step Setup

1. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Integrated Server:**
   ```bash
   python manage.py runserver
   ```
   - **Full App:** [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
   - **API Dashboard:** [http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/)

## 🛠 Project Structure
- `config/` - Django configuration.
- `core/` - System logic (models, views).
- `frontend/` - React source code.
- `manage.py` - Single entry point for everything.

## 📊 Features
- **Merged Architecture:** Django now serves the React frontend directly.
- **Real-time Monitoring:** Equipment health and sustainability logs.
