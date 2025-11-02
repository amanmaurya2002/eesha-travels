import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MapPin, Wallet, Headset, LockKeyhole } from 'lucide-react';
import PackageCard from '@/components/package-card';
import FeatureCard from '@/components/feature-card';
import { featuredPackages, travelMoments } from '@/lib/data';

const whyChooseUsFeatures = [
  {
    icon: <MapPin className="h-6 w-6" />,
    title: 'Handpicked Destinations',
    description: 'Travel to the most beautiful and unique places around the world.',
  },
  {
    icon: <Wallet className="h-6 w-6" />,
    title: 'Affordable Packages',
    description: 'Get the best value for your money without compromising on quality.',
  },
  {
    icon: <Headset className="h-6 w-6" />,
    title: '24/7 Travel Assistance',
    description: 'Our team is always here to help you, any time of the day.',
  },
  {
    icon: <LockKeyhole className="h-6 w-6" />,
    title: 'Easy & Secure Booking',
    description: 'Book your dream vacation with our simple and secure process.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        <Image
          src="https://picsum.photos/1920/1080"
          alt="Spooky haunted destination"
          fill
          className="object-cover -z-10 brightness-30 saturate-150"
          data-ai-hint="spooky haunted destination with pumpkins and fog"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-transparent to-orange-900/40 -z-10"></div>
        <div className="container mx-auto px-4 animate-fade-in">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg animate-float">
            <span className="halloween-gradient">Discover Your Haunted Adventure</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
            Your journey to spine-tingling experiences begins here... 👻
          </p>
          <div className="">
            <Button
              asChild
              className="px-10 h-14 text-lg bg-gradient-to-r from-orange-600 to-purple-600 hover:from-orange-500 hover:to-purple-500 text-white border-2 border-orange-400 active:scale-95 transition-all duration-150 ease-out touch-manipulation animate-pulse-orange"
            >
              <Link href="/book">
                Book Your Spooky Trip Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="why-us" className="py-16 md:py-24 bg-background border-y border-orange-900/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-foreground text-center">
                <span className="halloween-gradient">Why Choose Us? 🎃</span>
              </h2>
              <p className="text-muted-foreground mb-8 text-lg text-center">
                We are passionate about creating the most spine-tingling travel experiences. Our expertise and dedication ensure that every haunted trip you take with us is seamless, thrilling, and tailored just for you.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {whyChooseUsFeatures.map((feature) => (
                  <FeatureCard key={feature.title} {...feature} />
                ))}
              </div>
            </div>
            <div className="relative h-64 md:h-[500px] rounded-lg overflow-hidden shadow-2xl border-2 border-orange-900/30">
                <Image src="https://picsum.photos/600/800" alt="Spooky travel experience" className="object-cover brightness-90 saturate-150" fill data-ai-hint="spooky haunted travel experience"/>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-packages" className="py-16 md:py-24 bg-secondary/40 border-y border-orange-900/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
            <span className="halloween-gradient">Halloween Horror Packages 👻</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            Explore our most spine-chilling travel packages, designed to give you an unforgettable haunted experience.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} {...pkg} />
            ))}
          </div>
          <Button asChild size="lg" className="mt-12" variant="outline">
            <Link href="/packages">View All Packages</Link>
          </Button>
        </div>
      </section>

      <section id="travel-moments" className="py-16 md:py-24 bg-background border-y border-orange-900/30">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="halloween-gradient">Haunted Travel Moments 🦇</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            A collection of spine-tingling journeys and eerie experiences from ghost hunters like you.
          </p>
          <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-6 gap-4 space-y-4">
            {travelMoments.map((moment, index) => (
              <div key={index} className="overflow-hidden rounded-lg shadow-lg break-inside-avoid">
                <Image
                  src={moment.src}
                  alt={`Travel moment ${index + 1}`}
                  width={400}
                  height={600}
                  className="w-full h-auto object-cover transform hover:scale-105 active:scale-[1.02] transition-transform duration-300 ease-out touch-manipulation"
                  data-ai-hint={moment.hint}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
