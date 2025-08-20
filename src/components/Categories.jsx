
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, TrendingUp, Camera, Music, BookOpen, Briefcase, Heart } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Categories = () => {
  const handleCategoryClick = () => {
    toast({
      title: "🚧 Category browsing coming soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const categories = [
    {
      id: 1,
      name: "Development",
      icon: Code,
      courseCount: "12,500+",
      color: "from-blue-500 to-cyan-500",
      description: "Web, Mobile, Game Development"
    },
    {
      id: 2,
      name: "Design",
      icon: Palette,
      courseCount: "8,200+",
      color: "from-purple-500 to-pink-500",
      description: "UI/UX, Graphic, Web Design"
    },
    {
      id: 3,
      name: "Marketing",
      icon: TrendingUp,
      courseCount: "6,800+",
      color: "from-green-500 to-emerald-500",
      description: "Digital, Social Media, SEO"
    },
    {
      id: 4,
      name: "Photography",
      icon: Camera,
      courseCount: "4,100+",
      color: "from-orange-500 to-red-500",
      description: "Portrait, Landscape, Editing"
    },
    {
      id: 5,
      name: "Music",
      icon: Music,
      courseCount: "3,500+",
      color: "from-indigo-500 to-purple-500",
      description: "Production, Theory, Instruments"
    },
    {
      id: 6,
      name: "Teaching",
      icon: BookOpen,
      courseCount: "2,900+",
      color: "from-teal-500 to-blue-500",
      description: "Online Teaching, Course Creation"
    },
    {
      id: 7,
      name: "Business",
      icon: Briefcase,
      courseCount: "7,600+",
      color: "from-yellow-500 to-orange-500",
      description: "Entrepreneurship, Management"
    },
    {
      id: 8,
      name: "Health & Fitness",
      icon: Heart,
      courseCount: "3,200+",
      color: "from-pink-500 to-rose-500",
      description: "Nutrition, Yoga, Mental Health"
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
            Browse by <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Categories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore thousands of courses across different categories and find your perfect learning path
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={handleCategoryClick}
                className="group cursor-pointer bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>

                {/* Category Info */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-400 text-sm mb-3">{category.description}</p>
                <div className="text-purple-400 font-semibold">{category.courseCount} courses</div>

                {/* Hover Effect */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-sm text-gray-300">Click to explore →</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-slate-800/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Quick Filters</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Free Courses', 'Under $20', 'Bestsellers', 'New Releases', 'Highest Rated', 'Short Courses'].map((filter, index) => (
              <motion.button
                key={filter}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={handleCategoryClick}
                className="px-6 py-3 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30 rounded-full text-purple-300 hover:from-purple-500/30 hover:to-indigo-500/30 hover:border-purple-400/50 transition-all duration-300 font-medium"
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
