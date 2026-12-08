import { LangProvider } from './i18n.jsx';
import { useReveal, useScrollUI, useVideoSpeed } from './hooks/usePageEffects.js';
import { IconSprite } from './components/Icons.jsx';
import AnnounceBar from './components/AnnounceBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Trust from './components/Trust.jsx';
import StoryIntro from './components/StoryIntro.jsx';
import Story from './components/Story.jsx';
import Tagline from './components/Tagline.jsx';
import About from './components/About.jsx';
import Founder from './components/Founder.jsx';
import RiceFinder from './components/RiceFinder.jsx';
import Varieties from './components/Varieties.jsx';
import Gallery from './components/Gallery.jsx';
import Band from './components/Band.jsx';
import OurPromise from './components/Promise.jsx';
import Satake from './components/Satake.jsx';
import ByProducts from './components/ByProducts.jsx';
import Faq from './components/Faq.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import CallDialog from './components/CallDialog.jsx';
import ActionBar from './components/ActionBar.jsx';

/* The loading screen lives in index.html (it must show before this code has loaded). */
function Page() {
  useVideoSpeed();
  useReveal();
  useScrollUI();
  return (
    <>
      <IconSprite />
      <div className="sprog" id="sprog" aria-hidden="true"></div>
      <AnnounceBar />
      <Header />
      <main id="top">
        <Hero />
        <Trust />
        <StoryIntro />
        <Story />
        <Tagline />
        <About />
        <Founder />
        <RiceFinder />
        <Varieties />
        <Gallery />
        <Band />
        <OurPromise />
        <Satake />
        <ByProducts />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <ActionBar />
      <CallDialog />
    </>
  );
}

export default function App() {
  return <LangProvider><Page /></LangProvider>;
}
