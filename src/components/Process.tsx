import { FileText, CheckCircle, Send, Plane } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const steps = [
  {
    icon: FileText,
    title: 'Consultation',
    description: 'Book a free consultation to discuss your visa requirements and eligibility'
  },
  {
    icon: CheckCircle,
    title: 'Document Review',
    description: 'Our experts review and verify all your documents for accuracy'
  },
  {
    icon: Send,
    title: 'Application Submit',
    description: 'We prepare and submit your application with complete documentation'
  },
  {
    icon: Plane,
    title: 'Visa Approval',
    description: 'Track your application status and receive your visa approval'
  }
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-gradient-to-br from-blue-600 to-cyan-500 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Simple 4-Step Process
          </h2>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            We've streamlined the visa application process to make it as easy as possible
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <AnimatedSection key={index} animation="fade-up" delay={index * 150}>
              <div className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="absolute -top-6 left-8 bg-gradient-to-br from-orange-400 to-pink-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                    {index + 1}
                  </div>

                  <div className="mt-6 mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-400 w-16 h-16 rounded-xl flex items-center justify-center">
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <div className="w-8 h-0.5 bg-white"></div>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
