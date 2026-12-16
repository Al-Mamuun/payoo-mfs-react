import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import FormPage from './pages/FormPage.jsx'
import Transactions from './pages/Transactions.jsx'
import Toast from './components/Toast.jsx'

const forms = {
  'add-money': {
    title: 'Add Money',
    active: 'add-money',
    fields: [
      { name: 'bank', label: 'Select A Bank', type: 'select', placeholder: 'Select bank', options: ['Dutch-Bangla Bank', 'BRAC Bank', 'City Bank', 'Islami Bank', 'Sonali Bank'] },
      { name: 'account', label: 'Bank Account Number', placeholder: 'Enter 11 digit account number', digits: 11 },
      { name: 'amount', label: 'Amount to Add', placeholder: 'Add Amount to withdraw', amount: true },
      { name: 'pin', label: 'Pin Number', placeholder: 'Enter 4 digit pin number', digits: 4, secret: true },
    ],
    button: 'Add Money',
    action: (v, app) => app.credit(+v.amount, 'Bank Deposit') && app.notify(`$${v.amount} added from ${v.bank}`),
  },
  cashout: {
    title: 'Cash Out',
    active: 'cashout',
    fields: [
      { name: 'agent', label: 'Agent Number', placeholder: 'Enter 11 digit number', digits: 11 },
      { name: 'amount', label: 'Amount', placeholder: 'Enter amount to withdraw', amount: true },
      { name: 'pin', label: 'Pin Number', placeholder: 'Enter 4 digit pin number', digits: 4, secret: true },
    ],
    button: 'Withdraw Money',
    action: (v, app) => app.debit(+v.amount, 'Cash Out') && app.notify(`$${v.amount} withdrawn`),
  },
  'send-money': {
    title: 'Send Money',
    active: 'send-money',
    fields: [
      { name: 'account', label: 'User Account Number', placeholder: 'Enter 11 digit number', digits: 11 },
      { name: 'amount', label: 'Amount', placeholder: 'Enter amount to transfer', amount: true },
      { name: 'pin', label: 'Pin Number', placeholder: 'Enter 4 digit pin number', digits: 4, secret: true },
    ],
    button: 'Send Now',
    action: (v, app) => app.debit(+v.amount, 'Send Money') && app.notify(`$${v.amount} sent to ${v.account}`),
  },
  bonus: {
    title: 'Get Bonus',
    active: 'bonus',
    fields: [{ name: 'coupon', label: 'Enter Bonus Coupon', placeholder: 'Enter your coupon', text: true }],
    button: 'Get Bonus',
    action: (v, app) => app.redeem(v.coupon),
  },
  'pay-bill': {
    title: 'Pay Bill',
    active: 'pay-bill',
    fields: [
      { name: 'biller', label: 'Select To Pay', type: 'select', placeholder: 'Select biller', options: ['Electricity Bill', 'Gas Bill', 'Water Bill', 'Internet Bill', 'Mobile Recharge'] },
      { name: 'account', label: 'Biller Account Number', placeholder: 'Enter account number', digits: 11 },
      { name: 'amount', label: 'Amount to Pay', placeholder: 'Add Amount to pay', amount: true },
      { name: 'pin', label: 'Pin Number', placeholder: 'Enter 4 digit pin number', digits: 4, secret: true },
    ],
    button: 'Pay Now',
    action: (v, app) => app.debit(+v.amount, v.biller) && app.notify(`${v.biller} paid: $${v.amount}`),
  },
}

function Private({ children }) {
  const { user } = useApp()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const { user } = useApp()
  return (
    <div className="phone">
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/" element={<Private><Home /></Private>} />
        {Object.entries(forms).map(([path, cfg]) => (
          <Route key={path} path={`/${path}`} element={<Private><FormPage cfg={cfg} /></Private>} />
        ))}
        <Route path="/transactions" element={<Private><Transactions /></Private>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </div>
  )
}
