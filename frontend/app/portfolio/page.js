'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ExternalLink, Award, Users, Target, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Portfolio() {
  const { t } = useLanguage();
  
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "E-Commerce",
      description: "Full-featured online store with payment integration, inventory management, and analytics dashboard.",
      tags: ["Next.js", "MongoDB", "Stripe", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop"
    },
    {
      title: "Healthcare Portal",
      category: "Web Application",
      description: "Patient management system with appointment scheduling, medical records, and telemedicine features.",
      tags: ["React", "Node.js", "PostgreSQL", "WebRTC"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
    },
    {
      title: "Restaurant Website",
      category: "Web Design",
      description: "Modern, responsive website with online ordering, table reservations, and menu management.",
      tags: ["Next.js", "Tailwind CSS", "API Integration"],
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop"
    },
    {
      title: "Real Estate Platform",
      category: "Web Application",
      description: "Property listing platform with advanced search, virtual tours, and agent management system.",
      tags: ["React", "Express", "MongoDB", "Google Maps API"],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
    },
    {
      title: "Educational Platform",
      category: "E-Learning",
      description: "Online learning platform with course management, video streaming, and progress tracking.",
      tags: ["Next.js", "MongoDB", "AWS S3", "Stripe"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop"
    },
    {
      title: "Fitness App",
      category: "Mobile Web App",
      description: "Progressive web app for fitness tracking, workout plans, and nutrition monitoring.",
      tags: ["React", "PWA", "Firebase", "Chart.js"],
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop"
    }
  ];

  const stats = [
    {
      icon: Target,
      number: "100+",
      label: t('portfolio.projectsDelivered')
    },
    {
      icon: Users,
      number: "50+",
      label: t('portfolio.happyClients')
    },
    {
      icon: Award,
      number: "15+",
      label: t('portfolio.industriesServed')
    },
    {
      icon: TrendingUp,
      number: "95%",
      label: t('portfolio.clientSatisfaction')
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
              {t('portfolio.title')}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              {t('portfolio.subtitle')}
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary font-heading">{t('portfolio.ourImpact')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2 font-heading">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <Badge className="absolute top-4 right-4 bg-white/90 text-primary">{project.category}</Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2 font-heading">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full group/btn">
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">{t('portfolio.wantProject')}</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {t('portfolio.wantProjectDesc')}
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-blue-50 text-lg px-8 py-6 rounded-lg shadow-xl">
              {t('portfolio.startProject')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
