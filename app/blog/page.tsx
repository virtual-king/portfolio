'use client';

import { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Digital Marketing', 'SEO', 'Content Strategy', 'Social Media', 'BTL Marketing', 'Career Growth'];

  const mediumPosts = [
    {
      id: 1,
      title: "From SEO Executive to Digital Marketing Strategist: My 3-Year Journey",
      excerpt: "How I transformed from a technical SEO specialist to a comprehensive digital marketer, working with international brands and local startups across Nepal and global markets.",
      date: "January 15, 2025",
      readTime: "6 min read",
      category: "Career Growth",
      mediumUrl: "https://medium.com/@dipendra-bhatta/from-seo-executive-to-digital-marketing-strategist-my-3-year-journey-123456",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*abc123def456.jpg",
      image: "Career growth journey, digital marketing evolution, professional development, SEO to strategy transition, marketing career path"
    },
    {
      id: 2,
      title: "How We Generated 1,000+ Real Estate Leads in 8 Months",
      excerpt: "Behind the scenes of Lalpurja Nepal's digital transformation: The strategies, tools, and content approaches that drove massive lead generation in Nepal's competitive property market.",
      date: "December 20, 2024",
      readTime: "8 min read",
      category: "Digital Marketing",
      mediumUrl: "https://medium.com/@dipendra-bhatta/how-we-generated-1000-real-estate-leads-in-8-months-789012",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*xyz789uvw101.jpg",
      image: "Real estate lead generation, digital marketing success, property marketing strategies, lead generation funnel, Nepal real estate digital transformation"
    },
    {
      id: 3,
      title: "International SEO: Adapting Strategies for 5 Different Markets",
      excerpt: "Lessons from managing SEO across Hong Kong, Singapore, UK, Australia, and New Zealand. Cultural nuances, search behavior differences, and technical adaptations that drove 70% traffic growth.",
      date: "November 28, 2024",
      readTime: "10 min read",
      category: "SEO",
      mediumUrl: "https://medium.com/@dipendra-bhatta/international-seo-adapting-strategies-for-5-different-markets-345678",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*mno345pqr678.jpg",
      image: "International SEO strategy, global search optimization, multi-country marketing, cultural adaptation in SEO, worldwide digital presence"
    },
    {
      id: 4,
      title: "BTL Marketing in Nepal: Making EV Brands Exciting",
      excerpt: "How we created buzz around Changan Deepal through experiential marketing, celebrity collaborations, and large-scale events like NADA Auto Show that attracted 10,000+ attendees.",
      date: "October 15, 2024",
      readTime: "7 min read",
      category: "BTL Marketing",
      mediumUrl: "https://medium.com/@dipendra-bhatta/btl-marketing-in-nepal-making-ev-brands-exciting-901234",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*stu901vwx234.jpg",
      image: "BTL marketing Nepal, experiential marketing events, EV brand activation, NADA Auto Show, brand engagement strategies, automotive marketing Nepal"
    },
    {
      id: 5,
      title: "Content Strategy That Converts: From 136 to 640 Followers in 2 Months",
      excerpt: "Proven content frameworks that helped SOMTU Video Magazine achieve record growth. Video strategy, engagement techniques, and team management insights for educational content.",
      date: "September 20, 2024",
      readTime: "5 min read",
      category: "Content Strategy",
      mediumUrl: "https://medium.com/@dipendra-bhatta/content-strategy-that-converts-from-136-to-640-followers-in-2-months-567890",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*def567ghi890.jpg",
      image: "Content strategy success, social media growth, educational content creation, video marketing strategy, university content management"
    },
    {
      id: 6,
      title: "Building University Social Media from Scratch to 17K Followers",
      excerpt: "The complete blueprint for growing COER University's social presence. Platform-specific strategies, influencer collaborations, and student engagement techniques that actually work.",
      date: "August 12, 2024",
      readTime: "9 min read",
      category: "Social Media",
      mediumUrl: "https://medium.com/@dipendra-bhatta/building-university-social-media-from-scratch-to-17k-followers-112233",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*jkl112mno233.jpg",
      image: "University social media growth, educational institution marketing, student engagement strategies, social media management, campus digital presence"
    },
    {
      id: 7,
      title: "Mentoring 137+ Students: Bridging Academia and Industry in Nepal",
      excerpt: "Insights from facilitating workshops and mentoring aspiring entrepreneurs. How we're preparing Nepal's next generation for the digital economy through practical, skill-based learning.",
      date: "July 8, 2024",
      readTime: "6 min read",
      category: "Career Growth",
      mediumUrl: "https://medium.com/@dipendra-bhatta/mentoring-137-students-bridging-academia-and-industry-in-nepal-445566",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*pqr445stu566.jpg",
      image: "Student mentoring Nepal, workshop facilitation, entrepreneurship education, academia-industry bridge, skill development Nepal"
    },
    {
      id: 8,
      title: "The Power of SMS Marketing: Reaching 80,000+ in Nepal",
      excerpt: "Case study on executing national-scale SMS campaigns with 83% delivery success. Technical setup, content strategy, and measuring ROI in the Nepali market context.",
      date: "June 15, 2024",
      readTime: "4 min read",
      category: "Digital Marketing",
      mediumUrl: "https://medium.com/@dipendra-bhatta/the-power-of-sms-marketing-reaching-80000-in-nepal-778899",
      thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*vwx778xyz899.jpg",
      image: "SMS marketing Nepal, bulk messaging campaigns, mobile marketing strategies, national-scale campaigns, digital outreach Nepal"
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? mediumPosts 
    : mediumPosts.filter(post => post.category === selectedCategory);

  // Function to handle external link click
  const handleReadOnMedium = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            My <span className="text-orange-500">Medium</span> Articles
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
            Sharing insights from my digital marketing journey, SEO strategies, and growth experiences in Nepal and international markets
          </p>
          <div className="flex justify-center">
            <a
              href="https://medium.com/@dipendra-bhatta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              <i className="ri-medium-fill"></i>
              Follow me on Medium
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 backdrop-blur-sm border border-gray-200 dark:border-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Card 
              key={post.id} 
              className="overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg"
            >
              {/* Thumbnail Section */}
              <div className="h-48 overflow-hidden relative">
                {post.thumbnail ? (
                  // Use actual Medium thumbnail if available
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to generated image if thumbnail fails to load
                      e.currentTarget.src = `https://readdy.ai/api/search-image?query=${encodeURIComponent(post.image)}&width=400&height=200&seq=medium-${post.id}&orientation=landscape`;
                    }}
                  />
                ) : (
                  // Fallback to generated image
                  <img
                    src={`https://readdy.ai/api/search-image?query=${encodeURIComponent(post.image)}&width=400&height=200&seq=medium-${post.id}&orientation=landscape`}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                )}
                {/* Medium Logo Overlay */}
                <div className="absolute top-3 right-3 bg-black/70 rounded-full p-2">
                  <i className="ri-medium-fill text-white text-sm"></i>
                </div>
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-medium text-white bg-gradient-to-r from-purple-600 to-blue-600 px-2 py-1 rounded">
                    {post.category}
                  </span>
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {post.readTime}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {post.date}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                    <i className="ri-medium-fill mr-1 text-orange-500"></i>
                    Medium
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleReadOnMedium(post.mediumUrl)}
                    className="flex items-center gap-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700"
                  >
                    Read Article
                    <i className="ri-external-link-line"></i>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <i className="ri-article-line text-3xl text-gray-400"></i>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
              No articles found in this category.
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              Check back soon for new content!
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl text-white">
          <h3 className="text-2xl font-bold mb-4">Want more content?</h3>
          <p className="text-lg mb-6 opacity-90">
            Follow me on Medium for regular updates on digital marketing, SEO, and growth strategies.
          </p>
          <a
            href="https://medium.com/@dipendra-bhatta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            <i className="ri-medium-fill text-orange-500"></i>
            Visit My Medium Profile
          </a>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-sm">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">8+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Articles Published</div>
          </div>
          <div className="p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-sm">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">5K+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Reads</div>
          </div>
          <div className="p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-sm">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">7</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Categories</div>
          </div>
          <div className="p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-sm">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">100%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Practical Insights</div>
          </div>
        </div>
      </div>
    </div>
  );
}