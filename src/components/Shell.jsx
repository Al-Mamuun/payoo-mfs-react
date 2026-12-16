import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context.jsx'
import { Mark } from './Logo.jsx'
import * as I from './Icons.jsx'

const tiles = [
  { key: 'add-money', label: 'Add Money', Icon: I.WalletPlus },
  { key: 'cashout', label: 'Cashout', Icon: I.Cashout },
  { key: 'send-money', label: 'Transfer Money', Icon: I.Transfer },
  { key: 'bonus', label: 'Get Bonus', Icon: I.Bonus },
  { key: 'pay-bill', label: 'Pay Bill', Icon: I.PayBill },
  { key: 'transactions', label: 'Transactions', Icon: I.Transactions },
]

export default function Shell({ active, children }) {
  const { balance, logout } = useApp()
  const nav = useNavigate()
  return (
    <>
      <header className="hero">
        <div className="statusbar">
          <span className="time">9:41</span>
          <span className="sb-icons">
            <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx=".7"/><rect x="4.7" y="5" width="3" height="6" rx=".7"/><rect x="9.4" y="2.5" width="3" height="8.5" rx=".7"/><rect x="14" y="0" width="3" height="11" rx=".7"/></svg>
            <svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round"><path d="M1 3.5a10 10 0 0114 0M3.4 6a6.6 6.6 0 019.2 0"/><circle cx="8" cy="9" r="1" fill="#000"/></svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3" stroke="#000" opacity=".4"/><rect x="2" y="2" width="18" height="8" rx="1.7" fill="#000"/><path d="M23 4v4" stroke="#000" opacity=".5" strokeLinecap="round"/></svg>
          </span>
        </div>
        <div className="backbar">
          <div className="bal">
            <Mark />
            <div>
              <div className="bal-amt">${balance}</div>
              <div className="bal-lbl">Available Balance</div>
            </div>
          </div>
          <button className="logout" onClick={logout}>
            <I.LogOut /> Log Out
          </button>
        </div>
        <div className="hero-body">
          <h1>Welcome to Pay<span>oo</span></h1>
          <p>Enjoy easy and convenient financial services with us. Cashout charge is low and </p>
          <nav className="tiles">
            {tiles.map(({ key, label, Icon }) => (
              <Link key={key} to={`/${key}`} className={`tile ${active === key ? 'active' : ''}`}>
                <Icon />
                <span>{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="content">{children}</main>
    </>
  )
}
