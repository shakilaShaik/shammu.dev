
"use client"

import { Briefcase, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'


export default function Services(){
const svc = [
{ id: 'f', title: 'Frontend Engineering', desc: 'React, Next.js, TypeScript — performance and accessibility.' , icon: Briefcase},
{ id: 'b', title: 'Backend & APIs', desc: 'Secure APIs, auth, DB design and background processing.', icon: Cpu},
{ id: 'c', title: 'CI/CD & DevOps', desc: 'Pipelines, containerization and infra automation.', icon: Cpu}
]


return (
<section id="services" className="py-20">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-2xl font-semibold">What I do</h2>
<p className="mt-2 text-sm text-proGray">Frontend, Backend and CI/CD services tailored for startups and products.</p>
<div className="mt-6 grid md:grid-cols-3 gap-6">
{svc.map(s => (
<motion.div whileHover={{ scale:1.02 }} key={s.id} className="p-6 border rounded-xl bg-white">
<div className="flex items-center gap-3">
<s.icon />
<div className="font-semibold">{s.title}</div>
</div>
<p className="mt-2 text-sm text-proGray">{s.desc}</p>
</motion.div>
))}
</div>
</div>
</section>
)
}