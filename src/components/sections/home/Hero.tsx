'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Target } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Streamlined Technology Solutions',
  subtitle:
    'Smart, focused solutions that simplify your digital experience and deliver measurable results. No complexity, just clarity.',
  ctaText: 'Get Started',
  ctaHref: '/contact',
  secondaryCtaText: 'Learn More',
  secondaryCtaHref: '/about',
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/32c8f3f416e3a3935f631b984a5156d7.svg',
  logoAlt: 'Company Logo',
  features: [
    {
      icon: 'Zap',
      title: 'Efficient',
      description: 'Streamlined processes that save time',
    },
    {
      icon: 'Shield',
      title: 'Reliable',
      description: 'Dependable solutions you can trust',
    },
    {
      icon: 'Target',
      title: 'Focused',
      description: 'Precision-built for your needs',
    },
  ],
  badge: 'Technology Solutions',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-5 w-5" />;
      case 'Shield':
        return <Shield className="h-5 w-5" />;
      case 'Target':
        return <Target className="h-5 w-5" />;
      default:
        return <Zap className="h-5 w-5" />;
    }
  };

  return (
    <section id="hero" className="bg-background text-foreground min-h-screen flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-12">
            <Image
              src={config.logoUrl}
              alt={config.logoAlt}
              width={120}
              height={48}
              className="h-16 md:h-20 lg:h-24 w-auto object-contain"
              data-editable-src="logoUrl"
            />
          </div>

          {/* Main Content */}
          <div className="text-center space-y-8">
            {/* Badge */}
            <div
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Badge
                variant="secondary"
                className="bg-muted text-muted-foreground px-4 py-2 text-sm font-medium"
              >
                <span data-editable="badge">{config.badge}</span>
              </Badge>
            </div>

            {/* Title */}
            <div
              className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
            </div>

            {/* Subtitle */}
            <div
              className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-medium group"
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryClick}
                  className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-medium"
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>
            </div>

            {/* Features */}
            <div
              className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-16">
                {config.features.map((feature, idx) => (
                  <Card
                    key={idx}
                    className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors duration-300"
                  >
                    <CardContent className="p-6 text-center space-y-3">
                      <div className="flex justify-center text-primary">
                        {getIcon(feature.icon)}
                      </div>
                      <h3 className="font-semibold text-lg">
                        <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        <span data-editable={`features[${idx}].description`}>
                          {feature.description}
                        </span>
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
