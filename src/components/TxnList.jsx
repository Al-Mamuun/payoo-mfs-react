import { useApp } from '../context.jsx'
import { Kebab, WalletSmall } from './Icons.jsx'

export default function TxnList({ limit }) {
  const { txns } = useApp()
  return (
    <div className="txn-list">
      {txns.slice(0, limit).map((t) => (
        <div className="txn" key={t.id}>
          <div className="txn-l">
            <div className="txn-ic"><WalletSmall /></div>
            <div>
              <div className="txn-t">{t.title}</div>
              <div className="txn-d">{t.time}</div>
            </div>
          </div>
          <Kebab />
        </div>
      ))}
    </div>
  )
}
