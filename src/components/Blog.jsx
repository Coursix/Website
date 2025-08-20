
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Blog = () => {
  const handleBlogClick = () => {
    toast({
      title: "🚧 Blog feature coming soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Free Programming Courses to Start Your Tech Career in 2024",
      excerpt: "Discover the best free programming courses that can kickstart your journey into the tech industry. From Python to JavaScript, we've got you covered.",
      author: "Sarah Johnson",
      date: "Dec 28, 2024",
      readTime: "8 min read",
      category: "Career Guide",
      image: "Person coding on laptop with multiple programming languages on screen",
      featured: true
    },
    {
      id: 2,
      title: "How to Maximize Your Learning with Udemy Coupons",
      excerpt: "Learn the best strategies to find, use, and maximize the value of Udemy discount coupons for your online learning journey.",
      author: "Mike Chen",
      date: "Dec 27, 2024",
      readTime: "5 min read",
      category: "Learning Tips",
      image: "Student studying online with discount coupons and certificates",
      featured: false
    },
    {
      id: 3,
      title: "2024's Most In-Demand Skills: What Courses to Take Now",
      excerpt: "Stay ahead of the curve with these trending skills and courses that employers are actively seeking in 2024.",
      author: "Emily Rodriguez",
      date: "Dec 26, 2024",
      readTime: "6 min read",
      category: "Industry Trends",
      image: "Trending skills infographic with charts and technology icons",
      featured: false
    },
    {
      id: 4,
      title: "Complete Guide to Free Udemy Courses: Hidden Gems You Shouldn't Miss",
      excerpt: "Uncover amazing free courses on Udemy that provide incredible value. Our curated list of hidden gems across all categories.",
      author: "David Park",
      date: "Dec 25, 2024",
      readTime: "10 min read",
      category: "Course Reviews",
      image: "Collection of course thumbnails and certificates on desk",
      featured: false
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Learning <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Blog</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Expert tips, course reviews, and industry insights to help you make the most of your online learning journey
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-400/40 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Featured Image */}
              <div className="relative overflow-hidden">
                <img  
                  className="w-full h-64 lg:h-full object-cover hover:scale-105 transition-transform duration-300"
                  alt="Featured blog post about free programming courses"
                 src="https://images.unsplash.com/photo-1504983875-d3b163aba9e6" />
                <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Featured
                </div>
              </div>

              {/* Featured Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="text-purple-400 text-sm font-medium mb-3">{blogPosts[0].category}</div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 hover:text-purple-300 transition-colors cursor-pointer" onClick={handleBlogClick}>
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                
                {/* Meta Info */}
                <div className="flex items-center text-sm text-gray-400 mb-6">
                  <User className="h-4 w-4 mr-2" />
                  <span className="mr-4">{blogPosts[0].author}</span>
                  <Calendar className="h-4 w-4 mr-2" />
                  <span className="mr-4">{blogPosts[0].date}</span>
                  <span>{blogPosts[0].readTime}</span>
                </div>
                
                <Button
                  onClick={handleBlogClick}
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300 w-fit"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
              onClick={handleBlogClick}
            >
              {/* Post Image */}
              <div className="relative overflow-hidden">
                <img  
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  alt={`Blog post: ${post.title}`}
                 src="https://images.unsplash.com/photo-1577510409458-a70f1efcba3d" />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs">
                  {post.category}
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-purple-300 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>{post.date}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Blog Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-800/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Popular Topics</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Career Guide', 'Learning Tips', 'Course Reviews', 'Industry Trends', 'Free Resources', 'Study Strategies'].map((topic, index) => (
              <motion.button
                key={topic}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={handleBlogClick}
                className="px-6 py-3 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30 rounded-full text-purple-300 hover:from-purple-500/30 hover:to-indigo-500/30 hover:border-purple-400/50 transition-all duration-300 font-medium"
              >
                {topic}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            onClick={handleBlogClick}
            variant="outline"
            size="lg"
            className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300"
          >
            <TrendingUp className="mr-2 h-5 w-5" />
            View All Posts
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
