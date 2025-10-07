
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

interface BlogPostData {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  image: string;
}

export default function BlogPost({ postId }: { postId: string }) {
  const [post, setPost] = useState<BlogPostData | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostData[]>([]);

  useEffect(() => {
    const blogPosts: BlogPostData[] = [
      {
        id: 1,
        title: "Building Scalable React Applications",
        excerpt: "Learn best practices for creating maintainable and scalable React applications with modern tools and techniques.",
        content: `
          <h2>Introduction</h2>
          <p>Building scalable React applications is crucial for long-term success in web development. As your application grows, maintaining code quality and performance becomes increasingly challenging.</p>
          
          <h2>Component Architecture</h2>
          <p>A well-structured component architecture is the foundation of any scalable React application. Start by creating a clear folder structure that separates concerns and makes your codebase easy to navigate.</p>
          
          <h3>Folder Structure Best Practices</h3>
          <ul>
            <li>Group components by feature rather than by type</li>
            <li>Create shared components in a separate directory</li>
            <li>Use index files to simplify imports</li>
            <li>Separate business logic from presentation logic</li>
          </ul>
          
          <h2>State Management</h2>
          <p>Proper state management is essential for scalable applications. Consider using Context API for simple state sharing and libraries like Redux Toolkit for complex state management needs.</p>
          
          <h2>Performance Optimization</h2>
          <p>Implement performance optimization techniques early in your development process:</p>
          <ul>
            <li>Use React.memo for component memoization</li>
            <li>Implement code splitting with React.lazy</li>
            <li>Optimize bundle size with tree shaking</li>
            <li>Use useMemo and useCallback for expensive operations</li>
          </ul>
          
          <h2>Testing Strategy</h2>
          <p>A comprehensive testing strategy ensures your application remains stable as it scales. Implement unit tests, integration tests, and end-to-end tests to cover all aspects of your application.</p>
          
          <h2>Conclusion</h2>
          <p>Building scalable React applications requires careful planning and adherence to best practices. By following these guidelines, you'll create applications that can grow with your business needs while maintaining high performance and code quality.</p>
        `,
        date: "December 15, 2024",
        readTime: "5 min read",
        category: "React",
        author: "John Doe",
        image: "Modern React development setup, code editor interface, clean development environment, programming workspace, React components visualization, professional coding setup"
      },
      {
        id: 2,
        title: "The Future of Web Development",
        excerpt: "Exploring emerging trends in web development including AI integration, WebAssembly, and new JavaScript frameworks.",
        content: `
          <h2>The Evolution of Web Development</h2>
          <p>Web development has come a long way since the early days of static HTML pages. Today, we're witnessing rapid evolution in technologies and methodologies that are reshaping how we build web applications.</p>
          
          <h2>AI Integration in Web Development</h2>
          <p>Artificial Intelligence is becoming increasingly integrated into web development workflows. From AI-powered code completion to automated testing and deployment, AI is transforming how developers work.</p>
          
          <h3>Current AI Applications</h3>
          <ul>
            <li>Code generation and completion tools</li>
            <li>Automated bug detection and fixing</li>
            <li>Intelligent content optimization</li>
            <li>User experience personalization</li>
          </ul>
          
          <h2>WebAssembly: The Game Changer</h2>
          <p>WebAssembly (WASM) is opening new possibilities for web applications by allowing near-native performance in browsers. This technology enables developers to run code written in languages like C++, Rust, and Go directly in web browsers.</p>
          
          <h2>Emerging JavaScript Frameworks</h2>
          <p>The JavaScript ecosystem continues to evolve with new frameworks and libraries that address modern development challenges:</p>
          <ul>
            <li>Server-side rendering improvements</li>
            <li>Better developer experience</li>
            <li>Enhanced performance optimization</li>
            <li>Improved tooling and debugging</li>
          </ul>
          
          <h2>The Rise of Edge Computing</h2>
          <p>Edge computing is bringing server-side logic closer to users, reducing latency and improving user experience. This shift is changing how we architect web applications and distribute content.</p>
          
          <h2>Conclusion</h2>
          <p>The future of web development is exciting and full of possibilities. By staying informed about these emerging trends and continuously learning new technologies, developers can build better, faster, and more engaging web experiences.</p>
        `,
        date: "December 10, 2024",
        readTime: "7 min read",
        category: "Web Development",
        author: "John Doe",
        image: "Futuristic web development concept, modern technology interface, innovative coding environment, next-generation web tools, professional tech workspace"
      },
      {
        id: 3,
        title: "Designing Better User Experiences",
        excerpt: "A comprehensive guide to UX design principles that can transform how users interact with your applications.",
        content: `
          <h2>Understanding User Experience Design</h2>
          <p>User Experience (UX) design is the process of creating products that provide meaningful and relevant experiences to users. It involves understanding user needs, behaviors, and motivations to design interfaces that are both functional and delightful.</p>
          
          <h2>Core UX Design Principles</h2>
          <p>Successful UX design is built on fundamental principles that guide decision-making throughout the design process.</p>
          
          <h3>User-Centered Design</h3>
          <p>Always put the user at the center of your design decisions. Understand their goals, frustrations, and context of use to create solutions that truly serve their needs.</p>
          
          <h3>Consistency and Standards</h3>
          <p>Maintain consistency in your design patterns, interactions, and visual elements. Users should be able to predict how your interface will behave based on their previous experiences.</p>
          
          <h2>The UX Design Process</h2>
          <p>A structured approach to UX design ensures that you create effective solutions:</p>
          <ul>
            <li>Research and Discovery</li>
            <li>User Persona Development</li>
            <li>Information Architecture</li>
            <li>Wireframing and Prototyping</li>
            <li>Usability Testing</li>
            <li>Iteration and Refinement</li>
          </ul>
          
          <h2>Research Methods</h2>
          <p>Effective UX design relies on solid research to understand user needs and validate design decisions:</p>
          <ul>
            <li>User interviews and surveys</li>
            <li>Usability testing sessions</li>
            <li>Analytics and behavior tracking</li>
            <li>A/B testing and experiments</li>
          </ul>
          
          <h2>Measuring UX Success</h2>
          <p>Track key metrics to evaluate the effectiveness of your UX design:</p>
          <ul>
            <li>Task completion rates</li>
            <li>Time on task</li>
            <li>Error rates and recovery</li>
            <li>User satisfaction scores</li>
            <li>Conversion rates</li>
          </ul>
          
          <h2>Conclusion</h2>
          <p>Great UX design is an ongoing process that requires continuous learning, testing, and refinement. By following these principles and methods, you can create experiences that not only meet user needs but exceed their expectations.</p>
        `,
        date: "December 5, 2024",
        readTime: "6 min read",
        category: "UX Design",
        author: "John Doe",
        image: "UX design process, user interface wireframes, design thinking methodology, user experience research, modern design workflow, professional design studio"
      },
      {
        id: 4,
        title: "Advanced JavaScript Patterns",
        excerpt: "Deep dive into advanced JavaScript patterns and techniques that will make your code more efficient and maintainable.",
        content: `
          <h2>Mastering Advanced JavaScript</h2>
          <p>JavaScript is a powerful language with many advanced features and patterns that can help you write more efficient and maintainable code. This guide explores some of the most important advanced concepts every JavaScript developer should know.</p>
          
          <h2>Closures and Lexical Scope</h2>
          <p>Closures are one of JavaScript's most powerful features, allowing functions to access variables from their outer scope even after the outer function has finished executing.</p>
          
          <h3>Practical Closure Applications</h3>
          <ul>
            <li>Creating private variables and methods</li>
            <li>Function factories and currying</li>
            <li>Event handlers and callbacks</li>
            <li>Module patterns</li>
          </ul>
          
          <h2>Asynchronous JavaScript Patterns</h2>
          <p>Modern JavaScript applications heavily rely on asynchronous operations. Understanding promises, async/await, and other async patterns is crucial for building responsive applications.</p>
          
          <h3>Promise Patterns</h3>
          <ul>
            <li>Promise chaining and composition</li>
            <li>Error handling with catch</li>
            <li>Promise.all and Promise.race</li>
            <li>Custom promise implementations</li>
          </ul>
          
          <h2>Functional Programming Concepts</h2>
          <p>Functional programming principles can make your JavaScript code more predictable and easier to test:</p>
          <ul>
            <li>Pure functions and immutability</li>
            <li>Higher-order functions</li>
            <li>Function composition</li>
            <li>Currying and partial application</li>
          </ul>
          
          <h2>Design Patterns in JavaScript</h2>
          <p>Understanding common design patterns helps you write better structured and more maintainable code:</p>
          <ul>
            <li>Module pattern and revealing module pattern</li>
            <li>Observer pattern for event handling</li>
            <li>Factory pattern for object creation</li>
            <li>Singleton pattern for shared resources</li>
          </ul>
          
          <h2>Performance Optimization</h2>
          <p>Advanced JavaScript techniques for optimizing performance:</p>
          <ul>
            <li>Debouncing and throttling</li>
            <li>Memoization for expensive operations</li>
            <li>Event delegation</li>
            <li>Lazy loading and code splitting</li>
          </ul>
          
          <h2>Conclusion</h2>
          <p>Mastering these advanced JavaScript patterns will significantly improve your ability to write efficient, maintainable, and scalable code. Practice implementing these patterns in your projects to become a more effective JavaScript developer.</p>
        `,
        date: "November 28, 2024",
        readTime: "8 min read",
        category: "JavaScript",
        author: "John Doe",
        image: "Advanced JavaScript coding patterns, clean code structure, modern JavaScript development, programming best practices, code optimization techniques"
      },
      {
        id: 5,
        title: "Getting Started with Next.js",
        excerpt: "A beginner-friendly tutorial on building your first Next.js application.",
        content: `
          <h2>Introduction to Next.js</h2>
          <p>Next.js is a powerful React framework that makes building full-stack web applications easier and more efficient. It provides features like server-side rendering, static site generation, and API routes out of the box.</p>
          
          <h2>Setting Up Your First Next.js Project</h2>
          <p>Getting started with Next.js is straightforward. You can create a new project using the create-next-app command.</p>
          
          <h3>Installation and Setup</h3>
          <ul>
            <li>Install Node.js and npm</li>
            <li>Create a new Next.js project</li>
            <li>Understand the project structure</li>
            <li>Run the development server</li>
          </ul>
          
          <h2>Understanding Next.js Routing</h2>
          <p>Next.js uses file-based routing, which means your folder structure directly corresponds to your application's routes.</p>
          
          <h3>Routing Features</h3>
          <ul>
            <li>Static and dynamic routes</li>
            <li>Nested routing</li>
            <li>Route parameters</li>
            <li>Catch-all routes</li>
          </ul>
          
          <h2>Pages and Components</h2>
          <p>Learn how to create pages and components in Next.js:</p>
          <ul>
            <li>Creating page components</li>
            <li>Using layouts and shared components</li>
            <li>Styling with CSS modules</li>
            <li>Adding metadata and SEO</li>
          </ul>
          
          <h2>Data Fetching</h2>
          <p>Next.js provides several methods for fetching data:</p>
          <ul>
            <li>getStaticProps for static generation</li>
            <li>getServerSideProps for server-side rendering</li>
            <li>Client-side data fetching</li>
            <li>API routes for backend functionality</li>
          </ul>
          
          <h2>Deployment</h2>
          <p>Deploy your Next.js application to production:</p>
          <ul>
            <li>Building for production</li>
            <li>Deploying to Vercel</li>
            <li>Other deployment options</li>
            <li>Performance optimization</li>
          </ul>
          
          <h2>Conclusion</h2>
          <p>Next.js is an excellent choice for building modern web applications. Its developer-friendly features and performance optimizations make it a popular choice among developers. Start with a simple project and gradually explore more advanced features as you become more comfortable with the framework.</p>
        `,
        date: "November 20, 2024",
        readTime: "10 min read",
        category: "Tutorial",
        author: "John Doe",
        image: "Next.js tutorial setup, beginner-friendly coding environment, step-by-step development process, modern web framework tutorial, learning programming"
      },
      {
        id: 6,
        title: "Optimizing Web Performance",
        excerpt: "Essential techniques for improving your website's performance.",
        content: `
          <h2>Why Web Performance Matters</h2>
          <p>Web performance directly impacts user experience, search engine rankings, and conversion rates. Slow websites frustrate users and hurt business outcomes.</p>
          
          <h2>Core Web Vitals</h2>
          <p>Google's Core Web Vitals are essential metrics for measuring user experience:</p>
          <ul>
            <li>Largest Contentful Paint (LCP)</li>
            <li>First Input Delay (FID)</li>
            <li>Cumulative Layout Shift (CLS)</li>
          </ul>
          
          <h2>Image Optimization</h2>
          <p>Images often account for the majority of a webpage's size. Optimize them for better performance:</p>
          <ul>
            <li>Choose the right image format</li>
            <li>Implement responsive images</li>
            <li>Use lazy loading</li>
            <li>Optimize image compression</li>
          </ul>
          
          <h2>Code Optimization</h2>
          <p>Optimize your JavaScript and CSS for better performance:</p>
          <ul>
            <li>Minify and compress code</li>
            <li>Remove unused code</li>
            <li>Implement code splitting</li>
            <li>Use tree shaking</li>
          </ul>
          
          <h2>Caching Strategies</h2>
          <p>Implement effective caching to reduce load times:</p>
          <ul>
            <li>Browser caching</li>
            <li>CDN caching</li>
            <li>Service worker caching</li>
            <li>Database query caching</li>
          </ul>
          
          <h2>Monitoring and Measurement</h2>
          <p>Use tools to monitor and measure your website's performance:</p>
          <ul>
            <li>Google PageSpeed Insights</li>
            <li>Web.dev Measure</li>
            <li>Chrome DevTools</li>
            <li>Real User Monitoring (RUM)</li>
          </ul>
          
          <h2>Conclusion</h2>
          <p>Web performance optimization is an ongoing process that requires continuous monitoring and improvement. By implementing these techniques and regularly measuring your website's performance, you can create fast, responsive web experiences that delight users and improve business outcomes.</p>
        `,
        date: "November 15, 2024",
        readTime: "9 min read",
        category: "Web Development",
        author: "John Doe",
        image: "Web performance optimization, website speed analysis, performance metrics dashboard, fast loading website, optimization tools and techniques"
      }
    ];

    const currentPost = blogPosts.find(p => p.id === parseInt(postId));
    setPost(currentPost || null);

    if (currentPost) {
      const related = blogPosts
        .filter(p => p.id !== currentPost.id && p.category === currentPost.category)
        .slice(0, 3);
      setRelatedPosts(related);
    }
  }, [postId]);

  if (!post) {
    return (
      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">Post Not Found</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            The blog post you're looking for doesn't exist.
          </p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href="/blog" className="text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to Blog
          </Link>
        </div>

        <article>
          <div className="mb-8">
            <div className="h-64 lg:h-96 overflow-hidden rounded-lg mb-8">
              <img
                src={`https://readdy.ai/api/search-image?query=$%7Bpost.image%7D&width=800&height=400&seq=blog-detail-${post.id}&orientation=landscape`}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center mb-4">
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900 px-3 py-1 rounded">
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-bold mb-6">{post.title}</h1>

            <div className="flex items-center text-gray-600 dark:text-gray-300 mb-8">
              <span className="mr-4">By {post.author}</span>
              <span className="mr-4">•</span>
              <span className="mr-4">{post.date}</span>
              <span className="mr-4">•</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <div 
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {relatedPosts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-40 overflow-hidden">
                    <img
                      src={`https://readdy.ai/api/search-image?query=$%7BrelatedPost.image%7D&width=300&height=150&seq=related-${relatedPost.id}&orientation=landscape`}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      <Link href={`/blog/${relatedPost.id}`}>
                        {relatedPost.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                      {relatedPost.excerpt.substring(0, 100)}...
                    </p>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {relatedPost.readTime}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
