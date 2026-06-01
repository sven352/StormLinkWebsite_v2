
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Users, TrendingUp, Shield } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SectionContainer from '@/components/SectionContainer.jsx';
import FeatureCard from '@/components/FeatureCard.jsx';

const HomePage = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'Intelligent agents',
      description: 'AI-powered systems that understand context, adapt to user needs, and deliver personalized experiences at scale.'
    },
    {
      icon: Users,
      title: 'Built for teams',
      description: 'Collaborative tools designed for modern organizations, enabling seamless communication and knowledge sharing.'
    },
    {
      icon: TrendingUp,
      title: 'Measurable impact',
      description: 'Track progress with detailed analytics and insights that help you understand what works and optimize outcomes.'
    },
    {
      icon: Shield,
      title: 'Enterprise ready',
      description: 'Secure, scalable infrastructure built to meet the demands of organizations of any size with compliance in mind.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>StormLink - Intelligent agentic applications for modern organizations</title>
        <meta name="description" content="StormLink builds AI-powered agentic applications that transform how organizations learn and communicate. Discover LingoLabs and our suite of intelligent tools." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
            <div className="noise-overlay" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-muted/50 to-transparent pointer-events-none" />
            
            <div className="section-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-bold mb-8 shadow-sm">
                    <Sparkles className="w-4 h-4" />
                    <span className="uppercase tracking-wider">Introducing LingoLabs</span>
                  </div>
                  <h1 className="mb-6 leading-tight text-secondary">
                    Intelligent apps that adapt to your needs
                  </h1>
                  <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl font-medium">
                    StormLink creates AI-powered agentic applications that transform how organizations learn, communicate, and grow. Our flagship product, LingoLabs, brings adaptive language learning to schools worldwide.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button asChild size="lg" className="btn-hover-lift text-base font-bold h-14 px-8">
                      <Link to="/lingolabs">
                        Explore LingoLabs
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="btn-hover-lift text-base font-bold h-14 px-8 border-2 border-border hover:bg-accent hover:text-accent-foreground">
                      <Link to="/contact">Request Demo</Link>
                    </Button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <img
                        src="https://images.unsplash.com/photo-1698431048673-53ed1765ea07"
                        alt="Modern educational technology interface showing interactive learning dashboard"
                        className="rounded-3xl shadow-xl w-full border border-border"
                      />
                    </div>
                    <div className="space-y-6 pt-12">
                      <img
                        src="https://images.unsplash.com/photo-1624388611710-bdf95023d1c2"
                        alt="Students engaged with digital learning platform on tablets"
                        className="rounded-3xl shadow-xl w-full border border-border"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary rounded-full blur-[80px] opacity-20 pointer-events-none" />
                  <div className="absolute -top-8 -left-8 w-48 h-48 bg-secondary rounded-full blur-[80px] opacity-10 pointer-events-none" />
                </motion.div>
              </div>
            </div>
          </section>

          <SectionContainer className="bg-muted/30 border-t">
            <div className="text-center mb-16">
              <h2 className="mb-6">
                Built for the future of learning
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                Our mission is to create intelligent systems that understand context, adapt to individual needs, and deliver measurable results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <FeatureCard {...feature} variant="elevated" />
                </motion.div>
              ))}
            </div>
          </SectionContainer>

          <SectionContainer className="bg-secondary text-secondary-foreground">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-white mb-6">
                Ready to transform your organization?
              </h2>
              <p className="text-xl text-white/80 mb-10 leading-relaxed font-medium">
                Join forward-thinking schools and organizations using StormLink's intelligent applications to achieve better outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="btn-hover-lift h-14 px-8 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link to="/lingolabs">
                    Discover LingoLabs
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="btn-hover-lift h-14 px-8 text-base font-bold bg-transparent border-white/20 text-white hover:bg-white hover:text-secondary">
                  <Link to="/contact">Get in Touch</Link>
                </Button>
              </div>
            </div>
          </SectionContainer>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
