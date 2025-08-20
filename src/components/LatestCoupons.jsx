
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Copy, ExternalLink, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const LatestCoupons = () => {
  const [timeLeft, setTimeLeft] = useState({});

  const handleCouponClick = () => {
    toast({
      title: "🚧 Coupon redemption coming soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const handleFilterClick = () => {
    toast({
      title: "🚧 Filter feature coming soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const coupons = [
    {
      id: 1,
      title: "Complete JavaScript Course 2024",
      instructor: "Jonas Schmedtmann",
      originalPrice: "$199.99",
      discountPrice: "FREE",
      couponCode: "FREEJS2024",
      category: "Development",
      rating: 4.8,
      students: "692,000",
      expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days
      image: "JavaScript programming course with code editor and browser"
    },
    {
      id: 2,
      title: "Adobe Photoshop CC Masterclass",
      instructor: "Martin Perhiniak",
      originalPrice: "$149.99",
      discountPrice: "$9.99",
      couponCode: "PHOTOSHOP90",
      category: "Design",
      rating: 4.7,
      students: "234,000",
      expiresAt: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours
      image: "Photoshop interface with photo editing tools and layers"
    },
    {
      id: 3,
      title: "React - The Complete Guide",
      instructor: "Maximilian Schwarzmüller",
      originalPrice: "$199.99",
      discountPrice: "FREE",
      couponCode: "REACTFREE",
      category: "Development",
      rating: 4.9,
      students: "543,000",
      expiresAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day
      image: "React development environment with component code"
    },
    {
      id: 4,
      title: "Digital Marketing Strategy Course",
      instructor: "Rob Percival",
      originalPrice: "$179.99",
      discountPrice: "$12.99",
      couponCode: "MARKETING85",
      category: "Marketing",
      rating: 4.6,
      students: "187,000",
      expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
      image: "Digital marketing dashboard with analytics and social media"
    },
    {
      id: 5,
      title: "Python Data Science Bootcamp",
      instructor: "Jose Portilla",
      originalPrice: "$199.99",
      discountPrice: "FREE",
      couponCode: "PYTHONFREE",
      category: "Data Science",
      rating: 4.8,
      students: "421,000",
      expiresAt: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours
      image: "Python data science with Jupyter notebook and charts"
    },
    {
      id: 6,
      title: "UI/UX Design with Figma",
      instructor: "Daniel Walter Scott",
      originalPrice: "$149.99",
      discountPrice: "$14.99",
      couponCode: "FIGMA80",
      category: "Design",
      rating: 4.7,
      students: "156,000",
      expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
      image: "Figma interface with mobile app design mockups"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = {};
      coupons.forEach(coupon => {
        const difference = coupon.expiresAt - new Date();
        if (difference > 0) {
          newTimeLeft[coupon.id] = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60)
          };
        }
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Coupon code copied!",
      description: `Code "${code}" has been copied to your clipboard.`
    });
  };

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
            Latest <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Coupons</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Fresh discount codes updated every hour. Grab them before they expire!
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={handleFilterClick}
              variant="outline"
              className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10"
            >
              <Filter className="mr-2 h-4 w-4" />
              All Categories
            </Button>
            <Button onClick={handleFilterClick} variant="outline" className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10">Free Only</Button>
            <Button onClick={handleFilterClick} variant="outline" className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10">Expiring Soon</Button>
            <Button onClick={handleFilterClick} variant="outline" className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10">Highest Rated</Button>
          </div>
        </motion.div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coupons.map((coupon, index) => (
            <motion.div
              key={coupon.id}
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
                  alt={`${coupon.title} course thumbnail`}
                 src="https://images.unsplash.com/photo-1641803216631-47d43eb4f35e" />
                
                {/* Discount Badge */}
                <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {coupon.discountPrice === "FREE" ? "100% OFF" : `${Math.round((1 - parseFloat(coupon.discountPrice.replace('$', '')) / parseFloat(coupon.originalPrice.replace('$', ''))) * 100)}% OFF`}
                </div>
                
                {/* Category */}
                <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs">
                  {coupon.category}
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                  {coupon.title}
                </h3>
                
                {/* Instructor */}
                <p className="text-gray-400 text-sm mb-3">by {coupon.instructor}</p>
                
                {/* Pricing */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-white">{coupon.discountPrice}</span>
                    <span className="text-gray-400 line-through ml-2">{coupon.originalPrice}</span>
                  </div>
                  <div className="text-yellow-400 text-sm">★ {coupon.rating}</div>
                </div>
                
                {/* Coupon Code */}
                <div className="bg-slate-700/50 border border-purple-500/30 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Coupon Code</div>
                      <div className="text-purple-300 font-mono font-bold">{coupon.couponCode}</div>
                    </div>
                    <Button
                      onClick={() => copyToClipboard(coupon.couponCode)}
                      size="sm"
                      variant="outline"
                      className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                {/* Countdown Timer */}
                {timeLeft[coupon.id] && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-4">
                    <div className="flex items-center justify-center text-red-400 text-sm">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>
                        {timeLeft[coupon.id].days > 0 && `${timeLeft[coupon.id].days}d `}
                        {timeLeft[coupon.id].hours.toString().padStart(2, '0')}:
                        {timeLeft[coupon.id].minutes.toString().padStart(2, '0')}:
                        {timeLeft[coupon.id].seconds.toString().padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                )}
                
                {/* CTA Button */}
                <Button
                  onClick={handleCouponClick}
                  className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-2 rounded-lg transition-all duration-300 group-hover:shadow-lg"
                >
                  Get Coupon
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            onClick={handleCouponClick}
            variant="outline"
            size="lg"
            className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300"
          >
            Load More Coupons
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default LatestCoupons;
