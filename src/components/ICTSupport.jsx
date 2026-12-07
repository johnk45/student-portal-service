import React from 'react'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { BackButton, Field } from './StudentRegistration'

const CATEGORIES = ['LMS', 'Student Portal', 'Internet', 'Email']
const PRIORITIES = ['Low', 'Medium', 'High']

export default function ICTSupport({ onBack }) {
  const [form, setForm] = useState({
    email: '',
    category: '',
    priority: '',
    description: '',
  })
  const [errors, setErrors] = useState({})
  const [ticket, setTicket] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const err = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Enter a valid email.'
    if (!form.category) err.category = 'Select a problem category.'
    if (!form.priority) err.priority = 'Select a priority level.'
    if (form.description.trim().length < 10)
      err.description = 'Describe the problem in at least 10 characters.'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length === 0) {
      const ref = 'ICT-' + Math.random().toString(36).slice(2, 8).toUpperCase()
      setTicket({ ...form, reference: ref, status: 'Pending' })
    }
  }

  return (
    <div className="form-page">
      <BackButton onBack={onBack} />
      <div className="form-card">
        <div className="form-header">ICT Support Request</div>

        {ticket ? (
          <div className="success">
            <h3><FontAwesomeIcon className="success-icon" icon={faCircleCheck} aria-hidden="true" />Support Ticket Created</h3>
            <p><strong>Reference:</strong> {ticket.reference}</p>
            <p><strong>Status:</strong> <span className="badge">{ticket.status}</span></p>
            <p><strong>Category:</strong> {ticket.category}</p>
            <p><strong>Priority:</strong> {ticket.priority}</p>
            <p><strong>Email:</strong> {ticket.email}</p>
            <button className="btn" onClick={() => setTicket(null)}>Submit Another</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Field label="Student email" error={errors.email}>
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </Field>
            <Field label="Problem category" error={errors.category}>
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="">Select problem</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Priority level" error={errors.priority}>
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="">Select priority</option>
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </Field>
            <Field label="Problem description" error={errors.description}>
              <textarea
                name="description"
                rows="4"
                value={form.description}
                onChange={handleChange}
                maxLength={300}
              />
            </Field>
            <button type="submit" className="btn">Submit Support Request</button>
          </form>
        )}
      </div>
    </div>
  )
}