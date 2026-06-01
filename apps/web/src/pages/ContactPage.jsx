
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Mail, MapPin, Phone } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SectionContainer from '@/components/SectionContainer.jsx';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      try {
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        const newSubmission = {
          ...formData,
          timestamp: new Date().toISOString(),
          id: Date.now()
        };
        submissions.push(newSubmission);
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

        toast.success('Message sent successfully. We will get back to you soon.');
        
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } catch (error) {
        toast.error('Failed to send message. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'info@stormlink.ai',
      link: 'mailto:info@stormlink.ai'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      title: 'Office',
      content: 'San Francisco, CA',
      link: null
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact StormLink - Get in touch about LingoLabs and our solutions</title>
        <meta name="description" content="Contact StormLink to learn more about LingoLabs, request a demo, or discuss how our AI-powered solutions can benefit your organization." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <SectionContainer className="bg-muted/20 border-b">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h1 className="mb-6 text-secondary">
                  Get in touch
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                  Have questions about LingoLabs or want to schedule a demo? We'd love to hear from you.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="lg:col-span-2"
                >
                  <Card className="shadow-xl border-transparent">
                    <CardHeader className="p-8 pb-4">
                      <CardTitle className="text-2xl font-bold text-secondary">Send us a message</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 pt-4">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <Label htmlFor="name" className="text-sm font-bold text-secondary">Name</Label>
                            <Input
                              id="name"
                              name="name"
                              type="text"
                              placeholder="Maya Chen"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="h-12 text-foreground placeholder:text-muted-foreground border-border focus-visible:ring-primary focus-visible:ring-offset-2 bg-background"
                            />
                          </div>
                          <div className="space-y-3">
                            <Label htmlFor="email" className="text-sm font-bold text-secondary">Email</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              placeholder="maya@school.edu"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="h-12 text-foreground placeholder:text-muted-foreground border-border focus-visible:ring-primary focus-visible:ring-offset-2 bg-background"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label htmlFor="subject" className="text-sm font-bold text-secondary">Subject</Label>
                          <Input
                            id="subject"
                            name="subject"
                            type="text"
                            placeholder="Demo request for LingoLabs"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            className="h-12 text-foreground placeholder:text-muted-foreground border-border focus-visible:ring-primary focus-visible:ring-offset-2 bg-background"
                          />
                        </div>

                        <div className="space-y-3">
                          <Label htmlFor="message" className="text-sm font-bold text-secondary">Message</Label>
                          <Textarea
                            id="message"
                            name="message"
                            placeholder="Tell us about your school and how we can help..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={6}
                            className="text-foreground placeholder:text-muted-foreground border-border focus-visible:ring-primary focus-visible:ring-offset-2 bg-background resize-none p-4"
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full btn-hover-lift h-14 text-base font-bold"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="space-y-8"
                >
                  <Card className="shadow-lg border-transparent">
                    <CardHeader className="p-8 pb-4">
                      <CardTitle className="text-xl font-bold text-secondary">Contact Information</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 pt-4 space-y-8">
                      {contactInfo.map((info) => (
                        <div key={info.title} className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 shadow-sm">
                            <info.icon className="w-6 h-6" />
                          </div>
                          <div className="pt-1">
                            <h3 className="font-bold text-secondary mb-1">{info.title}</h3>
                            {info.link ? (
                              <a
                                href={info.link}
                                className="text-muted-foreground font-medium hover:text-primary transition-colors"
                              >
                                {info.content}
                              </a>
                            ) : (
                              <p className="text-muted-foreground font-medium">{info.content}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="shadow-lg border-transparent bg-secondary text-secondary-foreground">
                    <CardContent className="p-8">
                      <h3 className="font-bold text-xl mb-3 text-white">
                        Looking for a demo?
                      </h3>
                      <p className="text-base text-white/80 leading-relaxed font-medium">
                        Schedule a personalized walkthrough of LingoLabs and see how it can transform language learning at your school.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </SectionContainer>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
