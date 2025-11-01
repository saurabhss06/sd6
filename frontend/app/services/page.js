'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Monitor, Smartphone, ShoppingCart, TrendingUp, Tablet, Database, Cloud, Shield, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Services() {
  const { t } = useLanguage();
  
  const mainServices = [
    {
      icon: Monitor,
      title: t('services.webDesign'),
      description: t('services.webDesignDesc'),
      features: [
        t('services.responsive'),
        'UI/UX ' + t('services.design'),
        'Brand Integration',
        'Mobile-first',
        'SEO-friendly'
      ]
    },
    {
      icon: Smartphone,
      title: t('services.webAppDev'),
      description: t('services.webAppDevDesc'),
      features: [
        'Custom Functionality',
        t('services.database') + ' Integration',
        'API Development',
        'Performance Optimization',
        'Scalable Architecture'
      ]
    },
    {
      icon: ShoppingCart,
      title: t('services.ecommerce'),
      description: t('services.ecommerceDesc'),
      features: [
        'Payment Gateway Integration',
        'Product Management',
        'Order Tracking',
        'Customer Portal',
        'Analytics Dashboard'
      ]
    },
    {
      icon: TrendingUp,
      title: t('services.digitalTransform'),
      description: t('services.digitalTransformDesc'),
      features: [
        'Business Analysis',
        'Digital Strategy',
        'Process Automation',
        'Data Migration',
        'Training & Support'
      ]
    }
  ];

  const additionalServices = [
    {
      icon: Tablet,
      title: t('services.responsive'),
      description: t('services.responsiveDesc')
    },
    {
      icon: Database,
      title: t('services.database'),
      description: t('services.databaseDesc')
    },
    {
      icon: Cloud,
      title: t('services.cloud'),
      description: t('services.cloudDesc')
    },
    {
      icon: Shield,
      title: t('services.security'),
      description: t('services.securityDesc')
    }
  ];

  const process = [
    {
      number: "01",
      title: t('services.discovery'),
      description: t('services.discoveryDesc')
    },
    {
      number: "02",
      title: t('services.design'),
      description: t('services.designDesc')
    },
    {
      number: "03",
      title: t('services.development'),
      description: t('services.developmentDesc')
    },
    {
      number: "04",
      title: t('services.launch'),
      description: t('services.launchDesc')
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading">
              {t('services.title')}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-6 shadow-lg">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4 font-heading">{service.title}</h2>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 font-heading">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">{t('services.process')}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {process.map((step, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg relative">
                <CardContent className="p-6">
                  <div className="text-6xl font-bold text-primary/20 absolute top-4 right-4 font-heading">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-heading relative z-10">{step.title}</h3>
                  <p className="text-muted-foreground text-sm relative z-10">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">{t('services.readyStart')}</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {t('services.readyStartDesc')}
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-blue-50 text-lg px-8 py-6 rounded-lg shadow-xl">
              {t('services.contactToday')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
