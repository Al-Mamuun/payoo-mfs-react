import Shell from '../components/Shell.jsx'
import TxnList from '../components/TxnList.jsx'

export default function Transactions() {
  return (
    <Shell active="transactions">
      <div className="sec-head"><h2>Latest Transactions</h2></div>
      <TxnList />
    </Shell>
  )
}
