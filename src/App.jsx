import React from 'react'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCalendarCheck,
  faCommentDots,
  faChevronDown,
  faFileLines,
  faHeadset,
  faHouse,
  faBell,
  faUser,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons'
import StudentRegistration from './components/StudentRegistration'
import AppointmentBooking from './components/AppointmentBooking'
import DocumentRequest from './components/DocumentRequest'
import ICTSupport from './components/ICTSupport'
import ServiceFeedback from './components/ServiceFeedback'

const SERVICES = [
  { id: 'registration', code: '01', icon: faUserPlus, title: 'Student Registration',
    desc: 'Register your student details and academic programme.' },
  { id: 'appointment', code: '02', icon: faCalendarCheck, title: 'Appointment Booking',
    desc: 'Schedule a meeting with a university department.' },
  { id: 'documents', code: '03', icon: faFileLines, title: 'Academic Documents',
    desc: 'Request transcripts and other academic letters.' },
  { id: 'ict', code: '04', icon: faHeadset, title: 'ICT Support',
    desc: 'Report LMS, portal, email and connectivity problems.' },
  { id: 'feedback', code: '05', icon: faCommentDots, title: 'Service Feedback',
    desc: 'Rate university services and share suggestions.' },
]

export default function App() {
  const [view, setView] = useState('dashboard')
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const renderService = () => {
    switch (view) {
      case 'registration': return <StudentRegistration onBack={() => setView('dashboard')} />
      case 'appointment':  return <AppointmentBooking onBack={() => setView('dashboard')} />
      case 'documents':    return <DocumentRequest   onBack={() => setView('dashboard')} />
      case 'ict':          return <ICTSupport        onBack={() => setView('dashboard')} />
      case 'feedback':     return <ServiceFeedback   onBack={() => setView('dashboard')} />
      default:return null
    }
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><img src="https://kisiiuniversity.ac.ke/storage/public/logo/sC1eVB3txeW7z2mpj2eCmVnzP3XTOfeBKBklwEZv.png" height="50" width="50" alt="KISII UNIVERSITY Logo" /></div>
          <div>
            <h1>KISII UNIVERSITY</h1>
            <p>Student Services Portal</p>
          </div>
        </div>
        <div className="header-actions">
          <div className="notification-control">
            <button
              className="notification-button"
              type="button"
              aria-label="Notifications, 3 unread"
              aria-expanded={notificationsOpen}
              aria-controls="notification-panel"
              onClick={() => setNotificationsOpen(open => !open)}
            >
              <FontAwesomeIcon icon={faBell} aria-hidden="true" />
              <span className="notification-count" aria-hidden="true">3</span>
            </button>
            {notificationsOpen && (
              <div className="notification-panel" id="notification-panel" role="status">
                You have 3 unread notifications.
              </div>
            )}
          </div>
          <div className="account">
            <span className="account-avatar" aria-hidden="true">
              <FontAwesomeIcon icon={faUser} />
            </span>
            <span className="account-name">Katana</span>
            <FontAwesomeIcon className="account-chevron" icon={faChevronDown} aria-hidden="true" />
          </div>
        </div>
      </header>

      <div className="layout">
        {/* Sidebar navigation */}
        <aside className="sidebar">
          <h3>STUDENT SERVICES</h3>
          <ul>
            <li>
              <button
                className={`nav-item ${view === 'dashboard' ? 'active' : ''}`}
                onClick={() => setView('dashboard')}
              >
                <FontAwesomeIcon className="nav-icon" icon={faHouse} aria-hidden="true" />
                <span>Dashboard</span>
              </button>
            </li>
            {SERVICES.map(s => (
              <li key={s.id}>
                <button
                  className={`nav-item ${view === s.id ? 'active' : ''}`}
                  onClick={() => setView(s.id)}
                >
                  <FontAwesomeIcon className="nav-icon" icon={s.icon} aria-hidden="true" />
                  <span>{s.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main content */}
        <main className="content">
          <nav className="breadcrumb">
            <span>Home</span> / <span>{view === 'dashboard' ? 'Dashboard' : SERVICES.find(s => s.id === view)?.title}</span>
          </nav>

          {view === 'dashboard' ? (
            <>
              <section className="welcome">
                <h2>Welcome, Katana!</h2>
                <p>Access your university services in one place.</p>
              </section>

              <h3 className="section-title">Available Services</h3>
              <div className="cards">
                {SERVICES.map(s => (
                  <button key={s.id} className="card" onClick={() => setView(s.id)}>
                    <span className="card-code">{s.code}</span>
                    <div>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                      <span className="card-link">Access service →</span>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            renderService()
          )}
        </main>
      </div>

      <footer className="footer">
        2026 All Rights Reserved | Kisii University | Student Services Portal
      </footer>
    </div>
  )
}