import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/header/Header.jsx';
import Footer from './components/footer/Footer.jsx';
import HeroSection from './components/main_/hero/HeroSection.jsx';
import Discount from './components/main_/discount/DiscountSection.jsx';
import SwitchSection from './components/main_/switchSection/SwitchSection.jsx';
import PlansSection from './components/main_/plans/PlansSection.jsx';
import CompaniesSection from './components/main_/companies/CompaniesSection.jsx';
import TheHubSection from './components/main_/theHub/TheHubSection.jsx';
import SimpleSection from './components/main_/simple/SimpleSection.jsx';
import './styles/Main.css';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <HeroSection />
    <Discount />
    <SwitchSection />
    <PlansSection />
    <CompaniesSection />
    <TheHubSection />
    <SimpleSection />
    <Footer />
  </StrictMode>
);
