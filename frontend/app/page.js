'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Monitor, Smartphone, ShoppingCart, TrendingUp, Star, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Monitor,
      title: t('home.webDesign'),
      description: t('home.webDesignDesc')
    },
    {
      icon: Smartphone,
      title: t('home.webAppDev'),
      description: t('home.webAppDevDesc')
    },
    {
      icon: ShoppingCart,
      title: t('home.ecommerce'),
      description: t('home.ecommerceDesc')
    },
    {
      icon: TrendingUp,
      title: t('home.digitalTransform'),
      description: t('home.digitalTransformDesc')
    }
  ];

  const testimonials = [
    {
      name: t('testimonials.t1.name'),
      company: t('testimonials.t1.company'),
      text: t('testimonials.t1.text'),
      rating: 5
    },
    {
      name: t('testimonials.t2.name'),
      company: t('testimonials.t2.company'),
      text: t('testimonials.t2.text'),
      rating: 5
    },
    {
      name: t('testimonials.t3.name'),
      company: t('testimonials.t3.company'),
      text: t('testimonials.t3.text'),
      rating: 5
    }
  ];

  const stats = [
    { number: "100+", label: t('home.projectsCompleted') },
    { number: "50+", label: t('home.happyClients') },
    { number: "5+", label: t('home.yearsExperience') },
    { number: "24/7", label: t('home.supportAvailable') }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary text-white py-20 md:py-32 overflow-hidden">
        {/* Blurred Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center blur-[2px] opacity-70"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/35 to-secondary/40"></div>
        </div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 z-0"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading drop-shadow-lg">
              {t('home.heroTitle')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 drop-shadow-md">
              {t('home.heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-softwhite text-primary hover:bg-blue-50 text-lg px-8 py-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  {t('home.getWebsite')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="bg-transparent border-2 border-softwhite text-softwhite hover:bg-softwhite hover:text-primary text-lg px-8 py-6 rounded-lg transition-all duration-300">
                  {t('home.exploreServices')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10"></div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-accent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-heading">{stat.number}</div>
                <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">{t('home.whoWeAre')}</h2>
            <p className="text-lg text-muted-foreground">
              {t('home.whoWeAreDesc')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-heading">{t('home.expertTeam')}</h3>
                <p className="text-muted-foreground">{t('home.expertTeamDesc')}</p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-heading">{t('home.customSolutions')}</h3>
                <p className="text-muted-foreground">{t('home.customSolutionsDesc')}</p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-heading">{t('home.provenResults')}</h3>
                <p className="text-muted-foreground">{t('home.provenResultsDesc')}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">{t('home.ourServices')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('home.ourServicesDesc')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-softwhite">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4 shadow-lg">
                      <Icon className="h-8 w-8 text-softwhite" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 font-heading">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Link href="/services" className="text-primary hover:text-secondary font-medium inline-flex items-center transition-colors">
                      {t('home.learnMore')} <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">{t('home.whatClientsSay')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('home.whatClientsSayDesc')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg bg-softwhite">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold font-heading">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">{t('home.readyTransform')}</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {t('home.readyTransformDesc')}
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-softwhite text-primary hover:bg-blue-50 text-lg px-8 py-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
              {t('home.getStartedToday')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
