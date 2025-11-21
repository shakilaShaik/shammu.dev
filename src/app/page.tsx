import { About, ContactSection, Footer } from "./components/AboutContactFooter";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";



export default function Page(){
return (
<main>
<Navbar />
<Hero />
<Skills />
<Projects />
<Services />
<About />
<ContactSection />
<Footer />
</main>
)
}
