import React, { useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Textarea } from './components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Badge } from './components/ui/badge';
import { CheckCircle, Phone, Mail, MapPin, Home, Palette, Wrench, Star, Menu, X } from 'lucide-react';
import axios from 'axios';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/contact`, formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', projectType: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(''), 3000);
    }
  };

  const services = [
    {
      icon: <Home className="w-12 h-12 text-olive-600" />,
      title: "Residential Construction",
      description: "Complete home construction services from foundation to finish, tailored to your vision and lifestyle.",
      image: "https://images.unsplash.com/photo-1647025980693-04e6b24a6d78?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzU1NDUwNjM5fDA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: <Palette className="w-12 h-12 text-olive-600" />,
      title: "Interior Design",
      description: "Transform your spaces with our expert interior design services, creating beautiful and functional environments.",
      image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwwfHx8fDE3NTU0NTA2NDR8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: <Wrench className="w-12 h-12 text-olive-600" />,
      title: "Home Renovation",
      description: "Breathe new life into your existing spaces with our comprehensive renovation and remodeling solutions.",
      image: "https://images.unsplash.com/photo-1668026694348-b73c5eb5e299?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwwfHx8fDE3NTU0NTA2NDR8MA&ixlib=rb-4.1.0&q=85"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Homeowner",
      content: "Sthavia transformed our dream home into reality. Their attention to detail and craftsmanship exceeded our expectations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Property Developer",
      content: "Professional, reliable, and innovative. Sthavia delivered our luxury residential project on time and within budget.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Interior Design Client",
      content: "The interior design team created a space that perfectly reflects our family's lifestyle. Absolutely stunning work!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-olive-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-olive-600 rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-olive-800">Sthavia</h1>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-olive-700 hover:text-olive-600 font-medium transition-colors">Home</a>
              <a href="#services" className="text-olive-700 hover:text-olive-600 font-medium transition-colors">Services</a>
              <a href="#about" className="text-olive-700 hover:text-olive-600 font-medium transition-colors">About</a>
              <a href="#testimonials" className="text-olive-700 hover:text-olive-600 font-medium transition-colors">Testimonials</a>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-olive-600 hover:bg-olive-700 text-white px-6 py-2 rounded-lg">
                    Get Quote
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Get Your Free Consultation</DialogTitle>
                    <DialogDescription>
                      Tell us about your project and we'll get back to you with a detailed quote.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="projectType">Project Type</Label>
                      <Input
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        placeholder="e.g., New Construction, Interior Design, Renovation"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Project Details</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your vision, timeline, and any specific requirements..."
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-olive-600 hover:bg-olive-700"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Request'}
                    </Button>
                    {submitStatus === 'success' && (
                      <p className="text-green-600 text-sm">Thank you! We'll contact you within 24 hours.</p>
                    )}
                    {submitStatus === 'error' && (
                      <p className="text-red-600 text-sm">Something went wrong. Please try again or call us directly.</p>
                    )}
                  </form>
                </DialogContent>
              </Dialog>
            </nav>

            <button 
              className="md:hidden text-olive-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-olive-100 pt-4">
              <div className="flex flex-col space-y-4">
                <a href="#home" className="text-olive-700 hover:text-olive-600 font-medium">Home</a>
                <a href="#services" className="text-olive-700 hover:text-olive-600 font-medium">Services</a>
                <a href="#about" className="text-olive-700 hover:text-olive-600 font-medium">About</a>
                <a href="#testimonials" className="text-olive-700 hover:text-olive-600 font-medium">Testimonials</a>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-olive-600 hover:bg-olive-700 text-white w-full">
                      Get Quote
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Get Your Free Consultation</DialogTitle>
                      <DialogDescription>
                        Tell us about your project and we'll get back to you with a detailed quote.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="name-mobile">Full Name</Label>
                        <Input
                          id="name-mobile"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email-mobile">Email</Label>
                        <Input
                          id="email-mobile"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone-mobile">Phone Number</Label>
                        <Input
                          id="phone-mobile"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="projectType-mobile">Project Type</Label>
                        <Input
                          id="projectType-mobile"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          placeholder="e.g., New Construction, Interior Design, Renovation"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="message-mobile">Project Details</Label>
                        <Textarea
                          id="message-mobile"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us about your vision, timeline, and any specific requirements..."
                          className="mt-1"
                          rows={4}
                        />
                      </div>
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-olive-600 hover:bg-olive-700"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Request'}
                      </Button>
                      {submitStatus === 'success' && (
                        <p className="text-green-600 text-sm">Thank you! We'll contact you within 24 hours.</p>
                      )}
                      {submitStatus === 'error' && (
                        <p className="text-red-600 text-sm">Something went wrong. Please try again or call us directly.</p>
                      )}
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center bg-gradient-to-br from-olive-50 to-sage-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-olive-100 text-olive-800 hover:bg-olive-200">
                  Premium Construction & Design
                </Badge>
                <h2 className="text-5xl lg:text-6xl font-bold text-olive-900 leading-tight">
                  Crafting Your
                  <span className="text-olive-600"> Dream Spaces</span>
                </h2>
                <p className="text-xl text-olive-700 leading-relaxed">
                  From luxurious residential construction to stunning interior design, we bring your vision to life with unmatched craftsmanship and attention to detail.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-olive-600 hover:bg-olive-700 text-white px-8 py-3 text-lg">
                      Start Your Project
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Get Your Free Consultation</DialogTitle>
                      <DialogDescription>
                        Tell us about your project and we'll get back to you with a detailed quote.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="name-hero">Full Name</Label>
                        <Input
                          id="name-hero"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email-hero">Email</Label>
                        <Input
                          id="email-hero"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone-hero">Phone Number</Label>
                        <Input
                          id="phone-hero"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="projectType-hero">Project Type</Label>
                        <Input
                          id="projectType-hero"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          placeholder="e.g., New Construction, Interior Design, Renovation"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="message-hero">Project Details</Label>
                        <Textarea
                          id="message-hero"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us about your vision, timeline, and any specific requirements..."
                          className="mt-1"
                          rows={4}
                        />
                      </div>
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-olive-600 hover:bg-olive-700"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Request'}
                      </Button>
                      {submitStatus === 'success' && (
                        <p className="text-green-600 text-sm">Thank you! We'll contact you within 24 hours.</p>
                      )}
                      {submitStatus === 'error' && (
                        <p className="text-red-600 text-sm">Something went wrong. Please try again or call us directly.</p>
                      )}
                    </form>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" size="lg" className="border-olive-600 text-olive-600 hover:bg-olive-50 px-8 py-3 text-lg">
                  View Portfolio
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-olive-800">150+</p>
                  <p className="text-sm text-olive-600">Projects Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-olive-800">15+</p>
                  <p className="text-sm text-olive-600">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-olive-800">98%</p>
                  <p className="text-sm text-olive-600">Client Satisfaction</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1685382807533-9bd52421457c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzU1NDUwNjM5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Luxury residential construction"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-olive-900/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                  <div>
                    <p className="font-semibold text-olive-800">Quality Assured</p>
                    <p className="text-sm text-olive-600">Premium Materials & Craftsmanship</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-olive-100 text-olive-800 hover:bg-olive-200">
              Our Services
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-olive-900">
              Excellence in Every Detail
            </h2>
            <p className="text-xl text-olive-700 max-w-3xl mx-auto">
              We specialize in creating exceptional residential spaces that combine luxury, functionality, and your unique style.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-olive-100 hover:border-olive-200">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-olive-900/40 to-transparent"></div>
                </div>
                <CardHeader className="text-center space-y-4">
                  <div className="flex justify-center">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl text-olive-800">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-olive-600 text-center leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <div className="mt-6 text-center">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="border-olive-600 text-olive-600 hover:bg-olive-50">
                          Get Quote
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Get Quote for {service.title}</DialogTitle>
                          <DialogDescription>
                            Tell us about your {service.title.toLowerCase()} project and we'll get back to you with a detailed quote.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div>
                            <Label htmlFor={`name-${index}`}>Full Name</Label>
                            <Input
                              id={`name-${index}`}
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor={`email-${index}`}>Email</Label>
                            <Input
                              id={`email-${index}`}
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor={`phone-${index}`}>Phone Number</Label>
                            <Input
                              id={`phone-${index}`}
                              name="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={handleInputChange}
                              required
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor={`projectType-${index}`}>Project Type</Label>
                            <Input
                              id={`projectType-${index}`}
                              name="projectType"
                              value={formData.projectType || service.title}
                              onChange={handleInputChange}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor={`message-${index}`}>Project Details</Label>
                            <Textarea
                              id={`message-${index}`}
                              name="message"
                              value={formData.message}
                              onChange={handleInputChange}
                              placeholder="Tell us about your vision, timeline, and any specific requirements..."
                              className="mt-1"
                              rows={4}
                            />
                          </div>
                          <Button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full bg-olive-600 hover:bg-olive-700"
                          >
                            {isSubmitting ? 'Sending...' : 'Send Request'}
                          </Button>
                          {submitStatus === 'success' && (
                            <p className="text-green-600 text-sm">Thank you! We'll contact you within 24 hours.</p>
                          )}
                          {submitStatus === 'error' && (
                            <p className="text-red-600 text-sm">Something went wrong. Please try again or call us directly.</p>
                          )}
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-olive-50 to-sage-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-olive-100 text-olive-800 hover:bg-olive-200">
                  About Sthavia
                </Badge>
                <h2 className="text-4xl lg:text-5xl font-bold text-olive-900">
                  Building Dreams Since 2008
                </h2>
                <p className="text-lg text-olive-700 leading-relaxed">
                  At Sthavia, we believe that every space tells a story. With over 15 years of experience in residential construction and interior design, we've helped countless families create their perfect homes.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-olive-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-olive-800 mb-2">Expert Craftsmanship</h3>
                    <p className="text-olive-600">Our skilled artisans and contractors bring decades of experience to every project, ensuring the highest quality standards.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-olive-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-olive-800 mb-2">Personalized Design</h3>
                    <p className="text-olive-600">We work closely with you to understand your vision and create spaces that reflect your unique lifestyle and preferences.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-olive-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-olive-800 mb-2">Timely Delivery</h3>
                    <p className="text-olive-600">We pride ourselves on completing projects on schedule while maintaining our uncompromising quality standards.</p>
                  </div>
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-olive-600 hover:bg-olive-700 text-white px-8 py-3">
                    Schedule Consultation
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Schedule Your Free Consultation</DialogTitle>
                    <DialogDescription>
                      Let's discuss your project and explore how we can bring your vision to life.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name-about">Full Name</Label>
                      <Input
                        id="name-about"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email-about">Email</Label>
                      <Input
                        id="email-about"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone-about">Phone Number</Label>
                      <Input
                        id="phone-about"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="projectType-about">Project Type</Label>
                      <Input
                        id="projectType-about"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        placeholder="e.g., New Construction, Interior Design, Renovation"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message-about">Project Details</Label>
                      <Textarea
                        id="message-about"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your vision, timeline, and any specific requirements..."
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-olive-600 hover:bg-olive-700"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Request'}
                    </Button>
                    {submitStatus === 'success' && (
                      <p className="text-green-600 text-sm">Thank you! We'll contact you within 24 hours.</p>
                    )}
                    {submitStatus === 'error' && (
                      <p className="text-red-600 text-sm">Something went wrong. Please try again or call us directly.</p>
                    )}
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1730018277761-d27e6ddccf79?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzU1NDUwNjM5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Interior design work"
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
                <img 
                  src="https://images.unsplash.com/photo-1649083048770-82e8ffd80431?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwwfHx8fDE3NTU0NTA2NDR8MA&ixlib=rb-4.1.0&q=85"
                  alt="Modern living space"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://images.unsplash.com/photo-1730018277774-b39caa3a004b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzU1NDUwNjM5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Construction project"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
                <img 
                  src="https://images.pexels.com/photos/33479080/pexels-photo-33479080.jpeg"
                  alt="Architecture detail"
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-olive-100 text-olive-800 hover:bg-olive-200">
              Client Testimonials
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-olive-900">
              What Our Clients Say
            </h2>
            <p className="text-xl text-olive-700 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about their experience with Sthavia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 border-olive-100">
                <CardHeader className="space-y-4">
                  <div className="flex justify-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-olive-700 italic leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-olive-800">{testimonial.name}</h4>
                    <p className="text-sm text-olive-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-olive-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-olive-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Sthavia</h3>
              </div>
              <p className="text-olive-200 leading-relaxed">
                Creating exceptional residential spaces with unmatched craftsmanship and personalized design solutions.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="text-olive-200 hover:text-white hover:bg-olive-800">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </Button>
                <Button variant="ghost" size="sm" className="text-olive-200 hover:text-white hover:bg-olive-800">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </Button>
                <Button variant="ghost" size="sm" className="text-olive-200 hover:text-white hover:bg-olive-800">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.744-1.378l-.628 2.43c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.012.001z"/>
                  </svg>
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Services</h4>
              <ul className="space-y-2 text-olive-200">
                <li><a href="#" className="hover:text-white transition-colors">Residential Construction</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Interior Design</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Home Renovation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kitchen Remodeling</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bathroom Design</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Company</h4>
              <ul className="space-y-2 text-olive-200">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact</h4>
              <div className="space-y-3 text-olive-200">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5" />
                  <span>info@sthavia.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5" />
                  <span>123 Design Street, City, State 12345</span>
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-olive-600 hover:bg-olive-700 text-white w-full">
                    Get Free Quote
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Get Your Free Quote</DialogTitle>
                    <DialogDescription>
                      Tell us about your project and we'll get back to you with a detailed quote.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name-footer">Full Name</Label>
                      <Input
                        id="name-footer"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email-footer">Email</Label>
                      <Input
                        id="email-footer"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone-footer">Phone Number</Label>
                      <Input
                        id="phone-footer"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="projectType-footer">Project Type</Label>
                      <Input
                        id="projectType-footer"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        placeholder="e.g., New Construction, Interior Design, Renovation"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message-footer">Project Details</Label>
                      <Textarea
                        id="message-footer"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your vision, timeline, and any specific requirements..."
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-olive-600 hover:bg-olive-700"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Request'}
                    </Button>
                    {submitStatus === 'success' && (
                      <p className="text-green-600 text-sm">Thank you! We'll contact you within 24 hours.</p>
                    </div>
                    {submitStatus === 'error' && (
                      <p className="text-red-600 text-sm">Something went wrong. Please try again or call us directly.</p>
                    )}
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="border-t border-olive-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-olive-200 text-sm">
                © 2025 Sthavia Construction & Design. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm text-olive-200">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;