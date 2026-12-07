import React from 'react'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'

const PROGRAMMES = ['BSc Computer Science', 'BSc Information Technology',
  'BSc Software Engineering', 'BA Economics', 'BSc Mathematics', 'LLB Law']
const YEARS = ['Year 1', 'Year 2', 'Year 3', 'Year 4']

const EMPTY = {
  fullName: '',
  registrationNumber: '',
  email: '',
  programme: '',
  yearOfStudy: '',
}

export default function StudentRegistration({ onBack }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  // Single handler using computed property names + object spread
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const err = {}
    if (!form.fullName.trim()) err.fullName = 'Full name is required.'
    if (!/^[A-Z0-9/\-]{4,}$/i.test(form.registrationNumber.trim()))
      err.registrationNumber = 'Enter a valid registration number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = 'Enter a valid email address.'
    if (!form.programme) err.programme = 'Select a programme.'
    if (!form.yearOfStudy) err.yearOfStudy = 'Select year of study.'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length === 0) setSubmitted({ ...form })
  }

  const handleReset = () => {
    setForm(EMPTY)
    setErrors({})
    setSubmitted(null)
  }

  return (
    <div className="form-page">
      <BackButton onBack={onBack} />
      <div className="form-card">
        <div className="form-header">Student Registration</div>

        {submitted ? (
          <div className="success">
            <h3><FontAwesomeIcon className="success-icon" icon={faCircleCheck} aria-hidden="true" />Registration Successful</h3>
            <p><strong>Name:</strong> {submitted.fullName}</p>
            <p><strong>Reg. No:</strong> {submitted.registrationNumber}</p>
            <p><strong>Email:</strong> {submitted.email}</p>
            <p><strong>Programme:</strong> {submitted.programme}</p>
            <p><strong>Year:</strong> {submitted.yearOfStudy}</p>
            <button className="btn" onClick={handleReset}>Register Another Student</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Field label="Full name" error={errors.fullName}>
              <input name="fullName" value={form.fullName} onChange={handleChange} />
            </Field>
            <Field label="Registration number" error={errors.registrationNumber}>
              <input name="registrationNumber" value={form.registrationNumber} onChange={handleChange} />
            </Field>
            <Field label="Email address" error={errors.email}>
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </Field>
            <Field label="Programme" error={errors.programme}>
              <select name="programme" value={form.programme} onChange={handleChange}>
                <option value="">Select programme</option>
                {PROGRAMMES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </Field>
            <Field label="Year of study" error={errors.yearOfStudy}>
              <select name="yearOfStudy" value={form.yearOfStudy} onChange={handleChange}>
                <option value="">Select year</option>
                {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </Field>
            <button type="submit" className="btn">Register Student</button>
          </form>
        )}
      </div>
    </div>
  )
}

/* Small reusable helpers */
export function BackButton({ onBack }) {
  return <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>
}

export function Field({ label, error, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {error && <span className="error">{error}</span>}
    </div>
  )
}