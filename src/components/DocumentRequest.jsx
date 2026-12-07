import React from 'react'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { BackButton, Field } from './StudentRegistration'

const DOC_TYPES = ['Academic transcript', 'Recommendation letter', 'Student status letter']
const COLLECTION = ['Physical collection', 'Email delivery']
const COST_PER_COPY = 200

export default function DocumentRequest({ onBack }) {
  const [form, setForm] = useState({
    registrationNumber: '',
    documentType: '',
    copies: 1,
    collectionMethod: '',
  })
  const [errors, setErrors] = useState({})
  const [request, setRequest] = useState(null)

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }))
  }

  // Live total cost
  const total = (form.copies || 0) * COST_PER_COPY

  const validate = () => {
    const err = {}
    if (!form.registrationNumber.trim()) err.registrationNumber = 'Registration number is required.'
    if (!form.documentType) err.documentType = 'Choose a document type.'
    if (!form.copies || form.copies < 1) err.copies = 'At least one copy is required.'
    if (!form.collectionMethod) err.collectionMethod = 'Select a collection method.'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length === 0) {
      const ref = 'DOC-' + Math.random().toString(36).slice(2, 8).toUpperCase()
      setRequest({ ...form, total, reference: ref })
    }
  }

  return (
    <div className="form-page">
      <BackButton onBack={onBack} />
      <div className="form-card">
        <div className="form-header">Academic Document Request</div>

        {request ? (
          <div className="success">
            <h3><FontAwesomeIcon className="success-icon" icon={faCircleCheck} aria-hidden="true" />Request Submitted</h3>
            <p><strong>Reference:</strong> {request.reference}</p>
            <p><strong>Document:</strong> {request.documentType}</p>
            <p><strong>Copies:</strong> {request.copies}</p>
            <p><strong>Collection:</strong> {request.collectionMethod}</p>
            <p><strong>Total cost:</strong> KSh {request.total.toLocaleString()}</p>
            <button className="btn" onClick={() => setRequest(null)}>New Request</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Field label="Registration number" error={errors.registrationNumber}>
              <input name="registrationNumber" value={form.registrationNumber} onChange={handleChange} />
            </Field>

            <Field label="Select document" error={errors.documentType}>
              <div className="radio-group">
                {DOC_TYPES.map(d => (
                  <label key={d} className="radio-item">
                    <input
                      type="radio"
                      name="documentType"
                      value={d}
                      checked={form.documentType === d}
                      onChange={handleChange}
                    />
                    {d}
                  </label>
                ))}
              </div>
            </Field>

            <Field label="Number of copies" error={errors.copies}>
              <input type="number" name="copies" min="1" value={form.copies} onChange={handleChange} />
            </Field>

            <Field label="Collection method" error={errors.collectionMethod}>
              <select name="collectionMethod" value={form.collectionMethod} onChange={handleChange}>
                <option value="">Select method</option>
                {COLLECTION.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>

            <div className="cost-box">
              Total cost: <strong>KSh {total.toLocaleString()}</strong>
              <span className="hint"> (KSh 200 per copy)</span>
            </div>

            <button type="submit" className="btn">Request Document</button>
          </form>
        )}
      </div>
    </div>
  )
}