import BlogCard from "@/components/blog-card";
import { blogPosts } from "@/lib/data";

export default function BlogsPage() {
    return (
        <div className="bg-secondary/40 py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                        <span className="halloween-gradient">From Our Haunted Travel Journal 🦇</span>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                        Spine-chilling stories, eerie encounters, and ghostly tales from the haunted destinations around the world.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <BlogCard key={post.id} {...post} />
                    ))}
                </div>
            </div>
        </div>
    );
}
