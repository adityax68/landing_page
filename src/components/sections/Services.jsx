import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Services = () => {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      title: 'Mental Health Assessment',
      description: 'Comprehensive AI-powered evaluations that identify patterns, triggers, and areas for improvement in your mental well-being.',
      features: ['Personalized questionnaires', 'AI analysis', 'Detailed reports', 'Progress tracking'],
      price: 'Free',
      popular: false
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'Therapy Sessions',
      description: 'Connect with licensed mental health professionals for one-on-one sessions, group therapy, and specialized treatment programs.',
      features: ['Licensed therapists', 'Video sessions', 'Group therapy', 'Specialized programs'],
      price: '$99/session',
      popular: true
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Wellness Monitoring',
      description: '24/7 tracking of your mental health metrics with AI-powered insights and personalized recommendations.',
      features: ['Real-time monitoring', 'AI insights', 'Personalized recommendations', 'Progress reports'],
      price: '$29/month',
      popular: false
    }
  ];

  const additionalServices = [
    {
      title: 'Crisis Intervention',
      description: 'Immediate support and resources for individuals experiencing mental health crises.',
      icon: '🚨'
    },
    {
      title: 'Meditation & Mindfulness',
      description: 'Guided sessions and tools to help you develop mindfulness practices.',
      icon: '🧘'
    },
    {
      title: 'Sleep Optimization',
      description: 'AI-powered sleep analysis and recommendations for better rest.',
      icon: '😴'
    },
    {
      title: 'Nutrition Guidance',
      description: 'Mental health-focused nutrition advice and meal planning.',
      icon: '🥗'
    }
  ];

  return (
    <section id="services" className="section-padding bg-slate-800/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Comprehensive Mental Health
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            From initial assessment to ongoing support, NeuroZone provides a complete range of 
            mental health services designed to meet you wherever you are in your wellness journey.
          </p>
        </div>

        {/* Main Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={index}
              variant={service.popular ? "bordered" : "default"}
              className={`relative ${service.popular ? 'ring-2 ring-primary-500' : ''}`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500/10 rounded-2xl text-primary-400 border border-primary-500/20 mb-6">
                  {service.icon}
                </div>
                
                {/* Title & Price */}
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <div className="text-3xl font-bold text-primary-400 mb-4">{service.price}</div>
                
                {/* Description */}
                <p className="text-slate-400 mb-6 leading-relaxed">{service.description}</p>
                
                {/* Features */}
                <ul className="text-left space-y-2 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-slate-300">
                      <svg className="w-4 h-4 text-success-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <Button 
                  variant={service.popular ? "primary" : "secondary"} 
                  size="lg" 
                  fullWidth
                >
                  {service.popular ? 'Get Started' : 'Learn More'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-8">
            Additional Wellness Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} variant="interactive" className="text-center p-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="text-lg font-semibold text-white mb-2">{service.title}</h4>
                <p className="text-slate-400 text-sm">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Enterprise Solutions */}
        <div className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl p-8 border border-primary-500/20">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Enterprise Solutions
            </h3>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              NeuroZone offers comprehensive mental health solutions for organizations, 
              helping you support your team's well-being and create a healthier workplace culture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Request Enterprise Demo
              </Button>
              <Button variant="ghost" size="lg">
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services; 