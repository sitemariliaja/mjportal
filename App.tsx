
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { CategoryPage } from './pages/CategoryPage';
import { ArticlePage } from './pages/ArticlePage';
import { WhoWeAre } from './pages/WhoWeAre';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfUse } from './pages/TermsOfUse';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AdminDashboard } from './pages/AdminDashboard';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Ads } from './components/Ads';
import { Menu, X, Facebook, Instagram, Twitter, Youtube, User } from 'lucide-react';
import { SiteStats } from './types';

const Header = () => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = dateTime.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  
  const formattedTime = dateTime.toLocaleTimeString('pt-BR');

  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4 md:py-6">
        <div className="relative flex flex-col items-center">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center w-14 h-14 bg-black text-white rounded-lg text-2xl font-bold logo-font shadow-lg">
            MJ
          </div>
          
          <Link to="/" className="text-center group">
            <h1 className="text-4xl md:text-6xl font-bold text-red-600 logo-font mb-1 tracking-tighter">
              MARÍLIAJÁ
            </h1>
            <p className="text-[10px] md:text-sm font-light tracking-[0.2em] uppercase text-gray-800 border-t border-gray-100 pt-1">
              O site de notícias de Marília e região
            </p>
          </Link>
          
          <div className="mt-3 text-[10px] md:text-xs text-gray-500 font-medium uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-full">
            {formattedDate} | <span className="text-red-600">{formattedTime}</span>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-3 text-[9px] md:text-xs font-bold uppercase tracking-wider text-gray-400">
          <Link to="/privacidade" className="hover:text-red-600 transition-colors">Privacidade</Link>
          <span>•</span>
          <Link to="/termos" className="hover:text-red-600 transition-colors">Termos</Link>
          <span>•</span>
          <Link to="/login" className="hover:text-red-600 transition-colors flex items-center gap-1"><User size={10}/> Login</Link>
        </div>
      </div>
    </header>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Polícia', path: '/polícia' },
    { name: 'Política', path: '/política' },
    { name: 'Mundo', path: '/mundo' },
    { name: 'Cidade', path: '/cidade' },
    { name: 'Quem Somos', path: '/quem-somos' },
    { name: 'Contato', path: '/contato' },
  ];

  return (
    <nav className="bg-black text-white shadow-xl">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-12 md:h-14">
          <div className="hidden md:flex items-center gap-6 lg:gap-8 h-full w-full justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`h-full flex items-center px-3 lg:px-4 font-bold text-[11px] lg:text-sm uppercase tracking-widest transition-all hover:bg-red-600 ${
                  location.pathname === link.path ? 'bg-red-600' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="md:hidden flex items-center justify-between w-full">
            <span className="font-bold text-red-600 logo-font text-lg">MJ</span>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-6 py-4 text-xs font-bold uppercase border-b border-gray-800 hover:bg-red-600"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-3xl font-bold logo-font text-red-600 mb-4">MARÍLIAJÁ</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Sua melhor fonte de informação sobre Marília e toda a região. Jornalismo com ética, rapidez e compromisso social.
            </p>
            <div className="flex gap-4 mt-6">
              <Facebook className="hover:text-red-600 cursor-pointer transition-colors" />
              <Instagram className="hover:text-red-600 cursor-pointer transition-colors" />
              <Twitter className="hover:text-red-600 cursor-pointer transition-colors" />
              <Youtube className="hover:text-red-600 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div className="flex flex-col items-center">
            <h4 className="font-bold uppercase tracking-widest mb-6 border-b-2 border-red-600 pb-2">Links Úteis</h4>
            <ul className="space-y-3 text-sm text-gray-400 font-bold uppercase">
              <li><Link to="/polícia" className="hover:text-white transition-colors">Polícia</Link></li>
              <li><Link to="/política" className="hover:text-white transition-colors">Política</Link></li>
              <li><Link to="/cidade" className="hover:text-white transition-colors">Cidade</Link></li>
              <li><Link to="/mundo" className="hover:text-white transition-colors">Mundo</Link></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <h4 className="font-bold uppercase tracking-widest mb-6 border-b-2 border-red-600 pb-2">Suporte</h4>
            <ul className="space-y-3 text-sm text-gray-400 text-center md:text-right">
              <li><Link to="/privacidade" className="hover:text-white transition-colors uppercase font-bold">Privacidade</Link></li>
              <li><Link to="/termos" className="hover:text-white transition-colors uppercase font-bold">Termos de Uso</Link></li>
              <li><Link to="/contato" className="hover:text-white transition-colors uppercase font-bold">Fale Conosco</Link></li>
              <li className="pt-4 text-white font-bold">Email: sitemariliaja@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-xs text-gray-500">
          <p className="mb-4">MARÍLIAJÁ - @2026 - Portal de Notícias</p>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 font-bold text-gray-300">
              Desenvolvido por TOMSOFT <span className="bg-red-600 text-white px-1 rounded text-[10px]">TS</span>
            </div>
            <p>Todos os direitos reservados. Contato: 14 98138-6184</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const VisitorTracker = () => {
  const location = useLocation();

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const statsStr = localStorage.getItem('mj_site_stats');
    let stats: SiteStats = statsStr ? JSON.parse(statsStr) : { dailyVisits: {} };
    
    if (!stats.dailyVisits) stats.dailyVisits = {};
    
    stats.dailyVisits[today] = (stats.dailyVisits[today] || 0) + 1;
    localStorage.setItem('mj_site_stats', JSON.stringify(stats));
  }, [location.pathname]);

  return null;
};

export default function App() {
  return (
    <Router>
      <VisitorTracker />
      <div className="min-h-screen flex flex-col">
        {/* Agora o Header e o Navbar rolam com o site */}
        <div>
          <Header />
          <Navbar />
        </div>
        
        <Ads position="top" />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/:categoryId" element={<CategoryPage />} />
            <Route path="/noticia/:id" element={<ArticlePage />} />
            <Route path="/quem-somos" element={<WhoWeAre />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/privacidade" element={<PrivacyPolicy />} />
            <Route path="/termos" element={<TermsOfUse />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registrar" element={<Register />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>

        <Ads position="bottom" />
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
