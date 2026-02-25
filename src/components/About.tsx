import { Award, Shield, Users, TrendingUp } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const features = [
  {
    icon: Award,
    title: 'Expert Team',
    description: 'Certified immigration consultants with 15+ years of experience'
  },
  {
    icon: Shield,
    title: '98% Success Rate',
    description: 'Proven track record with thousands of successful visa applications'
  },
  {
    icon: Users,
    title: 'Personalized Support',
    description: 'Dedicated case managers for one-on-one guidance throughout'
  },
  {
    icon: TrendingUp,
    title: 'Fast Processing',
    description: 'Streamlined process ensuring quick turnaround times'
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection animation="fade-right">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose VisaConnect?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We are a team of experienced immigration consultants dedicated to making your
                visa application process smooth, stress-free, and successful. With over 15 years
                of experience, we've helped thousands of clients achieve their dreams of living,
                studying, and working in the UK and Europe.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our comprehensive approach combines expert knowledge of immigration laws,
                meticulous attention to detail, and personalized support to ensure the best
                possible outcome for your application.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Learn More About Us
              </button>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-left">
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl hover:shadow-lg transition-all duration-300"
                >
                  <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-md">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
