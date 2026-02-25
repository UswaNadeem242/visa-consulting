import { GraduationCap, Briefcase, Users, Heart, Building2, Plane } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const services = [
  {
    icon: GraduationCap,
    title: 'Student Visas',
    description: 'Complete assistance for student visa applications to UK and European universities.',
    features: ['University selection', 'Document preparation', 'Interview coaching']
  },
  {
    icon: Briefcase,
    title: 'Work Visas',
    description: 'Expert guidance for skilled worker visas and employment-based immigration.',
    features: ['Job sponsor liaison', 'Work permit processing', 'Skilled worker visa']
  },
  {
    icon: Heart,
    title: 'Family Visas',
    description: 'Reunite with your loved ones through family reunion and spouse visas.',
    features: ['Spouse visa', 'Dependent visa', 'Family reunion']
  },
  {
    icon: Building2,
    title: 'Business Visas',
    description: 'Comprehensive support for entrepreneurs and business investors.',
    features: ['Investor visa', 'Innovator visa', 'Business expansion']
  },
  {
    icon: Plane,
    title: 'Tourist Visas',
    description: 'Quick and efficient processing for short-term visit visas.',
    features: ['Schengen visa', 'UK tourist visa', 'Multiple entry']
  },
  {
    icon: Users,
    title: 'Settlement & PR',
    description: 'Pathway to permanent residency and citizenship applications.',
    features: ['ILR applications', 'Citizenship', 'Long-term residence']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Visa Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive visa consulting services tailored to your unique needs
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection
              key={index}
              animation="scale"
              delay={index * 100}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full border border-gray-100">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-400 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
