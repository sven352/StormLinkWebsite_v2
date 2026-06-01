
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  MessageSquare, 
  Zap, 
  Globe, 
  BarChart3, 
  Award,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SectionContainer from '@/components/SectionContainer.jsx';
import FeatureCard from '@/components/FeatureCard.jsx';
import BenefitCard from '@/components/BenefitCard.jsx';
import UseCaseCard from '@/components/UseCaseCard.jsx';

const LingoLabsPage = () => {
  const useCases = [
    {
      icon: BookOpen,
      title: 'Classroom integration',
      description: 'Seamlessly integrate LingoLabs into your existing curriculum with tools designed for teachers and aligned with educational standards.',
      image: 'https://images.unsplash.com/photo-1677696795233-5ef097695f12'
    },
    {
      icon: Users,
      title: 'Student engagement',
      description: 'Keep students motivated with interactive lessons, gamified challenges, and personalized learning paths that adapt to their progress.'
    },
    {
      icon: TrendingUp,
      title: 'Teacher tools',
      description: 'Empower educators with comprehensive dashboards, automated grading, and insights that help identify where students need support.'
    },
    {
      icon: BarChart3,
      title: 'Progress tracking',
      description: 'Monitor student advancement with detailed analytics, skill assessments, and reports that demonstrate learning outcomes.',
      image: 'https://images.unsplash.com/photo-1686061592689-312bbfb5c055'
    }
  ];

  const features = [
    {
      icon: MessageSquare,
      title: 'Interactive lessons',
      description: 'Conversational AI guides students through lessons with real-time feedback and adaptive difficulty levels.'
    },
    {
      icon: Zap,
      title: 'Real-time feedback',
      description: 'Instant corrections and explanations help students learn from mistakes and build confidence as they progress.'
    },
    {
      icon: Award,
      title: 'Gamification',
      description: 'Points, badges, and leaderboards make learning fun while encouraging consistent practice and achievement.'
    },
    {
      icon: Globe,
      title: 'Multi-language support',
      description: 'Support for 40+ languages with native speaker pronunciation and culturally relevant content.'
    }
  ];

  const benefits = [
    {
      title: 'Improved student outcomes',
      description: 'Students using LingoLabs show measurable improvement in language proficiency, with personalized learning paths that adapt to individual needs.',
      stats: { value: '47%', label: 'faster progress' }
    },
    {
      title: 'Teacher efficiency',
      description: 'Automated grading and progress tracking free up teachers to focus on personalized instruction and student support.',
      stats: { value: '8.3hrs', label: 'saved per week' }
    },
    {
      title: 'Scalable deployment',
      description: 'Cloud-based infrastructure supports schools of any size, from single classrooms to district-wide implementations.',
      stats: { value: '2,847', label: 'active schools' }
    },
    {
      title: 'Data-driven insights',
      description: 'Comprehensive analytics help administrators understand program effectiveness and make informed decisions about curriculum.',
      stats: { value: '12.4k', label: 'data points tracked' }
    }
  ];

  return (
    <>
      <Helmet>
        <title>LingoLabs - AI-powered language learning for schools | StormLink</title>
        <meta name="description" content="LingoLabs brings adaptive, AI-powered language learning to classrooms. Interactive lessons, real-time feedback, and comprehensive teacher tools that improve student outcomes." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-background border-b">
            <div className="noise-overlay" />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-accent/30 to-transparent pointer-events-none" />
            
            <div className="section-container relative z-10 py-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-bold mb-8 shadow-sm">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="uppercase tracking-wider">AI-Powered Learning</span>
                  </div>
                  <h1 className="mb-6 leading-tight text-secondary">
                    Language learning that adapts to every student
                  </h1>
                  <p className="text-xl text-muted-foreground mb-10 leading-relaxed font-medium max-w-xl">
                    LingoLabs combines AI-driven personalization with proven pedagogical methods to help students master new languages faster and with greater confidence.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button asChild size="lg" className="btn-hover-lift h-14 px-8 text-base font-bold">
                      <Link to="/contact">
                        Request Demo
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="btn-hover-lift h-14 px-8 text-base font-bold border-2 border-border hover:bg-accent hover:text-accent-foreground">
                      <a href="#features">Learn More</a>
                    </Button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <img
                    src="https://images.unsplash.com/photo-1677696795233-5ef097695f12"
                    alt="LingoLabs interactive learning interface with AI-powered language lessons"
                    className="rounded-3xl shadow-xl w-full border border-border"
                  />
                  <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary rounded-full blur-[80px] opacity-20 pointer-events-none" />
                </motion.div>
              </div>
            </div>
          </section>

          <SectionContainer id="uses" className="bg-muted/30">
            <div className="text-center mb-16">
              <h2 className="mb-6 text-secondary">
                Primary uses
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                LingoLabs fits naturally into your educational ecosystem with tools designed for every stakeholder.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <UseCaseCard {...useCase} />
                </motion.div>
              ))}
            </div>
          </SectionContainer>

          <SectionContainer id="features" className="bg-background border-y">
            <div className="text-center mb-16">
              <h2 className="mb-6 text-secondary">
                Key features
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                Powerful capabilities that make language learning effective and engaging.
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

          <SectionContainer className="bg-muted/30">
            <div className="text-center mb-16">
              <h2 className="mb-6 text-secondary">
                Benefits that matter
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                Real results for students, teachers, and administrators.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <BenefitCard {...benefit} />
                </motion.div>
              ))}
            </div>
          </SectionContainer>

          <SectionContainer className="bg-primary text-primary-foreground">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-primary-foreground mb-6 text-4xl font-extrabold tracking-tight">
                Ready to bring LingoLabs to your school?
              </h2>
              <p className="text-xl mb-10 leading-relaxed font-semibold opacity-90">
                Schedule a personalized demo to see how LingoLabs can transform language learning in your classrooms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="btn-hover-lift h-14 px-8 text-base font-bold bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg">
                  <Link to="/contact">
                    Request Demo
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="btn-hover-lift h-14 px-8 text-base font-bold bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Link to="/">Learn About StormLink</Link>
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

export default LingoLabsPage;
