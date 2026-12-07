import React from 'react'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { BackButton, Field } from './StudentRegistration'

const CATEGORIES = ['Student Registration', 'Appointment Booking',
  'Academic Documents', 'ICT Support', 'Library', 'Cafeteria']

const MAX_COMMENTS = 250

export default function ServiceFeedback({ onBack }) {
  const [form, setForm] = useState({
    category: '',
    rating: '',
    comments: '',
    anonymous: false,
  })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const remaining = MAX_COMMENTS - form.comments.length

  const validate = () => {
    const err = {}
    if (!form.category) err.category = 'Select a service category.'
    if (!form.rating) err.rating = 'Please choose a rating.'
    if (form.comments.trim().length < 5) err.comments = 'Please add a short comment.'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length === 0) setResult({ ...form })
  }

  return (
    <div className="form-page">
      <BackButton onBack={onBack} />
      <div className="form-card">
        <div className="form-header">University Service Feedback</div>

        {result ? (
          <div className="success">
            <h3><FontAwesomeIcon className="success-icon" icon={faCircleCheck} aria-hidden="true" />Thank you for your feedback</h3>
            <p><strong>Category:</strong> {result.category}</p>
            <p><strong>Rating:</strong> {'★'.repeat(Number(result.rating))}{'☆'.repeat(5 - Number(result.rating))}</p>
            <p><strong>Comments:</strong> {result.comments}</p>
            <p><strong>Submitted as:</strong> {result.anonymous ? 'Anonymous' : 'Identified'}</p>
            <button className="btn" onClick={() => setResult(null)}>Submit More Feedback</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Field label="Service category" error={errors.category}>
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="">Select service</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>

            <Field label="Satisfaction rating" error={errors.rating}>
              <div className="rating-group">
                {[1, 2, 3, 4, 5].map(n => (
                  <label key={n} className="rating-item">
                    <input
                      type="radio"
                      name="rating"
                      value={n}
                      checked={form.rating === String(n)}
                      onChange={handleChange}
                    />
                    {n}
                  </label>
                ))}
              </div>
            </Field>

            <Field label="Feedback comments" error={errors.comments}>
              <textarea
                name="comments"
                rows="4"
                maxLength={MAX_COMMENTS}
                value={form.comments}
                onChange={handleChange}
              />
              <span className={`counter ${remaining < 20 ? 'low' : ''}`}>
                {form.comments.length} / {MAX_COMMENTS} characters
              </span>
            </Field>

            <label className="checkbox-item">
              <input
                type="checkbox"
                name="anonymous"
                checked={form.anonymous}
                onChange={handleChange}
              />
              Submit anonymously
            </label>

            <button type="submit" className="btn">Submit Feedback</button>
          </form>
        )}
      </div>
    </div>
  )
}