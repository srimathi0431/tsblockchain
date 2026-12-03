# Techneysoft - Blockchain Website

Full-stack blockchain technology website with admin panel.

## 🚀 Tech Stack

### Frontend
- React 18 + Vite
- CSS3 with animations
- Responsive design

### Backend
- Python Flask
- PostgreSQL database
- JWT authentication
- Port: 8050

### Admin Panel
- Secure login system
- Contact form management
- Visitor tracking
- IP address tracking

## 📦 Installation

### Frontend
```bash
npm install
npm run dev
```

### Backend
```bash
cd backend
pip install -r requirements.txt
python database.py
python app.py
```

## 🔧 Configuration

1. Create PostgreSQL database: `techneysoft`
2. Update `backend/.env` with your DB credentials
3. Update `.env.production` with your production API URL

## 🌐 Deployment

### Frontend
```bash
npm run build
# Upload dist/ folder to hosting
```

### Backend
```bash
gunicorn -w 4 -b 0.0.0.0:8050 app:app
```

## 🔑 Admin Access

URL: `/admin/login`
Username: `admin`
Password: `admin123`

## 📄 License

© 2024 Techneysoft. All rights reserved.
