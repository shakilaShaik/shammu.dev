import { site } from '../data/site'


export function About(){
return (
<section id="about" className="py-20 border-t">
<div className="max-w-4xl mx-auto px-6">
<h2 className="text-2xl font-semibold">About me</h2>
<p className="mt-4 text-slate-700">I am a full-stack developer who focuses on delivering production-ready systems. I enjoy designing robust APIs, building delightful frontends and automating releases so teams can ship confidently. Outside work, I love open-source and mentoring early-career engineers.</p>


<div className="mt-6 grid grid-cols-2 gap-6">
<div className="p-4 border rounded-lg">
<div className="text-xs text-proGray">Experience</div>
<div className="font-semibold mt-1">2 years</div>
</div>
<div className="p-4 border rounded-lg">
<div className="text-xs text-proGray">Availability</div>
<div className="font-semibold mt-1">Open to contract & full-time</div>
</div>
</div>
</div>
</section>
)
}


export function ContactSection(){
return (
<section id="contact" className="py-20">
<div className="max-w-3xl mx-auto px-6">
<h2 className="text-2xl font-semibold">Contact</h2>
<p className="mt-2 text-sm text-proGray">If you have a brand, collaboration, or development opportunity — reach out.</p>


<form className="mt-6 grid grid-cols-1 gap-4">
<input placeholder="Your name" className="input p-3 border rounded-lg" />
<input placeholder="Your email" className="input p-3 border rounded-lg" />
<textarea placeholder="Message" className="input p-3 border rounded-lg h-36" />
<div className="flex items-center justify-between">
<div className="text-sm text-proGray">Or email: <span className="text-slate-700">{site.contact.email}</span></div>
<button type="button" className="px-4 py-2 rounded-lg bg-slate-900 text-white">Send message</button>
</div>
</form>


</div>
</section>
)
}


export function Footer(){
return (
<footer className="py-12 border-t">
<div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
<div className="text-sm text-proGray">© {new Date().getFullYear()} {site.name}</div>
<div className="flex gap-4 text-sm text-proGray">GitHub · LinkedIn · Email</div>
</div>
</footer>
)
}