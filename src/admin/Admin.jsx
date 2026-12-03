import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';
import API_URL from '../config/api';

function Admin() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('adminLoggedIn');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    // Load data from localStorage
    loadLocalData();
  }, [navigate]);

  const loadLocalData = () => {
    // Load from backend API instead of localStorage
    fetchContactsFromBackend();
  };

  const fetchContactsFromBackend = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/admin/contacts`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setContacts(data);
      } else {
        // Fallback to localStorage if backend fails
        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        setContacts(contacts);
      }
    } catch (error) {
      console.error('Backend error, using localStorage:', error);
      // Fallback to localStorage
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
      setContacts(contacts);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    navigate('/admin/login');
  };

  const handleViewMessage = (contact) => {
    setSelectedContact(contact);
    setShowMessageModal(true);
  };

  const closeMessageModal = () => {
    setShowMessageModal(false);
    setSelectedContact(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="admin-sidebar-logo">TS</div>
          <h2>Techneysoft</h2>
          <p>Admin Panel</p>
        </div>

        <button className="admin-logout-btn" onClick={handleLogout}>
          <span className="admin-nav-icon">🚪</span>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <h1>Contact Form Submissions</h1>
        </header>

        {/* Contact Forms Table */}
        <div className="admin-content">
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                  <th>IP Address</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact, index) => (
                  <tr key={index}>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.phone}</td>
                    <td className="admin-message-cell">{contact.message.substring(0, 50)}...</td>
                    <td>{contact.ipAddress || 'Unknown'}</td>
                    <td>{formatDate(contact.date)}</td>
                    <td>
                      <button 
                        className="admin-view-btn"
                        onClick={() => handleViewMessage(contact)}
                      >
                        👁️ View
                      </button>
                    </td>
                  </tr>
                ))}
                {contacts.length === 0 && !loading && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center' }}>
                      No contact submissions yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Message Modal */}
      {showMessageModal && selectedContact && (
        <div className="admin-modal-overlay" onClick={closeMessageModal}>
          <div className="admin-message-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2>📧 Contact Message Details</h2>
              <button className="admin-modal-close" onClick={closeMessageModal}>
                ×
              </button>
            </div>

            <div className="admin-modal-content">
              <div className="admin-contact-detail">
                <div className="admin-detail-row">
                  <span className="admin-detail-label">👤 Name:</span>
                  <span className="admin-detail-value">{selectedContact.name}</span>
                </div>

                <div className="admin-detail-row">
                  <span className="admin-detail-label">✉️ Email:</span>
                  <span className="admin-detail-value">{selectedContact.email}</span>
                </div>

                <div className="admin-detail-row">
                  <span className="admin-detail-label">📞 Phone:</span>
                  <span className="admin-detail-value">{selectedContact.phone}</span>
                </div>

                <div className="admin-detail-row">
                  <span className="admin-detail-label">🌐 IP Address:</span>
                  <span className="admin-detail-value">{selectedContact.ipAddress || 'Unknown'}</span>
                </div>

                <div className="admin-detail-row">
                  <span className="admin-detail-label">🖥️ Browser:</span>
                  <span className="admin-detail-value">{selectedContact.browser || 'Unknown'}</span>
                </div>

                {selectedContact.subject && (
                  <div className="admin-detail-row">
                    <span className="admin-detail-label">📋 Subject:</span>
                    <span className="admin-detail-value">{selectedContact.subject}</span>
                  </div>
                )}

                <div className="admin-detail-row">
                  <span className="admin-detail-label">📅 Date:</span>
                  <span className="admin-detail-value">{formatDate(selectedContact.date)}</span>
                </div>
              </div>

              <div className="admin-message-box">
                <h3>💬 Message:</h3>
                <p>{selectedContact.message}</p>
              </div>

              <div className="admin-modal-actions">
                <a 
                  href={`mailto:${selectedContact.email}`}
                  className="admin-reply-btn"
                >
                  ↩️ Reply via Email
                </a>
                <button className="admin-close-btn" onClick={closeMessageModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
