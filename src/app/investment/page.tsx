'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaChartBar, FaCalculator, FaChartLine, FaShieldAlt, FaDollarSign, FaHome, FaGlobe, FaHandshake, FaClock, FaInfoCircle } from 'react-icons/fa';
import { useROICalculator } from '@/hooks/useROICalculator';

const investmentBenefits = [
  {
    icon: <FaChartBar />,
    title: 'High ROI Potential',
    description: 'Expected returns of 8-12% annually through rental income and property appreciation',
    highlight: '8-12% ROI'
  },
  {
    icon: <FaGlobe />,
    title: 'Prime Location',
    description: 'Punta Cana is a world-class destination with consistent tourism growth',
    highlight: 'Tourism Hub'
  },
  {
    icon: <FaHome />,
    title: 'Rental Income',
    description: 'Short-term vacation rentals generate substantial monthly income',
    highlight: '$2,000-5,000/month'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Legal Security',
    description: 'Full legal ownership rights for foreign investors in Dominican Republic',
    highlight: '100% Ownership'
  },
  {
    icon: <FaChartLine />,
    title: 'Market Growth',
    description: 'Dominican Republic real estate market showing consistent 5-7% annual growth',
    highlight: '5-7% Growth'
  },
  {
    icon: <FaDollarSign />,
    title: 'Tax Benefits',
    description: 'Favorable tax structure for foreign property investors',
    highlight: 'Tax Advantages'
  }
];

const investmentPlans = [
  {
    title: 'Starter Investment',
    priceRange: '$147,000 - $220,000',
    type: '1-Bedroom Apartment',
    features: [
      'Ocean or Garden View',
      'Fully Furnished',
      'Property Management',
      'Rental Program Access'
    ],
    expectedROI: '8-10%',
    rentRange: '$1,200-2,200/month',
    ideal: 'First-time investors'
  },
  {
    title: 'Premium Investment',
    priceRange: '$250,000 - $450,000',
    type: '2-Bedroom Apartment',
    features: [
      'Ocean View',
      'Premium Finishes',
      'Concierge Service',
      'Priority Bookings'
    ],
    expectedROI: '10-12%',
    rentRange: '$2,200-3,800/month',
    ideal: 'Experienced investors'
  },
  {
    title: 'Luxury Investment',
    priceRange: '$500,000 - $1.2M+',
    type: 'Penthouse & Luxury Suites',
    features: [
      'Panoramic Ocean Views',
      'Private Terrace',
      'VIP Services',
      'Exclusive Amenities'
    ],
    expectedROI: '12-15%',
    rentRange: '$4,000-8,000/month',
    ideal: 'Luxury portfolio'
  }
];

const processSteps = [
  {
    step: 1,
    title: 'Initial Consultation',
    description: 'Meet with our investment specialists to discuss your goals and budget',
    duration: '1-2 hours'
  },
  {
    step: 2,
    title: 'Property Selection',
    description: 'Choose from our curated selection of investment properties',
    duration: '1-3 days'
  },
  {
    step: 3,
    title: 'Due Diligence',
    description: 'Review all legal documents and property details with our legal team',
    duration: '5-7 days'
  },
  {
    step: 4,
    title: 'Financing & Payment',
    description: 'Secure financing options and complete payment schedules',
    duration: '7-14 days'
  },
  {
    step: 5,
    title: 'Legal Process',
    description: 'Complete all legal requirements and property registration',
    duration: '30-45 days'
  },
  {
    step: 6,
    title: 'Property Delivery',
    description: 'Receive your property keys and begin generating rental income upon completion',
    duration: '2028'
  }
];

