import Link from 'next/link';
import Image from 'next/image';
import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary/40 border-t border-orange-900/30">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          <div className="flex justify-center space-x-6 text-muted-foreground">
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
            <Link href="/packages" className="hover:text-primary transition-colors">Packages</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            <Link href="/blogs" className="hover:text-primary transition-colors">Blog</Link>
          </div>
          <div className="flex justify-center md:justify-end space-x-4">
            <a href="https://www.instagram.com/eesha_travels_?igsh=YTJsYTMzZHdjYWd2" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-orange-900/30 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Eesha Travels. All rights reserved. 👻 Happy Halloween! 🎃</p>
        </div>
      </div>
    </footer>
  );
}
