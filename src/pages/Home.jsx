import { Link } from 'react-router-dom'
import Shell from '../components/Shell.jsx'
import TxnList from '../components/TxnList.jsx'

export default function Home() {
  return (
    <Shell>
      <div className="sec-head">
        <h2>Latest Payment</h2>
        <Link to="/transactions" className="view-all">View All</Link>
      </div>
      <TxnList limit={4} />
    </Shell>
  )
}
