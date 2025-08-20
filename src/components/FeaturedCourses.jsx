
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Users, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const FeaturedCourses = () => {
  const handleEnrollClick = () => {
    toast({
      title: "🚧 Enrollment feature coming soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const courses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp 2024",
      instructor: "Dr. Angela Yu",
      originalPrice: "$199.99",
      discountPrice: "FREE",
      rating: 4.7,
      students: "873,000",
      duration: "65 hours",
      category: "Development",
      image: "Modern web development course with coding on multiple screens",
      expiresIn: "2 days",
      discount: "100%"
    },
    {
      id: 2,
      title: "UI/UX Design Masterclass with Figma",
      instructor: "Daniel Walter Scott",
      originalPrice: "$149.99",
      discountPrice: "$9.99",
      rating: 4.8,
      students: "245,000",
      duration: "42 hours",
      category: "Design",
      image: "UI/UX designer working on mobile app interface in Figma",
      expiresIn: "5 hours",
      discount: "93%"
    },
    {
      id: 3,
      title: "Digital Marketing Complete Course",
      instructor: "Rob Percival",
      originalPrice: "$179.99",
      discountPrice: "FREE",
      rating: 4.6,
      students: "156,000",
      duration: "38 hours",
      category: "Marketing",
      image: "Digital marketing analytics dashboard with charts and graphs",
      expiresIn: "1 day",
      discount: "100%"
    },
    {
      id: 4,
      title: "Python for Data Science and Machine Learning",
      instructor: "Jose Portilla",
      originalPrice: "$199.99",
      discountPrice: "$12.99",
      rating: 4.9,
      students: "432,000",
      duration: "55 hours",
      category: "Data Science",
      image: "Python programming code with data visualization charts",
      expiresIn: "3 days",
      discount: "94%"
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
            Featured <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Courses</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Hand-picked premium courses with the biggest discounts and highest ratings
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Course Image */}
              <div className="relative overflow-hidden">
                <img  
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  alt={`${course.title} course thumbnail`}
                 src="https://images.unsplash.com/photo-1635251595512-dc52146d5ae8" />
                
                {/* Discount Badge */}
                <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {course.discount} OFF
                </div>
                
                {/* Expiry Timer */}
                <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs">
                  <Clock className="inline h-3 w-3 mr-1" />
                  {course.expiresIn}
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                {/* Category */}
                <div className="text-purple-400 text-sm font-medium mb-2">{course.category}</div>
                
                {/* Title */}
                <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                  {course.title}
                </h3>
                
                {/* Instructor */}
                <p className="text-gray-400 text-sm mb-3">by {course.instructor}</p>
                
                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{course.students}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{course.duration}</span>
                  </div>
                </div>
                
                {/* Pricing */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-white">{course.discountPrice}</span>
                    <span className="text-gray-400 line-through ml-2">{course.originalPrice}</span>
                  </div>
                </div>
                
                {/* CTA Button */}
                <Button
                  onClick={handleEnrollClick}
                  className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-2 rounded-lg transition-all duration-300 group-hover:shadow-lg"
                >
                  {course.discountPrice === "FREE" ? "Enroll Now" : "Get Coupon"}
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            onClick={handleEnrollClick}
            variant="outline"
            size="lg"
            className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300"
          >
            View All Courses
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCourses;
