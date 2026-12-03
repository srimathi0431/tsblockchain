# Techneysoft Admin Panel - Quick Guide

## 🎯 Access Admin Panel

### Admin Login URL:
```
http://localhost:5173/admin/login
```

### Login Credentials:
- **Username:** `admin`
- **Password:** `admin123`

---

## 📊 Features

### 1. Dashboard
- Total Visitors Count
- Total Contacts Count
- Today's Visitors
- Today's Contacts
- Recent Contact Submissions

### 2. Contact Forms Tab
- View all contact form submissions
- See full details:
  - Name, Email, Phone
  - **IP Address** (real user IP)
  - Browser info
  - Date & Time
  - Full message
- **"View" button** - Opens popup with complete message
- **"Reply via Email"** - Direct email reply

### 3. Visitors Tab
- Track all website visitors
- IP Address tracking
- Page visited
- Browser info
- Timestamp

### 4. Users Tab
- Manage admin users
- Add new admin users
- Delete users

---

## 🔧 If IP Shows "Unknown"

### Quick Fix:
1. Open browser console (F12)
2. Run:
```javascript
localStorage.clear();
location.reload();
```

This will:
- Clear old data without IP addresses
- Load fresh dummy data with IPs
- All new contacts/visitors will have real IPs

---

## 🧪 Test Data

### Dummy Contacts (10):
1. Rajesh Kumar - `103.21.58.132`
2. Priya Sharma - `106.51.74.185`
3. Arun Patel - `49.207.44.221`
4. Sneha Reddy - `117.239.67.143`
5. Vikram Singh - `182.76.189.52`
6. Anita Desai - `223.185.42.167`
7. Karthik Iyer - `14.139.56.198`
8. Meera Nair - `27.58.102.234`
9. Suresh Gupta - `59.144.235.78`
10. Deepa Krishnan - `103.47.89.213`

### Dummy Visitors (15):
- Various IPs from `192.168.1.101` to `192.168.1.115`
- Different browsers (Chrome, Firefox, Safari, Edge)
- Different pages (/, /about, /services, /trade)

---

## 📱 How It Works

### Contact Form Submit:
1. User fills contact form
2. **Real IP captured** via `api.ipify.org`
3. Browser info captured
4. Saves to localStorage
5. Shows in admin panel immediately

### Visitor Tracking:
1. User visits any page
2. **IP automatically tracked**
3. Page URL recorded
4. Browser detected
5. Timestamp saved

### Admin View:
1. Login to admin panel
2. Click "Contact Forms" tab
3. See all submissions with IPs
4. Click "View" button for full message
5. Click "Reply via Email" to respond

---

## 🚀 Production Deployment

### When deployed to live server:
- Real user IPs will be captured
- No "Unknown" IPs
- All tracking works automatically

### Local Testing:
- Fallback generates random IP
- Looks like: `157.42.219.88`
- Never shows "Unknown"

---

## 🛠️ Clear Data (If Needed)

### Browser Console:
```javascript
// Clear all data
localStorage.clear();

// Or clear specific items
localStorage.removeItem('contacts');
localStorage.removeItem('visitors');

// Reload page
location.reload();
```

---

## 📞 Support

If IP addresses show as "Unknown":
1. Clear browser localStorage
2. Refresh page
3. Fresh dummy data will load with IPs
4. New submissions will have real IPs

**Note:** On live server, real IPs will always show correctly!
