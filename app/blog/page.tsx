"use client";

import { useState } from "react";
import { Search, Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TextReveal } from "@/components/ui/text-reveal";
import { HoverCardEffect } from "@/components/ui/hover-card-effect";
import Link from "next/link";
import Image from "next/image";

const categories = [
  "All",
  "GST Updates",
  "Tax Planning",
  "Compliance",
  "Business Tips",
  "Regulations",
];

const blogPosts = [
  {
    id: 1,
    title: "GST Rate Changes for FY 2024-25: What Businesses Need to Know",
    excerpt:
      "Comprehensive guide to the latest GST rate modifications and their impact on different business sectors.",
    author: "Rajesh Kumar",
    date: "2024-01-15",
    category: "GST Updates",
    tags: ["GST", "Tax Rates", "Business"],
    featured: true,
    readTime: "8 min read",
    image: "/blog-gst-updates.png",
  },
  {
    id: 2,
    title: "Income Tax Deductions Every Small Business Should Know",
    excerpt:
      "Maximize your tax savings with these essential deductions available for small businesses and startups.",
    author: "Priya Sharma",
    date: "2024-01-12",
    category: "Tax Planning",
    tags: ["Income Tax", "Deductions", "Small Business"],
    featured: false,
    readTime: "6 min read",
    image: "/blog-tax-deductions.png",
  },
  {
    id: 3,
    title: "Digital Compliance: E-invoicing and E-way Bills Simplified",
    excerpt:
      "Step-by-step guide to implementing digital compliance measures for seamless business operations.",
    author: "Amit Patel",
    date: "2024-01-10",
    category: "Compliance",
    tags: ["E-invoicing", "E-way Bills", "Digital"],
    featured: false,
    readTime: "10 min read",
    image: "/blog-digital-compliance.png",
  },
  {
    id: 4,
    title: "Annual Return Filing: Common Mistakes to Avoid",
    excerpt:
      "Learn about the most frequent errors in annual return filing and how to prevent them.",
    author: "Sneha Gupta",
    date: "2024-01-08",
    category: "Compliance",
    tags: ["Annual Returns", "Filing", "Mistakes"],
    featured: false,
    readTime: "7 min read",
    image: "/blog-annual-returns.png",
  },
  {
    id: 5,
    title: "Tax Planning Strategies for the New Financial Year",
    excerpt:
      "Effective tax planning strategies to optimize your financial position for the upcoming year.",
    author: "Vikram Singh",
    date: "2024-01-05",
    category: "Tax Planning",
    tags: ["Tax Planning", "Financial Year", "Strategy"],
    featured: false,
    readTime: "9 min read",
    image: "/blog-tax-planning.png",
  },
  {
    id: 6,
    title: "Understanding TDS: A Complete Guide for Businesses",
    excerpt:
      "Everything you need to know about Tax Deducted at Source and its implications for your business.",
    author: "Meera Joshi",
    date: "2024-01-03",
    category: "Business Tips",
    tags: ["TDS", "Tax Deduction", "Business Guide"],
    featured: false,
    readTime: "12 min read",
    image: "/blog-tds-guide.png",
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const featuredPost = filteredPosts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <TextReveal>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Tax Insights & Updates
            </h1>
          </TextReveal>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stay informed with the latest tax regulations, compliance updates,
            and business insights from our expert team.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="px-4 mb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section className="px-4 mb-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8">Featured Article</h2>
            <HoverCardEffect>
              <Card className="overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <Image
                      src={featuredPost.image || "/placeholder.svg"}
                      alt={featuredPost.title}
                      width={600}
                      height={400}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-1/2 p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary">{featuredPost.category}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      {featuredPost.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>{featuredPost.author}</span>
                        <Calendar className="w-4 h-4 ml-2" />
                        <span>
                          {new Date(featuredPost.date).toLocaleDateString()}
                        </span>
                      </div>
                      <Link href={`/blog/${featuredPost.id}`}>
                        <Button>
                          Read More <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </HoverCardEffect>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <HoverCardEffect key={post.id}>
                <Card className="overflow-hidden h-full">
                  <div className="aspect-video relative">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {post.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg leading-tight">
                      {post.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <User className="w-3 h-3" />
                        <span>{post.author}</span>
                      </div>
                      <Link href={`/blog/${post.id}`}>
                        <Button variant="ghost" size="sm">
                          Read More <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </Link>
                    </div>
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
