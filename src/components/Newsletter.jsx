
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Gift, Bell, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // Simulate subscription
      setIsSubscribed(true);
      toast({
        title: "🎉 Successfully subscribed!",
        description: "Welcome to our community! You'll receive the latest free course notifications."
      });
      setEmail('');
      
      // Reset after 3 seconds for demo
      setTimeout(() => setIsSubscribed(false), 3000);
    } else {
      toast({
        title: "Please enter your email",
        description: "We need your email address to send you course notifications."
      });
    }
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Newsletter Card */}
          <div className="bg-gradient-to-r from-purple-900/50 to-indigo-900/50 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-6"
                >
                  <Mail className="h-10 w-10 text-white" />
                </motion.div>

                {/* Heading */}
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Never Miss a <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Free Course</span>
                </h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Get instant notifications when new free courses and exclusive discounts become available. Join 50,000+ learners!
                </p>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Bell className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Instant Alerts</h3>
                  <p className="text-gray-400 text-sm">Get notified the moment new free courses are available</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Gift className="h-6 w-6 text-indigo-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Exclusive Deals</h3>
                  <p className="text-gray-400 text-sm">Access subscriber-only coupons and special offers</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Curated Content</h3>
                  <p className="text-gray-400 text-sm">Hand-picked courses and learning resources weekly</p>
                </motion.div>
              </div>

              {/* Subscription Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="max-w-md mx-auto"
              >
                {!isSubscribed ? (
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-6 py-4 bg-slate-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                      required
                    />
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 whitespace-nowrap"
                    >
                      Subscribe Free
                    </Button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-4"
                  >
                    <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">Welcome aboard! 🎉</h3>
                    <p className="text-gray-300">You're now subscribed to our newsletter</p>
                  </motion.div>
                )}

                <p className="text-gray-400 text-sm text-center mt-4">
                  No spam, unsubscribe at any time. We respect your privacy.
                </p>
              </motion.div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-center mt-8"
              >
                <div className="flex items-center justify-center space-x-8 text-gray-400 text-sm">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                    <span>50,000+ subscribers</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                    <span>Daily updates</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></div>
                    <span>100% free</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
