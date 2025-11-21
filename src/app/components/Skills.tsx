
"use client";

import { skills } from '../data/skills'
import { IconMap } from './Icons'
import { motion } from 'framer-motion'


export default function Skills(){
return (
<section id="skills" className="py-16">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-2xl font-semibold">Technologies</h2>
<p className="mt-2 text-sm text-proGray">A quick overview of tools I use daily.</p>
<div className="mt-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
{skills.map(s => {
const Icon = IconMap[s.icon] || (()=> <div />)
return (
<motion.div whileHover={{ scale:1.03 }} key={s.id} className="p-3 border rounded-lg flex flex-col items-center gap-2 bg-white">
<div className="text-2xl"><Icon /></div>
<div className="text-xs text-proGray">{s.name}</div>
</motion.div>
)
})}
</div>
</div>
</section>
)
}