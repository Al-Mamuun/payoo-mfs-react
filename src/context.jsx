import { createContext, useCallback, useContext, useState } from 'react'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const seed = [
  { id: 1, title: 'Electricity Bill', time: 'Today 01:44 AM' },
  { id: 2, title: 'Bank Deposit', time: 'Today 01:44 AM' },
  { id: 3, title: 'Mobile Recharge', time: 'Today 01:44 AM' },
  { id: 4, title: 'Gas Bill', time: 'Today 01:44 AM' },
]

const COUPONS = { PAYOO50: 50, WELCOME100: 100, BONUS500: 500 }

const nowLabel = () =>
  'Today ' +
  new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => localStorage.getItem('payoo_user'))
  const [balance, setBalance] = useState(45000)
  const [txns, setTxns] = useState(seed)
  const [usedCoupons, setUsedCoupons] = useState([])
  const [toast, setToast] = useState(null)

  const notify = useCallback((msg, type = 'success') => {
    setToast({ msg, type, key: Date.now() })
    setTimeout(() => setToast(null), 2600)
  }, [])

  const addTxn = (title) =>
    setTxns((t) => [{ id: Date.now(), title, time: nowLabel() }, ...t])

  const login = (mobile) => {
    localStorage.setItem('payoo_user', mobile)
    setUser(mobile)
  }
  const logout = () => {
    localStorage.removeItem('payoo_user')
    setUser(null)
  }

  // returns true on success
  const credit = (amount, title) => {
    setBalance((b) => b + amount)
    addTxn(title)
    return true
  }
  const debit = (amount, title) => {
    if (amount > balance) {
      notify('Insufficient balance', 'error')
      return false
    }
    setBalance((b) => b - amount)
    addTxn(title)
    return true
  }
  const redeem = (code) => {
    const c = code.trim().toUpperCase()
    if (usedCoupons.includes(c)) return notify('Coupon already used', 'error'), false
    if (!COUPONS[c]) return notify('Invalid coupon', 'error'), false
    setUsedCoupons((u) => [...u, c])
    credit(COUPONS[c], 'Bonus Coupon')
    notify(`Bonus $${COUPONS[c]} added!`)
    return true
  }

  return (
    <Ctx.Provider
      value={{ user, login, logout, balance, txns, credit, debit, redeem, toast, notify }}
    >
      {children}
    </Ctx.Provider>
  )
}
