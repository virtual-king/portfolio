
'use client';

import Link from 'next/link';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-40 h-40 mx-auto mb-8 rounded-full overflow-hidden">
              <img
                src="https://media.licdn.com/dms/image/v2/D4D03AQFQuolCaYolWw/profile-displayphoto-scale_400_400/B4DZlYis2WJAAg-/0/1758127126081?e=1762992000&v=beta&t=JkG6exxwueJpMnzYIy-4O-Oe8Bft67WdMWEj_lL-llo"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              Hi, I'm <span className="text-blue-600 dark:text-blue-400">Er. Dipendra Bhatta</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto">
              A Digital Marketing Storyteller who blends creativity and analytics to craft campaigns that connect brands with people.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/projects">
                <Button size="lg" className="w-full sm:w-auto px-8">
                  View My Work
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto px-8">
                  Get In Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">What I Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <i className="ri-code-s-slash-line text-3xl text-blue-600 dark:text-blue-400"></i>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Search Engine Optimization</h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                I help brands enhance their online visibility and drive quality traffic through data-driven SEO strategies. From keyword research to technical optimization, I focus on building sustainable digital growth that ranks — and converts.
              </p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <i className="ri-palette-line text-3xl text-green-600 dark:text-green-400"></i>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Content Strategy and Optimization</h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                I craft compelling stories that connect brands with their audiences. By blending creativity with analytics, I develop content strategies that strengthen brand voice, boost engagement, and turn ideas into measurable results.
              </p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 mx-auto mb-6 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                <i className="ri-smartphone-line text-3xl text-purple-600 dark:text-purple-400"></i>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Podcast</h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
               I help businesses expand their digital footprint through podcasts npm runfrom concept development to full production setup. My goal is to create authentic audio experiences that build trust, authority, and community around your brand.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "CHANGAN Deepal Marketing Campaign",
                description: "Executed below-the-line (BTL) campaigns for Nepal’s premium EV brand, including NADA Auto Show and Exchange Camp. Coordinated with top influencers and managed live brand engagement for 10,000+ attendees, featuring creative direction for shoots with Durgesh Thapa, Miss Nepal Shristi Shrestha, Sabita Karki, and Muna Gauchan.",
                tech: "Brand Activition | Experiemntal Marketing | Influencer Coordination",
                image: "Modern e-commerce website interface, clean product showcase, professional web design, blue and white color scheme, shopping cart interface, product grid layout, minimalist design, high-quality web design mockup"
              },
              {
                title: "Zegal Global SEO Optimization",
                description: "Led international SEO strategy across Hong Kong, Singapore, UK, Australia, and New Zealand. Increased domain authority from 54 to 60, built 6,730+ backlinks, and boosted monthly traffic by 45% through technical improvements and keyword clustering.",
                tech: "Search Engine Optimization | Data Analytics | Technical SEO",
                image: "Task management application interface, kanban board layout, productivity app design, organized project management, clean dashboard interface, modern web application, professional UI design"
              },
              {
                title: "Lalpurja Nepal Digital Growth Strategy",
                description: "Generated 1,000+ property leads and 172 hiring leads through optimized ad campaigns and multi-platform content strategies. Boosted engagement by 40% with targeted SEO and content calendar optimization.",
                tech: "Lead Generation | SEO | Social Media Marketing",
                image: "Social media analytics dashboard, data visualization charts, modern admin interface, statistics and graphs, professional dashboard design, clean metrics interface"
              }
            ].map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7Bproject.image%7D&width=400&height=300&seq=project-${index}&orientation=landscape`}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 mb-4 font-medium">{project.tech}</p>
                  <Button variant="outline" size="sm">
                    View Project
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/projects">
              <Button size="lg" className="px-8">View All Projects</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Latest Blog Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Building Scalable React Applications",
                excerpt: "Learn best practices for creating maintainable and scalable React applications with modern tools and techniques.",
                date: "December 15, 2024",
                readTime: "5 min read",
                category: "React",
                image: "Modern React development setup, code editor interface, clean development environment, programming workspace, React components visualization, professional coding setup"
              },
              {
                title: "The Future of Web Development",
                excerpt: "Exploring emerging trends in web development including AI integration, WebAssembly, and new JavaScript frameworks.",
                date: "December 10, 2024",
                readTime: "7 min read",
                category: "Web Development",
                image: "Futuristic web development concept, modern technology interface, innovative coding environment, next-generation web tools, professional tech workspace"
              },
              {
                title: "Designing Better User Experiences",
                excerpt: "A comprehensive guide to UX design principles that can transform how users interact with your applications.",
                date: "December 5, 2024",
                readTime: "6 min read",
                category: "UX Design",
                image: "UX design process, user interface wireframes, design thinking methodology, user experience research, modern design workflow, professional design studio"
              }
            ].map((post, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7Bpost.image%7D&width=400&height=200&seq=blog-${index}&orientation=landscape`}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900 px-2 py-1 rounded">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/blog">
              <Button size="lg" className="px-8">Read All Posts</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
