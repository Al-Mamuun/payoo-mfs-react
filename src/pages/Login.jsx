import { useState } from 'react'
import { LogoFull } from '../components/Logo.jsx'
import { useApp } from '../context.jsx'
import { Eye } from '../components/Icons.jsx'

export default function Login() {
  const { login, notify } = useApp()
  const [mobile, setMobile] = useState('')
  const [pin, setPin] = useState('')
  const [show, setShow] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!/^01\d{9}$/.test(mobile)) return notify('Enter a valid 11 digit mobile number (01XXXXXXXXX)', 'error')
    if (!/^\d{4}$/.test(pin)) return notify('PIN must be 4 digits', 'error')
    login(mobile)
  }

  return (
    <div className="login">
      <LogoFull />
      <form className="card login-card" onSubmit={submit}>
        <div className="field">
          <label>Mobile Number</label>
          <input className="input" inputMode="numeric" maxLength={11} placeholder="Enter your number"
            value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))} />
        </div>
        <div className="field">
          <label>4 Digit Pin</label>
          <div className="input-wrap">
            <input className="input" inputMode="numeric" maxLength={4} placeholder="Enter 4 Digit Pin"
              type={show ? 'text' : 'password'} value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
            <button type="button" className="eye" onClick={() => setShow((s) => !s)} aria-label="toggle pin"><Eye off={show} /></button>
          </div>
        </div>
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  )
}
