import React from 'react'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { BackButton, Field } from './StudentRegistration'

const DEPARTMENTS = ['Admissions', 'Finance', 'ICT', 'Library',
  'Dean of Students', 'Academic Registry']

const EMPTY = { registrationNumber: '', department: '', date: '', time: '' }

export default function AppointmentBooking({ onBack }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [booking, setBooking] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const err = {}
    if (!form.registrationNumber.trim()) err.registrationNumber = 'Registration number is required.'
    if (!form.department) err.department = 'Select a department.'
    if (!form.date) err.date = 'Select a date.'
    else if (new Date(form.date) < new Date(new Date().toDateString()))
      err.date = 'Date cannot be in the past.'
    if (!form.time) err.time = 'Select a time.'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length === 0) {
      const ref = 'APT-' + Math.random().toString(36).slice(2, 8).toUpperCase()
      setBooking({ ...form, reference: ref })
    }
  }

  return (
    <div className="form-page">
      <BackButton onBack={onBack} />
      <div className="form-card">
        <div className="form-header">Appointment Booking</div>

        {booking ? (
          <div className="success">
            <h3><FontAwesomeIcon className="success-icon" icon={faCircleCheck} aria-hidden="true" />Appointment Booked</h3>
            <p><strong>Reference:</strong> {booking.reference}</p>
            <p><strong>Department:</strong> {booking.department}</p>
            <p><strong>Date:</strong> {booking.date} at {booking.time}</p>
            <button className="btn" onClick={() => { setForm(EMPTY); setBooking(null) }}>
              Book Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Field label="Registration number" error={errors.registrationNumber}>
              <input name="registrationNumber" value={form.registrationNumber} onChange={handleChange} />
            </Field>
            <Field label="Department" error={errors.department}>
              <select name="department" value={form.department} onChange={handleChange}>
                <option value="">Select department</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Appointment date" error={errors.date}>
              <input type="date" name="date" value={form.date} onChange={handleChange} />
            </Field>
            <Field label="Appointment time" error={errors.time}>
              <input type="time" name="time" value={form.time} onChange={handleChange} />
            </Field>
            <button type="submit" className="btn">Book Appointment</button>
          </form>
        )}
      </div>
    </div>
  )
}