import React from 'react';
import Card from '../ui/Card';

const About = () => {
  const stats = [
    { number: '50K+', label: 'Active Users', description: 'Trusting NeuroZone with their mental wellness' },
    { number: '95%', label: 'Satisfaction Rate', description: 'Based on user feedback and surveys' },
    { number: '24/7', label: 'Support Available', description: 'Round-the-clock mental health assistance' },
    { number: '99.9%', label: 'Uptime', description: 'Reliable platform availability' }
  ];

  const values = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Compassion First',
      description: 'We believe in treating every individual with empathy, understanding, and respect. Mental health is personal, and we\'re here to support your unique journey.'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Innovation Driven',
      description: 'Leveraging cutting-edge AI and machine learning to provide personalized insights and recommendations that adapt to your changing needs.'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: 'Privacy & Security',
      description: 'Your mental health data is sacred. We maintain the highest standards of security and privacy, ensuring your information remains completely confidential.'
    }
  ];

  return (
    <section id="about" className="section-padding bg-slate-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
              About NeuroZone
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Revolutionizing
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">
                Mental Healthcare
              </span>
            </h2>
            
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Founded with a mission to make mental health support accessible, affordable, and effective 
              for everyone, NeuroZone represents the convergence of human compassion and technological innovation.
            </p>
            
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Our platform combines advanced AI algorithms with evidence-based therapeutic approaches, 
              creating a comprehensive solution that adapts to individual needs while maintaining the 
              human touch that's essential for mental wellness.
            </p>

            {/* Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-400 border border-primary-500/20">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                    <p className="text-slate-400">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats & Visual */}
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} variant="elevated" className="text-center p-6">
                  <div className="text-3xl font-bold text-primary-400 mb-2">{stat.number}</div>
                  <div className="text-white font-semibold mb-1">{stat.label}</div>
                  <div className="text-sm text-slate-400">{stat.description}</div>
                </Card>
              ))}
            </div>

            {/* Mission Statement Card */}
            <Card variant="bordered" className="p-8 text-center">
              <div className="text-2xl font-bold text-white mb-4">
                Our Mission
              </div>
              <p className="text-slate-300 leading-relaxed">
                "To democratize mental healthcare by providing accessible, personalized, and 
                evidence-based support that empowers individuals to take control of their 
                mental well-being and live their best lives."
              </p>
            </Card>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-success-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-success-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">FDA Registered</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-success-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">ISO 27001</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 