export default function InvestmentPage() {
  const { inputs, updateInput, results, formatCurrency, formatPercentage } = useROICalculator();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-gradient-to-r from-ocean-900 to-ocean-700 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Investment Opportunities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8"
          >
            Discover lucrative investment opportunities in one of the Caribbean&apos;s most desirable destinations
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="#calculator" className="btn-primary-luxury-dark">
              <FaCalculator className="mr-2" />
              ROI Calculator
            </Link>
            <Link href="#plans" className="btn-secondary-dark">
              View Investment Plans
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Investment Benefits */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800">
              Why Invest in Ocean Paradise?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our luxury beachfront development offers exceptional investment potential with multiple income streams and strong capital appreciation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {investmentBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100"
              >
                <div className="text-4xl text-ocean-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-ocean-800 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {benefit.description}
                </p>
                <div className="bg-ocean-50 text-ocean-700 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                  {benefit.highlight}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Plans */}
      <section id="plans" className="section-padding bg-gradient-to-br from-ocean-50 to-silver-50">
        <div className="max-w-7xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800">
              Investment Plans
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose the investment plan that best fits your portfolio and financial goals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {investmentPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-ocean-600 to-ocean-700 text-white p-6">
                  <h3 className="text-2xl font-serif font-bold mb-2">{plan.title}</h3>
                  <div className="text-3xl font-bold mb-2">{plan.priceRange}</div>
                  <div className="text-ocean-100">{plan.type}</div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="font-semibold text-ocean-800 mb-3">Features Include:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <span className="w-2 h-2 bg-ocean-500 rounded-full mr-3"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Expected ROI:</span>
                      <span className="font-semibold text-ocean-600">{plan.expectedROI}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Rental Income:</span>
                      <span className="font-semibold text-ocean-600">{plan.rentRange}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Ideal for:</span>
                      <span className="font-semibold text-gray-700">{plan.ideal}</span>
                    </div>
                  </div>
                  <Link href="/#contact" className="btn-primary w-full text-center block">
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="calculator" className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800">
              ROI Calculator
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Calculate your potential return on investment with our interactive tool
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-ocean-50 to-silver-50 p-8 rounded-2xl shadow-lg"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-serif font-bold text-ocean-800 mb-6">Investment Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Value</label>
                    <input
                      type="number"
                      value={inputs.propertyValue}
                      onChange={(e) => updateInput('propertyValue', Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Down Payment %</label>
                    <input
                      type="number"
                      value={inputs.downPaymentPercent}
                      onChange={(e) => updateInput('downPaymentPercent', Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Rental Income</label>
                    <input
                      type="number"
                      value={inputs.monthlyRent}
                      onChange={(e) => updateInput('monthlyRent', Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Annual Appreciation %</label>
                    <input
                      type="number"
                      value={inputs.annualAppreciation}
                      onChange={(e) => updateInput('annualAppreciation', Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occupancy Rate %</label>
                    <input
                      type="number"
                      value={inputs.occupancyRate}
                      onChange={(e) => updateInput('occupancyRate', Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500"
                    />
                  </div>
                  <div className="bg-ocean-100 p-3 rounded-lg">
                    <div className="flex items-center text-sm text-ocean-700">
                      <FaInfoCircle className="mr-2" />
                      <span>Initial Investment: {formatCurrency(results.initialInvestment)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-ocean-800 mb-6">Projected Returns</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Annual Rental Income:</span>
                      <span className="font-bold text-ocean-600">{formatCurrency(results.annualRentalIncome)}</span>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Net Annual Income:</span>
                      <span className="font-bold text-ocean-600">{formatCurrency(results.netAnnualIncome)}</span>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Annual Appreciation:</span>
                      <span className="font-bold text-ocean-600">{formatCurrency(results.annualAppreciationAmount)}</span>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Annual Return:</span>
                      <span className="font-bold text-ocean-600">{formatCurrency(results.totalAnnualReturn)}</span>
                    </div>
                  </div>
                  <div className="bg-ocean-100 p-4 rounded-lg">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-ocean-800 font-semibold">Total ROI:</span>
                        <span className="text-2xl font-bold text-ocean-600">{formatPercentage(results.roiPercentage)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-ocean-700">Cash-on-Cash Return:</span>
                        <span className="font-semibold text-ocean-600">{formatPercentage(results.cashOnCashReturn)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-silver-100 p-4 rounded-lg">
                    <div className="text-center">
                      <div className="text-sm text-gray-600 mb-1">5-Year Total Return</div>
                      <div className="text-xl font-bold text-silver-600">{formatCurrency(results.totalReturn5Years)}</div>
                      <div className="text-xs text-gray-500">Property delivered in 2028</div>
                    </div>
                  </div>
                </div>
                <Link href="/#contact" className="btn-primary w-full mt-6 text-center block">
                  Get Detailed Analysis
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Investment Process */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800">
              Investment Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our streamlined process makes investing in Ocean Paradise simple and secure
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-ocean-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                    {step.step}
                  </div>
                  <div className="text-sm text-gray-500">
                    <FaClock className="inline mr-1" />
                    {step.duration}
                  </div>
                </div>
                <h3 className="text-lg font-serif font-bold text-ocean-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-ocean-900 text-white">
        <div className="max-w-4xl mx-auto container-fluid text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Start Your Investment Journey Today
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Join successful investors who have already discovered the potential of Ocean Paradise. Our expert team is ready to guide you through every step of the investment process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact" className="btn-primary-luxury-dark">
                <FaHandshake className="mr-2" />
                Schedule Consultation
              </Link>
              <Link href="/properties" className="btn-secondary-dark">
                View Properties
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}