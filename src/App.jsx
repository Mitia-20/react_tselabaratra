// import './App.css'
import Navbar from './components/navbar';
import Hero from './components/hero';
import Statistique from './components/statique';
import Head from './components/head';
import Carte from './components/carte';
import About from './components/about';
import Faqs from './components/faq';
import Produits from './components/produit';
import Temoignage from './components/témoignage';
import Contact from './components/contact';
import Footer from './components/footer';

export default function App() {

  return (
    <div className='space-y-22.5'>
      <Navbar/>
      <Hero/>
      <Statistique/>
      <Head/>
      <Carte/>
      <About/>
      <Faqs/>
      <Produits/>
      <Temoignage/>
      <Contact/>
      <Footer/>
    </div>

    
  );
  }