import { notFound } from "next/navigation";
import { Calendar, User, Clock, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { HoverCardEffect } from "@/components/ui/hover-card-effect";
import Link from "next/link";
import Image from "next/image";

// Mock blog post data - in a real app, this would come from a CMS or database
const getBlogPost = (id: string) => {
  const posts = {
    "1": {
      id: 1,
      title: "GST Rate Changes for FY 2024-25: What Businesses Need to Know",
      content: `
        <p>The Goods and Services Tax (GST) landscape continues to evolve, and the financial year 2024-25 brings several important rate changes that businesses need to understand and implement.</p>
        
        <h2>Key Rate Changes</h2>
        <p>The GST Council has announced several rate modifications that will impact various sectors:</p>
        
        <h3>Reduced Rates</h3>
        <ul>
          <li>Electric vehicles: Reduced from 12% to 5%</li>
          <li>Solar panels: Reduced from 18% to 12%</li>
          <li>Certain medical devices: Reduced from 18% to 12%</li>
        </ul>
        
        <h3>Increased Rates</h3>
        <ul>
          <li>Luxury items above ₹10 lakhs: Increased to 28%</li>
          <li>Certain tobacco products: Additional cess applied</li>
        </ul>
        
        <h2>Impact on Different Sectors</h2>
        <p>These changes will have varying impacts across different business sectors. Manufacturing companies dealing with electric vehicles and solar panels will benefit from reduced input costs, while luxury goods retailers need to adjust their pricing strategies.</p>
        
        <h2>Implementation Timeline</h2>
        <p>All rate changes are effective from April 1, 2024. Businesses have a 30-day grace period to update their systems and processes.</p>
        
        <h2>Action Items for Businesses</h2>
        <ol>
          <li>Update your accounting software with new tax rates</li>
          <li>Revise pricing strategies for affected products</li>
          <li>Train your accounts team on the new rates</li>
          <li>Review existing contracts and agreements</li>
          <li>Communicate changes to customers and suppliers</li>
        </ol>
        
        <p>For detailed guidance on implementing these changes in your business, consult with our tax experts who can provide personalized advice based on your specific industry and requirements.</p>
      `,
      author: "Rajesh Kumar",
      date: "2024-01-15",
      category: "GST Updates",
      tags: ["GST", "Tax Rates", "Business"],
      readTime: "8 min read",
      image: "/blog-gst-updates.png",
    },
  };

  return posts[id as keyof typeof posts] || null;
};

const relatedPosts = [
  {
    id: 2,
    title: "Income Tax Deductions Every Small Business Should Know",
    image: "/blog-tax-deductions.png",
    category: "Tax Planning",
  },
  {
    id: 3,
    title: "Digital Compliance: E-invoicing and E-way Bills Simplified",
    image: "/blog-digital-compliance.png",
    category: "Compliance",
  },
  {
    id: 4,
    title: "Annual Return Filing: Common Mistakes to Avoid",
    image: "/blog-annual-returns.png",
    category: "Compliance",
  },
];

export default async function BlogPostPage({
  params,
}: {
  params: { id: string };
}) {
  // Await params to ensure it's fully resolved if it's a proxy
  const resolvedParams = await params;
  const post = getBlogPost(resolvedParams.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative pt-32 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>

          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">{post.category}</Badge>
            <span className="text-sm text-muted-foreground">
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {post.title}
          </h1>

          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="px-4 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video relative rounded-lg overflow-hidden">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 mb-16">
        <div className="max-w-4xl mx-auto">
          <div
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      {/* Tags */}
      <section className="px-4 mb-16">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-lg font-semibold mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <HoverCardEffect key={relatedPost.id}>
                <Card className="overflow-hidden">
                  <div className="aspect-video relative">
                    <Image
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <Badge variant="outline" className="text-xs mb-2">
                      {relatedPost.category}
                    </Badge>
                    <h3 className="font-semibold text-sm leading-tight mb-3">
                      {relatedPost.title}
                    </h3>
                    <Link href={`/blog/${relatedPost.id}`}>
                      <Button variant="ghost" size="sm" className="p-0 h-auto">
                        Read More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </HoverCardEffect>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
