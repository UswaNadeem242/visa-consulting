import { Star, Quote } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const testimonials = [
  {
    name: 'Sarah Johnson',
    country: 'UK Student Visa',
    image: 'https://images.pexels.com/photos/3765114/pexels-photo-3765114.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'VisaConnect made my dream of studying in London a reality. The team was professional, responsive, and guided me through every step. Highly recommended!'
  },
  {
    name: 'Michael Chen',
    country: 'Germany Work Visa',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'Exceptional service! They handled my work visa application with such professionalism. I received my visa faster than expected. Thank you!'
  },
  {
    name: 'Priya Sharma',
    country: 'UK Family Visa',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'The team reunited me with my family in the UK. Their expertise and dedication were outstanding. Forever grateful for their support!'
  },
  {
    name: 'David Martinez',
    country: 'France Business Visa',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'Professional, knowledgeable, and efficient. They made the complex visa process simple. My business visa was approved without any issues!'
  },
  {
    name: 'Emma Williams',
    country: 'Netherlands Student Visa',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'Amazing experience from start to finish. The consultation was thorough and the process was smooth. I am now studying in Amsterdam!'
  },
  {
    name: 'Ahmed Hassan',
    country: 'UK Skilled Worker Visa',
    image: 'https://images.pexels.com/photos/2182975/pexels-photo-2182975.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'Best visa consultancy I have worked with. They are experts in their field and truly care about their clients success. Highly professional!'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from our satisfied clients who achieved their visa goals with us
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} animation="scale" delay={index * 100}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <Quote className="h-10 w-10 text-blue-500 mb-4 opacity-50" />

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.country}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
