import Link from 'next/link'
import { Menu } from 'lucide-react'
import { site } from '../data/site'


export default function Navbar(){
return (
<header className="fixed w-full bg-white/70 backdrop-blur z-40 border-b">
<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
<div className="text-lg font-semibold">{site.name}</div>
<nav className="hidden md:flex gap-6 text-sm text-proGray">
<a href="#home" className="hover:text-slate900">Home</a>
<a href="#projects" className="hover:text-slate900">Projects</a>
<a href="#services" className="hover:text-slate900">Services</a>
<a href="#about" className="hover:text-slate900">About</a>
<a href="#contact" className="hover:text-slate900">Contact</a>
</nav>
<div className="md:hidden text-proGray"><Menu /></div>
</div>
</header>
)
}