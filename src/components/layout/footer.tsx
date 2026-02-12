import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const quickLinks = [
  { href: '/story', label: 'Our Story' },
  { href: '/rooms', label: 'Accommodations' },
  { href: '/dining', label: 'Dining & Bar' },
  { href: '#', label: 'Events & Weddings' },
  { href: '#', label: 'Gallery' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Mail, href: 'mailto:stay@suryavanshi.com', label: 'Email' },
];

export function Footer() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'footer-map');

  return (
    <footer className="bg-card text-foreground pt-20 pb-10 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary tracking-widest uppercase">Suryavanshi</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A heritage homestay dedicated to preserving the culture and warmth of our city. Experience hospitality as it was meant to be.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-border pb-2 inline-block">Explore</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-border pb-2 inline-block">Contact Us</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start">
                <MapPin className="text-primary mr-3 text-lg shrink-0 mt-1" />
                <span>12 Heritage Lane, Old City District,<br />Jaipur, Rajasthan 302001</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-primary mr-3 text-lg shrink-0" />
                <span>+91 987 654 3210</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-primary mr-3 text-lg shrink-0" />
                <span>stay@suryavanshi.com</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-border pb-2 inline-block">Find Us</h4>
            {mapImage && (
              <div className="rounded-lg overflow-hidden h-32 w-full bg-secondary relative group cursor-pointer">
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  data-ai-hint={mapImage.imageHint}
                  fill
                  className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <span className="bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded shadow-lg uppercase">
                    View on Map
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Suryavanshi Heritage Homestay. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
