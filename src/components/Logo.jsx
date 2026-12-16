import logo from '../assets/logo.png'
import logoFull from '../assets/logo-full.png'

// Small mark used in the header (60x48 in Figma)
export function Mark({ width = 60, height = 48 }) {
  return <img src={logo} alt="Payoo" width={width} height={height} style={{ objectFit: 'contain' }} />
}

// Full logo used on the login page
export function LogoFull() {
  return (
    <div className="logo-full">
      <img src={logoFull} alt="Payoo – Easy Pay | Secure Pay" />
    </div>
  )
}
