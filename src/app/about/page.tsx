'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  FaHeart,
  FaLeaf,
  FaShieldAlt,
  FaUsers,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaStar,
  FaArrowRight,
  FaPhone,
  FaEye
} from 'react-icons/fa';

const values = [
  {
    icon: <FaHeart className="text-4xl text-ocean-600" />,
    title: 'Uncompromising Quality',
    description: 'Every detail reflects our commitment to excellence, from premium materials to world-class craftsmanship.'
  },
  {
    icon: <FaLeaf className="text-4xl text-ocean-500" />,
    title: 'Sustainable Luxury',
    description: 'Environmental stewardship woven into every aspect of our development and operations philosophy.'
  },
  {
    icon: <FaShieldAlt className="text-4xl text-ocean-700" />,
    title: 'Complete Transparency',
    description: 'Open communication and honest dealings with every stakeholder throughout the entire journey.'
  }
];

const milestones = [
  {
    year: '2021',
    title: 'Vision Born',
    description: 'Ocean Paradise concept conceived as the pinnacle of Caribbean luxury living.',
    icon: <FaStar />
  },
  {
    year: '2022',
    title: 'Land Secured',
    description: 'Prime beachfront location acquired in prestigious Uvero Alto.',
    icon: <FaMapMarkerAlt />
  },
  {
    year: '2023',
    title: 'Construction Launch',
    description: 'Groundbreaking ceremony marked the beginning of our ambitious vision.',
    icon: <FaCalendarAlt />
  }
];

