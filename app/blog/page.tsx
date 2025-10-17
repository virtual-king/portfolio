
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'React', 'Web Development', 'UX Design', 'JavaScript', 'Tutorial'];

  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable React Applications",
      excerpt: "Learn best practices for creating maintainable and scalable React applications with modern tools and techniques. This comprehensive guide covers component architecture, state management, and performance optimization.",
      content: "Full article content here...",
      date: "December 15, 2024",
      readTime: "5 min read",
      category: "React",
      author: "John Doe",
      image: "Modern React development setup, code editor interface, clean development environment, programming workspace, React components visualization, professional coding setup"
    },
    {
      id: 2,
      title: "The Future of Web Development",
      excerpt: "Exploring emerging trends in web development including AI integration, WebAssembly, and new JavaScript frameworks. Discover what's coming next in the world of web technology.",
      content: "Full article content here...",
      date: "December 10, 2024",n
      readTime: "7 min read",
      category: "Web Development",
      author: "John Doe",
      image: "Futuristic web development concept, modern technology interface, innovative coding environment, next-generation web tools, professional tech workspace"
    },
    {
      id: 3,
      title: "Designing Better User Experiences",
      excerpt: "A comprehensive guide to UX design principles that can transform how users interact with your applications. Learn about user research, wireframing, and usability testing.",
      content: "Full article content here...",
      date: "December 5, 2024",
      readTime: "6 min read",
      category: "UX Design",
      author: "John Doe",
      image: "UX design process, user interface wireframes, design thinking methodology, user experience research, modern design workflow, professional design studio"
    },
    {
      id: 4,
      title: "Advanced JavaScript Patterns",
      excerpt: "Deep dive into advanced JavaScript patterns and techniques that will make your code more efficient and maintainable. Cover closures, modules, and functional programming concepts.",
      content: "Full article content here...",
      date: "November 28, 2024",
      readTime: "8 min read",
      category: "JavaScript",
      author: "John Doe",
      image: "Advanced JavaScript coding patterns, clean code structure, modern JavaScript development, programming best practices, code optimization techniques"
    },
    {
      id: 5,
      title: "Getting Started with Next.js",
      excerpt: "A beginner-friendly tutorial on building your first Next.js application. Learn about routing, API routes, and deployment strategies for modern web applications.",
      content: "Full article content here...",
      date: "November 20, 2024",
      readTime: "10 min read",
      category: "Tutorial",
      author: "John Doe",
      image: "Next.js tutorial setup, beginner-friendly coding environment, step-by-step development process, modern web framework tutorial, learning programming"
    },
    {
      id: 6,
      title: "Optimizing Web Performance",
      excerpt: "Essential techniques for improving your website's performance. Learn about image optimization, code splitting, caching strategies, and Core Web Vitals.",
      content: "Full article content here...",
      date: "November 15, 2024",
      readTime: "9 min read",
      category: "Web Development",
      author: "John Doe",
      image: "Web performance optimization, website speed analysis, performance metrics dashboard, fast loading website, optimization tools and techniques"
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            My <span className="text-blue-600 dark:text-blue-400">Blog</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Sharing insights, tutorials, and thoughts on web development, design, and technology
          </p>
        </div>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white dark:bg-blue-500'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7Bpost.image%7D&width=400&height=200&seq=blog-post-${post.id}&orientation=landscape`}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900 px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Link href={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <span>By {post.author}</span>
                  <span>{post.date}</span>
                </div>
                <Link href={`/blog/${post.id}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    Read More
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600 dark:text-gray-300">
              No posts found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
