'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Target, Eye, Lightbulb, Users, Award, HeartHandshake, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  
  const values = [
    {
      icon: Lightbulb,
      title: t('about.innovation'),
      description: t('about.innovationDesc')
    },
    {
      icon: Users,
      title: t('about.clientFocused'),
      description: t('about.clientFocusedDesc')
    },
    {
      icon: Award,
      title: t('about.quality'),
      description: t('about.qualityDesc')
    },
    {
      icon: HeartHandshake,
      title: t('about.collaboration'),
      description: t('about.collaborationDesc')
    }
  ];

  const whyChoose = [
    {
      icon: CheckCircle2,
      title: t('about.experiencedTeam'),
      description: t('about.experiencedTeamDesc')
    },
    {
      icon: CheckCircle2,
      title: t('about.customSolutionsTitle'),
      description: t('about.customSolutionsDesc')
    },
    {
      icon: CheckCircle2,
      title: t('about.ongoingSupport'),
      description: t('about.ongoingSupportDesc')
    },
    {
      icon: CheckCircle2,
      title: t('about.provenTrack'),
      description: t('about.provenTrackDesc')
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
              {t('about.title')}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-4 font-heading text-primary">{t('about.mission')}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.missionDesc')}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold mb-4 font-heading text-secondary">{t('about.vision')}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.visionDesc')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-primary font-heading">{t('about.ourStory')}</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p className="leading-relaxed">
                {t('about.storyPara1')}
              </p>
              <p className="leading-relaxed">
                {t('about.storyPara2')}
              </p>
              <p className="leading-relaxed">
                {t('about.storyPara3')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">{t('about.coreValues')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('about.coreValuesDesc')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-softwhite">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Icon className="h-8 w-8 text-softwhite" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 font-heading">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">{t('about.whyChoose')}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {whyChoose.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg bg-softwhite">
                  <CardContent className="p-6 flex gap-4">
                    <div className="flex-shrink-0">
                      <Icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 font-heading">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">{t('home.readyTransform')}</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {t('home.readyTransformDesc')}
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-blue-50 text-lg px-8 py-6 rounded-lg shadow-xl">
              {t('home.getStartedToday')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