const leadership = [
  {
    name: 'Isabella Torres',
    role: 'Visionary Director',
    image: '/pooloceanview.jpg',
    bio: 'Leading luxury developments across the Caribbean for over two decades.'
  },
  {
    name: 'Carlos Rodriguez',
    role: 'Development Principal', 
    image: '/building.jpg',
    bio: 'Award-winning architect with expertise in sustainable luxury construction.'
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-luxury-white">
      
      {/* Split-Screen Hero */}
      <section className="relative min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-screen items-center">
            
            {/* Left Content - 45% */}
            <div className="lg:col-span-5 space-y-8 py-20 lg:py-32">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full"></div>
                  <h1 className="text-4xl lg:text-6xl xl:text-7xl font-light text-sophisticated-dark leading-[1.1]">
                    Ocean
                    <span className="block font-serif italic text-ocean-600">Paradise</span>
                  </h1>
                </div>
                
                <p className="text-xl lg:text-2xl text-warm-gray-600 font-light leading-relaxed max-w-lg">
                  Where architectural brilliance meets the pristine beauty of the Caribbean Sea, 
                  creating an unparalleled luxury living experience.
                </p>
                
                {/* Floating Stats */}
                <div className="grid grid-cols-2 gap-6 pt-8">
                  <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                    <div className="text-3xl font-light text-ocean-600 mb-1">468</div>
                    <div className="text-sm text-warm-gray-600 uppercase tracking-wider">Luxury Residences</div>
                  </div>
                  <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                    <div className="text-3xl font-light text-ocean-700 mb-1">2028</div>
                    <div className="text-sm text-warm-gray-600 uppercase tracking-wider">Completion</div>
                  </div>
                </div>

                {/* Navigation Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <Link 
                    href="/properties" 
                    className="btn-glass-primary group"
                  >
                    <FaEye className="mr-2" />
                    <span>View Properties</span>
                    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link 
                    href="/contact" 
                    className="btn-glass-secondary group"
                  >
                    <FaPhone className="mr-2" />
                    <span>Schedule Tour</span>
                  </Link>
                </div>
              </motion.div>
            </div>
            
            {/* Right Image - 55% */}
            <div className="lg:col-span-7 relative h-screen lg:h-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                className="relative h-full lg:aspect-[4/5] overflow-hidden rounded-none lg:rounded-3xl"
              >
                <Image
                  src="/aerialview.jpg"
                  alt="Ocean Paradise Aerial View"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent lg:hidden"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Statement */}
      <section className="py-24 lg:py-32 bg-warm-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <h2 className="text-3xl lg:text-5xl font-light text-sophisticated-dark leading-[1.2]">
              We don't just build properties.
              <span className="block font-serif italic text-ocean-600 mt-2">We craft legacies.</span>
            </h2>
            
            <div className="w-24 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full mx-auto"></div>
            
            <p className="text-xl lg:text-2xl text-warm-gray-600 font-light leading-relaxed max-w-3xl mx-auto">
              Located in the prestigious Uvero Alto, Ocean Paradise represents more than luxury real estate—
              it's a carefully curated lifestyle where sophisticated design meets the untamed beauty of the Caribbean.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values - Minimalist 3-Column */}
      <section className="py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-light text-sophisticated-dark mb-4">
              Our Principles
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center group"
              >
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-luxury flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                </div>
                
                <h3 className="text-xl lg:text-2xl font-medium text-sophisticated-dark mb-4">
                  {value.title}
                </h3>
                
                <p className="text-warm-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline - Horizontal Elegance */}
      <section className="py-24 lg:py-32 bg-warm-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-light text-sophisticated-dark mb-4">
              Our Journey
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full mx-auto"></div>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-warm-gray-300 transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative text-center group"
                >
                  {/* Timeline Dot */}
                  <div className="hidden lg:flex absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-ocean-600 text-white rounded-full items-center justify-center text-xl z-10 group-hover:scale-110 transition-transform duration-300">
                    {milestone.icon}
                  </div>
                  
                  {/* Content Card */}
                  <div className="bg-white rounded-2xl shadow-luxury p-6 lg:p-8 lg:mt-20 group-hover:shadow-xl transition-shadow duration-300">
                    <div className="lg:hidden w-12 h-12 bg-ocean-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg">
                      {milestone.icon}
                    </div>
                    
                    <div className="text-2xl lg:text-3xl font-light text-ocean-600 mb-2">
                      {milestone.year}
                    </div>
                    
                    <h3 className="text-lg lg:text-xl font-medium text-sophisticated-dark mb-3">
                      {milestone.title}
                    </h3>
                    
                    <p className="text-warm-gray-600 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership - Elegant Two-Person Focus */}
      <section className="py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-light text-sophisticated-dark mb-4">
              Visionary Leadership
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {leadership.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 group-hover:shadow-xl transition-shadow duration-500">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl lg:text-3xl font-light text-sophisticated-dark">
                    {member.name}
                  </h3>
                  
                  <p className="text-ocean-600 font-medium">
                    {member.role}
                  </p>
                  
                  <p className="text-warm-gray-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Excellence */}
      <section className="py-24 lg:py-32 bg-warm-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Content */}
            <div className="lg:col-span-5 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full mb-6"></div>
                
                <h2 className="text-3xl lg:text-4xl font-light text-sophisticated-dark mb-6">
                  The Perfect
                  <span className="block font-serif italic text-ocean-600">Address</span>
                </h2>
                
                <p className="text-xl text-warm-gray-600 leading-relaxed mb-8">
                  Nestled in Uvero Alto's most exclusive enclave, Ocean Paradise offers 
                  unparalleled access to pristine beaches while maintaining sophisticated privacy.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-ocean-500 rounded-full"></div>
                    <span className="text-warm-gray-700">15 minutes to Punta Cana International Airport</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-ocean-600 rounded-full"></div>
                    <span className="text-warm-gray-700">Direct beachfront access to Caribbean waters</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-ocean-700 rounded-full"></div>
                    <span className="text-warm-gray-700">Surrounded by world-class resorts and golf courses</span>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Image */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative aspect-[5/4] overflow-hidden rounded-2xl shadow-luxury"
              >
                <Image
                  src="/beachview.jpg"
                  alt="Uvero Alto Beachfront Location"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle CTA - Integrated */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl lg:text-4xl font-light text-sophisticated-dark">
              Experience Ocean Paradise
            </h2>
            
            <p className="text-xl text-warm-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover why discerning individuals choose Ocean Paradise as their Caribbean sanctuary.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/properties" 
                className="btn-glass-primary group"
              >
                <FaEye className="mr-2" />
                <span>Explore Residences</span>
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link 
                href="/contact" 
                className="btn-glass-secondary group"
              >
                <FaPhone className="mr-2" />
                <span>Schedule Private Tour</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}