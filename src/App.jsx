
import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedCourses from '@/components/FeaturedCourses';
import Categories from '@/components/Categories';
import LatestCoupons from '@/components/LatestCoupons';
import Blog from '@/components/Blog';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>Exclusive Udemy Discounts - Free Coupons & Online Course Deals | Hostinger Horizons</title>
        <meta name="description" content="Discover exclusive Udemy discounts and free course coupons. Save up to 100% on top-rated online courses in development, design, marketing, and more. Updated daily!" />
        <meta name="keywords" content="free Udemy coupons, discounted online courses, Udemy deals, online learning discounts, course coupons, free courses" />
        <meta property="og:title" content="Exclusive Udemy Discounts - Free Coupons & Online Course Deals" />
        <meta property="og:description" content="Get exclusive Udemy discounts and free course coupons. Save on thousands of online courses!" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Exclusive Udemy Discounts - Free Coupons & Online Course Deals" />
        <meta name="twitter:description" content="Get exclusive Udemy discounts and free course coupons. Save on thousands of online courses!" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Hostinger Horizons Udemy Discounts",
            "description": "Exclusive Udemy discounts and free course coupons",
            "url": window.location.origin,
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${window.location.origin}/search?q={search_term_string}`
              },
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        <Header />
        <main>
          <Hero />
          <FeaturedCourses />
          <Categories />
          <LatestCoupons />
          <Blog />
          <Newsletter />
        </main>
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;
