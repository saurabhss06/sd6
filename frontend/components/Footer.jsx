'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gray-900 dark:bg-black/40 text-gray-300 backdrop-blur-lg border-t border-gray-800 dark:border-gray-700">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4 animate-fade-in">
            <div className="inline-block bg-white rounded-lg p-3 shadow-lg group">
              <img 
                src="/logo-transparent.png" 
                alt="shreejadigitech" 
                className="h-12 w-auto transform group-hover:scale-105 transition-all duration-300"
              />
            </div>
            <p className="text-sm">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 className="font-heading font-semibold text-white mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 inline-block">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 inline-block">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 inline-block">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 inline-block">
                  {t('nav.portfolio')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 inline-block">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-heading font-semibold text-white mb-4">{t('footer.services')}</h3>
            <ul className="space-y-2">
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.webDesign')}</li>
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.webAppDev')}</li>
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.ecommerce')}</li>
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.digitalTransform')}</li>
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.responsive')}</li>
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.database')}</li>
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.cloud')}</li>
              <li className="text-sm hover:text-secondary transition-colors duration-300 hover:translate-x-1 block">{t('services.security')}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-heading font-semibold text-white mb-4">{t('footer.contactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm hover:text-secondary transition-colors duration-300">
                <Mail className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <a href="mailto:contact@shreejadigitaltech.com" className="hover:text-secondary transition-colors">
                  contact@shreejadigitaltech.com
                </a>
              </li>
              <li className="flex items-start space-x-2 text-sm">
                <Phone className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-start space-x-2 text-sm">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="w-8 h-8 bg-gray-800 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-primary hover:to-secondary transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-primary hover:to-secondary transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-primary hover:to-secondary transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 text-center text-sm animate-fade-in">
          <p>&copy; {new Date().getFullYear()} {t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
