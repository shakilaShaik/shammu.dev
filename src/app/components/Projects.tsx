
"use client";

import { projects } from '../data/projects'
import { motion } from 'framer-motion'


export default function Projects(){
return (
<section id="projects" className="py-20 border-t">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-2xl font-semibold">Selected Projects</h2>
<p className="mt-2 text-sm text-proGray">A curated list of projects showcasing frontend, backend and infrastructure work.</p>
<div className="mt-6 grid md:grid-cols-3 gap-6">
{projects.map(p => (
<motion.article whileHover={{ y:-6, boxShadow: '0 10px 30px rgba(15,23,42,0.08)' }} key={p.id} className="p-6 border rounded-2xl bg-white">
<div className="flex items-start justify-between">
<div>
<div className="font-semibold">{p.title}</div>
<div className="mt-2 text-sm text-proGray">{p.tech.join(' · ')}</div>
</div>
<div className="text-sm text-proGray">{p.date}</div>
</div>
<p className="mt-4 text-sm text-slate-700">{p.short}</p>
<div className="mt-4 text-xs text-proGray">{p.links.github ? '• GitHub' : ''} {p.links.demo ? ' · Demo' : ''}</div>
</motion.article>
))}
</div>
</div>
</section>
)
}