import { Outlet, Link, useLocation } from 'react-router-dom'
export default function App(){
  const { pathname } = useLocation()
  return (<div>
    <nav className="nav">
      <Link to="/signup" className={pathname==='/signup'?'font-bold':''}>Sign Up</Link>
      <Link to="/login" className={pathname==='/login'?'font-bold':''}>Login (MFA)</Link>
      <Link to="/new-job" className={pathname==='/new-job'?'font-bold':''}>New Job</Link>
      <Link to="/providers" className={pathname==='/providers'?'font-bold':''}>Providers</Link>
      <Link to="/checkout" className={pathname==='/checkout'?'font-bold':''}>Checkout</Link>
      <Link to="/rate" className={pathname==='/rate'?'font-bold':''}>Rate</Link>
    </nav>
    <main className="container mx-auto p-4"><Outlet/></main>
  </div>)
}
