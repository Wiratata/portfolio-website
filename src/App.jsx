import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import NavBar from './components/NavBar.component';
import Home from './components/HomePage.component';
import About from './components/About.component';
import Contact from './components/Contact.component';
import Portfolio from './components/Portfolio.component';
import NotFound from './components/NotFound.component';
import Footer from './components/Footer.component';
import ScrollToTop from './components/ScrollToTop';

const Site = () => (
  <div className="site">
    <a href="#main" className="skip-link">Skip to content</a>
    <NavBar />
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </div>
);

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <ScrollToTop />
      <Site />
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
