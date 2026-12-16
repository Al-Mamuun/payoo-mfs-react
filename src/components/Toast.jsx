import { useApp } from '../context.jsx'
export default function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div key={toast.key} className={`toast ${toast.type}`}>
      {toast.msg}
    </div>
  )
}
