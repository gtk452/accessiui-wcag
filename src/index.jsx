import React, { useState, useRef, useEffect } from 'react'
import styled from 'styled-components'

/* ── Button ── */
const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: ${p => p.size === 'sm' ? '0.4rem 0.9rem' : '0.65rem 1.4rem'};
  border-radius: 8px;
  border: 2px solid transparent;
  font-size: ${p => p.size === 'sm' ? '0.85rem' : '1rem'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  background: ${p => p.variant === 'outline' ? 'transparent' : 'linear-gradient(135deg,#a855f7,#06b6d4)'};
  color: ${p => p.variant === 'outline' ? '#a855f7' : '#fff'};
  border-color: ${p => p.variant === 'outline' ? '#a855f7' : 'transparent'};
  &:focus-visible { outline: 3px solid #a855f7; outline-offset: 3px; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
  &:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168,85,247,0.3); }
`
export const Button = ({ children, variant = 'primary', size, disabled, onClick, ariaLabel }) => (
  <StyledButton variant={variant} size={size} disabled={disabled} onClick={onClick} aria-label={ariaLabel}>
    {children}
  </StyledButton>
)

/* ── Modal ── */
export const Modal = ({ isOpen, onClose, title, children }) => {
  const dialogRef = useRef(null)
  useEffect(() => {
    if (isOpen) dialogRef.current?.focus()
  }, [isOpen])
  if (!isOpen) return null
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="modal-title" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div ref={dialogRef} tabIndex={-1} style={{ background: '#1a1a2e', border: '1px solid rgba(168,85,247,0.3)', borderRadius: '16px', padding: '2rem', minWidth: '400px', maxWidth: '90vw' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h2 id="modal-title" style={{ color: '#f0f0f0' }}>{title}</h2>
          <button onClick={onClose} aria-label="Close dialog" style={{ background: 'none', border: 'none', color: '#888', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

/* ── Input ── */
export const Input = ({ id, label, error, type = 'text', ...props }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
    <label htmlFor={id} style={{ fontSize: '0.9rem', color: '#ccc', fontWeight: 500 }}>{label}</label>
    <input
      id={id}
      type={type}
      aria-describedby={error ? `${id}-error` : undefined}
      aria-invalid={!!error}
      style={{ background: 'rgba(255,255,255,0.07)', border: `1px solid ${error ? '#ef4444' : 'rgba(255,255,255,0.15)'}`, borderRadius: '8px', padding: '0.6rem 1rem', color: '#f0f0f0', fontSize: '1rem', outline: 'none' }}
      {...props}
    />
    {error && <span id={`${id}-error`} role="alert" style={{ color: '#ef4444', fontSize: '0.82rem' }}>{error}</span>}
  </div>
)

/* ── Demo App ── */
export default function AccessiUIDemo() {
  const [modalOpen, setModalOpen] = useState(false)
  const [name, setName] = useState('')
  const [nameError, setNameError] = useState('')

  const submit = () => {
    if (!name.trim()) { setNameError('Name is required'); return }
    setNameError('')
    setModalOpen(false)
    setName('')
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem', background: '#0f0f1a', color: '#f0f0f0', minHeight: '100vh' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>AccessiUI</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>WCAG 2.1 Compliant React Component Library</p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        <Button variant="outline">Outline Button</Button>
        <Button disabled>Disabled</Button>
      </div>
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Accessible Form">
        <Input id="demo-name" label="Your Name" value={name} onChange={e => setName(e.target.value)} error={nameError} placeholder="Enter your name" />
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
          <Button onClick={submit}>Submit</Button>
          <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  )
}
