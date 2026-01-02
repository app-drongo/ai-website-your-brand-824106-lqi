'use client';

import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/32c8f3f416e3a3935f631b984a5156d7.svg',
  logoAlt: 'Company Logo',
  companyName: 'TechFlow',
  tagline:
    'Streamlined technology solutions that simplify your digital experience and drive results.',

  // Company Section
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Section
  legalTitle: 'Legal',
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Contact Info
  contactTitle: 'Contact',
  email: 'hello@techflow.com',
  phone: '+1 (555) 123-4567',
  address: 'San Francisco, CA',

  // Social Links
  socialTitle: 'Follow Us',
  socialLinks: [
    { platform: 'GitHub', href: 'https://github.com', icon: 'github' },
    { platform: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  ],

  // Copyright
  copyrightText: '© 2024 TechFlow. All rights reserved.',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on our streamlined solutions.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Github className="h-5 w-5" />;
    }
  };

  return (
    <section id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src={config.logoUrl}
                  alt={config.logoAlt}
                  width={32}
                  height={32}
                  className="h-8 w-auto object-contain"
                  data-editable-src="logoUrl"
                />
                <span className="text-xl font-semibold text-foreground" data-editable="companyName">
                  {config.companyName}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed" data-editable="tagline">
                {config.tagline}
              </p>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4" data-editable="companyTitle">
                {config.companyTitle}
              </h3>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4" data-editable="legalTitle">
                {config.legalTitle}
              </h3>
              <ul className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h3 className="font-semibold text-foreground mb-4" data-editable="contactTitle">
                {config.contactTitle}
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <span data-editable="email">{config.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span data-editable="phone">{config.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4
                  className="font-medium text-foreground mb-3 text-sm"
                  data-editable="socialTitle"
                >
                  {config.socialTitle}
                </h4>
                <div className="flex gap-2">
                  {config.socialLinks.map((social, idx) => (
                    <Button
                      key={idx}
                      variant="ghost"
                      size="sm"
                      className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                      onClick={() => handleLinkClick(social.href)}
                      data-editable-href={`socialLinks[${idx}].href`}
                      data-href={social.href}
                    >
                      {renderSocialIcon(social.icon)}
                      <span className="sr-only" data-editable={`socialLinks[${idx}].platform`}>
                        {social.platform}
                      </span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Copyright */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground" data-editable="copyrightText">
              {config.copyrightText}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Built with precision and care</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
