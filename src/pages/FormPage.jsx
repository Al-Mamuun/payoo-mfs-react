import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { useApp } from '../context.jsx'
import { Chevron, Eye } from '../components/Icons.jsx'

export default function FormPage({ cfg }) {
  const app = useApp()
  const empty = Object.fromEntries(cfg.fields.map((f) => [f.name, '']))
  const [v, setV] = useState(empty)
  const [shown, setShown] = useState({})

  const set = (name, val) => setV((s) => ({ ...s, [name]: val }))

  const submit = (e) => {
    e.preventDefault()
    for (const f of cfg.fields) {
      const val = v[f.name]
      if (!val) return app.notify(`${f.label} is required`, 'error')
      if (f.digits && !new RegExp(`^\\d{${f.digits}}$`).test(val))
        return app.notify(`${f.label} must be ${f.digits} digits`, 'error')
      if (f.amount && !(+val > 0)) return app.notify('Enter a valid amount', 'error')
    }
    const before = app.balance
    cfg.action(v, app)
    setV(empty)
    return before
  }

  return (
    <Shell active={cfg.active}>
      <div className="sec-head"><h2>{cfg.title}</h2></div>
      <form className="card form-card" onSubmit={submit} noValidate>
        {cfg.fields.map((f) => (
          <div className="field" key={f.name}>
            <label>{f.label}</label>
            {f.type === 'select' ? (
              <div className="input-wrap">
                <select className="input select" value={v[f.name]} onChange={(e) => set(f.name, e.target.value)}>
                  <option value="" disabled>{f.placeholder}</option>
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
                <span className="eye pointer-none"><Chevron /></span>
              </div>
            ) : (
              <div className="input-wrap">
                <input
                  className="input"
                  placeholder={f.placeholder}
                  inputMode={f.text ? 'text' : 'numeric'}
                  maxLength={f.digits}
                  type={f.secret && !shown[f.name] ? 'password' : 'text'}
                  value={v[f.name]}
                  onChange={(e) => set(f.name, f.text ? e.target.value : e.target.value.replace(/\D/g, ''))}
                />
                {f.secret && (
                  <button type="button" className="eye" onClick={() => setShown((s) => ({ ...s, [f.name]: !s[f.name] }))}>
                    <Eye off={shown[f.name]} />
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
        <button className="btn" type="submit">{cfg.button}</button>
      </form>
    </Shell>
  )
}
