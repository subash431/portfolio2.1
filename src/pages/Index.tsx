import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import ContactSection from '@/components/sections/ContactSection';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Full Stack Web Developer | Portfolio - Crafting Scalable Web Solutions</title>
        <meta name="description" content="Professional Full Stack Web Developer specializing in React, Next.js, and modern web technologies. Building scalable, high-performance web applications and digital solutions." />
        <meta name="keywords" content="Full Stack Developer, Web Developer, React Developer, Next.js, JavaScript, Portfolio" />
        <meta property="og:title" content="Full Stack Web Developer Portfolio" />
        <meta property="og:description" content="Crafting scalable, high-performance web solutions with modern technologies." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://yourportfolio.com" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <ServicesSection />
          <ProjectsSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
