from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_db_connection, init_database
from datetime import datetime, timedelta
import bcrypt
import jwt
import os
from dotenv import load_dotenv
from functools import wraps

load_dotenv()

app = Flask(__name__)
CORS(app, origins=[os.getenv('CORS_ORIGIN', 'http://localhost:5173')])

# JWT Secret
JWT_SECRET = os.getenv('JWT_SECRET', 'default-secret')

# Initialize database on startup
try:
    init_database()
    print("✅ Database initialized")
except Exception as e:
    print(f"⚠️ Database init warning: {e}")

# ==================== Helper Functions ====================

def get_ip_address():
    """Get client IP address"""
    if request.headers.get('X-Forwarded-For'):
        return request.headers.get('X-Forwarded-For').split(',')[0]
    return request.remote_addr or '0.0.0.0'

def auth_required(f):
    """Authentication decorator"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            token = token.replace('Bearer ', '')
            decoded = jwt.decode(token, JWT_SECRET, algorithms=['HS256'])
            request.user = decoded
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token has expired'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'message': 'Invalid token'}), 401
        
        return f(*args, **kwargs)
    
    return decorated

# ==================== Public Routes ====================

@app.route('/api/contact', methods=['POST'])
def submit_contact():
    """Handle contact form submission"""
    try:
        data = request.json
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO contacts (name, email, phone, subject, message, ip_address, browser)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            RETURNING id
        ''', (
            data.get('name'),
            data.get('email'),
            data.get('phone'),
            data.get('subject'),
            data.get('message'),
            data.get('ipAddress', get_ip_address()),
            data.get('browser', request.headers.get('User-Agent', 'Unknown'))
        ))
        
        contact_id = cursor.fetchone()['id']
        conn.commit()
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'message': 'Contact form submitted successfully',
            'id': contact_id
        }), 201
        
    except Exception as e:
        print(f"Contact form error: {e}")
        return jsonify({
            'success': False,
            'message': 'Failed to submit contact form'
        }), 500

@app.route('/api/visitor', methods=['POST'])
def track_visitor():
    """Track visitor"""
    try:
        data = request.json
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO visitors (ip_address, page, browser, referrer)
            VALUES (%s, %s, %s, %s)
        ''', (
            data.get('ip', get_ip_address()),
            data.get('page', '/'),
            data.get('browser', request.headers.get('User-Agent', 'Unknown')),
            request.headers.get('Referer', 'Direct')
        ))
        
        conn.commit()
        cursor.close()
        conn.close()
        
        return jsonify({'success': True}), 201
        
    except Exception as e:
        print(f"Visitor tracking error: {e}")
        return jsonify({'success': False}), 500

# ==================== Admin Routes ====================

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    """Admin login"""
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        # Simple authentication (you can enhance this with database)
        if username == os.getenv('ADMIN_USERNAME', 'admin') and password == os.getenv('ADMIN_PASSWORD', 'admin123'):
            token = jwt.encode({
                'username': username,
                'exp': datetime.utcnow() + timedelta(hours=24)
            }, JWT_SECRET, algorithm='HS256')
            
            return jsonify({
                'token': token,
                'user': {'username': username}
            }), 200
        
        return jsonify({'message': 'Invalid credentials'}), 401
        
    except Exception as e:
        print(f"Login error: {e}")
        return jsonify({'message': 'Server error'}), 500

@app.route('/api/admin/contacts', methods=['GET'])
@auth_required
def get_contacts():
    """Get all contact submissions"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT id, name, email, phone, subject, message, ip_address, browser,
                   created_at as date
            FROM contacts
            ORDER BY created_at DESC
            LIMIT 100
        ''')
        
        contacts = cursor.fetchall()
        
        # Convert datetime to ISO format
        for contact in contacts:
            contact['date'] = contact['date'].isoformat() if contact['date'] else None
        
        cursor.close()
        conn.close()
        
        return jsonify(contacts), 200
        
    except Exception as e:
        print(f"Get contacts error: {e}")
        return jsonify({'message': 'Server error'}), 500

@app.route('/api/admin/visitors', methods=['GET'])
@auth_required
def get_visitors():
    """Get all visitors"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT ip_address as ip, page, browser, 
                   visited_at as date
            FROM visitors
            ORDER BY visited_at DESC
            LIMIT 100
        ''')
        
        visitors = cursor.fetchall()
        
        # Convert datetime to ISO format
        for visitor in visitors:
            visitor['date'] = visitor['date'].isoformat() if visitor['date'] else None
        
        cursor.close()
        conn.close()
        
        return jsonify(visitors), 200
        
    except Exception as e:
        print(f"Get visitors error: {e}")
        return jsonify({'message': 'Server error'}), 500

@app.route('/api/admin/stats', methods=['GET'])
@auth_required
def get_stats():
    """Get dashboard statistics"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Total counts
        cursor.execute('SELECT COUNT(*) as count FROM contacts')
        total_contacts = cursor.fetchone()['count']
        
        cursor.execute('SELECT COUNT(*) as count FROM visitors')
        total_visitors = cursor.fetchone()['count']
        
        # Today's counts
        today = datetime.now().date()
        cursor.execute('''
            SELECT COUNT(*) as count FROM contacts 
            WHERE DATE(created_at) = %s
        ''', (today,))
        today_contacts = cursor.fetchone()['count']
        
        cursor.execute('''
            SELECT COUNT(*) as count FROM visitors 
            WHERE DATE(visited_at) = %s
        ''', (today,))
        today_visitors = cursor.fetchone()['count']
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'totalContacts': total_contacts,
            'totalVisitors': total_visitors,
            'todayContacts': today_contacts,
            'todayVisitors': today_visitors
        }), 200
        
    except Exception as e:
        print(f"Stats error: {e}")
        return jsonify({'message': 'Server error'}), 500

# ==================== Health Check ====================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'database': 'connected',
        'timestamp': datetime.utcnow().isoformat()
    }), 200

# ==================== Run Server ====================

if __name__ == '__main__':
    port = int(os.getenv('PORT', 8050))
    print(f"\n🚀 Server starting on http://localhost:{port}")
    print(f"📊 Admin API: http://localhost:{port}/api/admin/login")
    print(f"💾 Database: PostgreSQL")
    
    app.run(
        host='0.0.0.0',
        port=port,
        debug=True
    )
