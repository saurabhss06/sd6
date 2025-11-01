'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Check, Star, Zap, Crown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Packages() {
  const { t } = useLanguage();

  const packages = [
    {
      name: t('packages.silver'),
      icon: Star,
      price: "₹9,999",
      pricePrefix: null,
      popular: false,
      features: [
        t('packages.silverFeature1'),
        t('packages.silverFeature2'),
        t('packages.silverFeature3'),
        t('packages.silverFeature4'),
        t('packages.silverFeature5'),
        t('packages.silverFeature6'),
        t('packages.silverFeature7')
      ],
      gradient: "from-gray-400 to-gray-600",
      bgGradient: "from-gray-50 to-gray-100"
    },
    {
      name: t('packages.gold'),
      icon: Zap,
      price: "₹14,999",
      pricePrefix: t('packages.startsFrom'),
      popular: true,
      features: [
        t('packages.goldFeature1'),
        t('packages.goldFeature2'),
        t('packages.goldFeature3'),
        t('packages.goldFeature4'),
        t('packages.goldFeature5'),
        t('packages.goldFeature6'),
        t('packages.goldFeature7'),
        t('packages.goldFeature8'),
        t('packages.goldFeature9'),
        t('packages.goldFeature10'),
        t('packages.goldFeature11'),
        t('packages.goldFeature12')
      ],
      gradient: "from-yellow-400 to-yellow-600",
      bgGradient: "from-yellow-50 to-yellow-100"
    },
    {
      name: t('packages.platinum'),
      icon: Crown,
      price: "₹24,999",
      pricePrefix: t('packages.startsFrom'),
      popular: false,
      features: [
        t('packages.platinumFeature1'),
        t('packages.platinumFeature2'),
        t('packages.platinumFeature3'),
        t('packages.platinumFeature4'),
        t('packages.platinumFeature5'),
        t('packages.platinumFeature6'),
        t('packages.platinumFeature7'),
        t('packages.platinumFeature8'),
        t('packages.platinumFeature9'),
        t('packages.platinumFeature10')
      ],
      gradient: "from-purple-400 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 z-0"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading drop-shadow-lg">
              {t('packages.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 drop-shadow-md">
              {t('packages.subtitle')}
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10"></div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon;
              return (
                <Card 
                  key={index} 
                  className={`relative border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                    pkg.popular 
                      ? 'border-yellow-400 shadow-xl scale-105 md:scale-110' 
                      : 'border-gray-200 hover:border-primary'
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-4 py-1 text-sm font-semibold shadow-lg">
                        {t('packages.mostPopular')}
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className={`text-center pb-8 bg-gradient-to-br ${pkg.bgGradient} rounded-t-lg`}>
                    <div className={`w-16 h-16 bg-gradient-to-br ${pkg.gradient} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-heading mb-2">{pkg.name}</CardTitle>
                    <div className="mb-2">
                      {pkg.pricePrefix && (
                        <div className="text-sm text-muted-foreground mb-1">{pkg.pricePrefix}</div>
                      )}
                      <div className="text-4xl font-bold text-primary">{pkg.price}</div>
                    </div>
                    <CardDescription className="text-muted-foreground">
                      {index === 2 ? t('packages.platinumDesc') : t('packages.perWebsite')}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="pt-6 pb-6">
                    <ul className="space-y-3">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  
                  <CardFooter className="pt-0">
                    <Link href="/contact" className="w-full">
                      <Button 
                        className={`w-full ${
                          pkg.popular 
                            ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700' 
                            : 'bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary'
                        } text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                      >
                        {t('packages.choosePackage')}
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          {/* Additional Info */}
          <div className="max-w-4xl mx-auto mt-16 text-center">
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-2 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 font-heading text-primary">
                  {t('packages.customSolutionTitle')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('packages.customSolutionDesc')}
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white shadow-lg">
                    {t('packages.contactUs')}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary font-heading">
              {t('packages.faqTitle')}
            </h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('packages.faq1Q')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t('packages.faq1A')}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('packages.faq2Q')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t('packages.faq2A')}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('packages.faq3Q')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t('packages.faq3A')}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
