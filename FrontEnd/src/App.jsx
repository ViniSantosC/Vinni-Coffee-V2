import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Cliente1 from './pages/Cliente1'
import Cliente2 from './pages/Cliente2'
import Cliente3 from './pages/Cliente3'
import Cliente4 from './pages/Cliente4'
import Cliente5 from './pages/Cliente5'
import Cliente6 from './pages/Cliente6'

const styles = { '/': 'style.css', '/cliente1': 'cliente1.css', '/cliente2': 'cliente2.css', '/cliente3': 'cliente3.css', '/cliente4': 'cliente4.css', '/cliente5': 'cliente5.css', '/cliente6': 'cliente6.css' }
function PageStyles() { const { pathname } = useLocation(); useEffect(() => { const previous = document.getElementById('page-style'); previous?.remove(); const link = document.createElement('link'); link.id = 'page-style'; link.rel = 'stylesheet'; link.href = `/styles/${styles[pathname] || styles['/']}`; document.head.appendChild(link); return () => link.remove() }, [pathname]); return null }
export default function App() { return <><PageStyles /><Routes><Route path="/" element={<Home />} /><Route path="/cliente1" element={<Cliente1 />} /><Route path="/cliente2" element={<Cliente2 />} /><Route path="/cliente3" element={<Cliente3 />} /><Route path="/cliente4" element={<Cliente4 />} /><Route path="/cliente5" element={<Cliente5 />} /><Route path="/cliente6" element={<Cliente6 />} /></Routes></> }
