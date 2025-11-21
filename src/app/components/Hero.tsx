
"use client";

import { motion } from 'framer-motion'
import { site } from '../data/site'


export default function Hero(){
return (
<section id="home" className="py-28">
<div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
<motion.div initial={{ y: 12, opacity: 0 }} animate={{ y:0, opacity:1 }} transition={{ duration: 0.6 }}>
<h1 className="text-4xl md:text-5xl font-extrabold leading-tight">{site.name}</h1>
<p className="mt-4 text-lg text-proGray">{site.tagline}</p>
<p className="mt-6 text-slate-700 max-w-prose">I build polished frontends, resilient backends and automated CI/CD pipelines that keep releases safe and frequent. I enjoy taking ideas from concept to production with clear tests, monitoring and deploys.</p>
<div className="mt-6 flex gap-3">
<a href="#contact" className="btn-primary">Hire / Collaborate</a>
<a href="#projects" className="btn-outline">View Work</a>
</div>
<div className="mt-6 text-sm text-proGray">Skills: React · Next.js · Node · Python · Docker · GitHub Actions · AWS</div>
</motion.div>


<motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.6 }}>
<div className="w-full h-64 border rounded-2xl bg-gradient-to-br from-softGray to-white flex items-center justify-center shadow-sm">
<div className="text-center">
<div className="h-24 w-24 rounded-full bg-white border flex items-center justify-center mx-auto">👩‍💻</div>
<div className="mt-4 text-proGray">Personal / Project Image</div>
</div>
</div>


<div className="mt-6 grid grid-cols-3 gap-3">
{/* cleaned cards replaced with compact badges */}
<div className="h-16 rounded-lg border bg-white flex items-center justify-center text-xs text-proGray">Fast Deploys</div>
<div className="h-16 rounded-lg border bg-white flex items-center justify-center text-xs text-proGray">Type Safe APIs</div>
<div className="h-16 rounded-lg border bg-white flex items-center justify-center text-xs text-proGray">Monitoring</div>
</div>
</motion.div>
</div>
</section>
)
}