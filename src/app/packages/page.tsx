import PackageCard from "@/components/package-card";
import { allPackages } from "@/lib/data";

export default function PackagesPage() {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-12">
                    <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                        <span className="halloween-gradient">Our Halloween Horror Packages 🎃</span>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                        We've curated a collection of spine-tingling haunted travel experiences. Find the perfect spooky adventure that awaits you... 👻
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allPackages.map((pkg) => (
                        <PackageCard key={pkg.id} {...pkg} />
                    ))}
                </div>
            </div>
        </div>
    );
}