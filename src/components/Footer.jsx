
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Twitter, Facebook, Instagram, Youtube, ExternalLink } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const handleLinkClick = () => {
    toast({
      title: "🚧 Link feature coming soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const footerLinks = {
    courses: [
      'Free Courses',
      'Development',
      'Design',
      'Marketing',
      'Data Science',
      'Business'
    ],
    resources: [
      'Blog',
      'Learning Guides',
      'Course Reviews',
      'Career Advice',
      'Study Tips',
      'Industry News'
    ],
    support: [
      'Help Center',
      'Contact Us',
      'FAQ',
      'Report Issue',
      'Feedback',
      'Community'
    ],
    company: [
      'About Us',
      'Privacy Policy',
      'Terms of Service',
      'Cookie Policy',
      'Affiliate Program',
      'Partnerships'
    ]
  };

  const socialLinks = [
    { icon: Twitter, name: 'Twitter', url: '#' },
    { icon: Facebook, name: 'Facebook', url: '#' },
    { icon: Instagram, name: 'Instagram', url: '#' },
    { icon: Youtube, name: 'YouTube', url: '#' },
    { icon: Mail, name: 'Email', url: '#' }
  ];

  return (
    <footer className="bg-slate-900/80 backdrop-blur-sm border-t border-purple-500/20 pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">H</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-white">Horizons</span>
                  <p className="text-purple-400 text-sm">Udemy Deals</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Your trusted source for exclusive Udemy discounts and free course coupons. Join thousands of learners saving money while advancing their skills.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.button
                      key={social.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onClick={handleLinkClick}
                      className="w-10 h-10 bg-slate-800 hover:bg-purple-500/20 border border-purple-500/20 hover:border-purple-400/40 rounded-lg flex items-center justify-center text-gray-400 hover:text-purple-400 transition-all duration-300"
                    >
                      <IconComponent className="h-5 w-5" />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Courses Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span className="text-white font-semibold text-lg mb-4 block">Courses</span>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link}>
                  <button
                    onClick={handleLinkClick}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-white font-semibold text-lg mb-4 block">Resources</span>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link}>
                  <button
                    onClick={handleLinkClick}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-white font-semibold text-lg mb-4 block">Support</span>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <button
                    onClick={handleLinkClick}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <span className="text-white font-semibold text-lg mb-4 block">Company</span>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <button
                    onClick={handleLinkClick}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20 rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <span className="text-white font-semibold text-lg block mb-2">Stay Updated</span>
              <p className="text-gray-400">Get the latest free courses and exclusive deals delivered to your inbox</p>
            </div>
            <button
              onClick={handleLinkClick}
              className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 flex items-center whitespace-nowrap"
            >
              Subscribe Now
              <ExternalLink className="ml-2 h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-purple-500/20 pt-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Hostinger Horizons. All rights reserved. Helping learners save on quality education.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <button onClick={handleLinkClick} className="text-gray-400 hover:text-purple-400 transition-colors">
                Privacy Policy
              </button>
              <button onClick={handleLinkClick} className="text-gray-400 hover:text-purple-400 transition-colors">
                Terms of Service
              </button>
              <button onClick={handleLinkClick} className="text-gray-400 hover:text-purple-400 transition-colors">
                Cookie Settings
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
