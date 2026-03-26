"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to CRM/email service
    alert("Thanks for your interest! We'll be in touch soon.");
  };

  return (
    <div className="min-h-screen bg-[#1A1A2E]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#0F3460] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Close More Deals with AI-Powered Sales Automation
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
            SalesFlow automates your entire sales pipeline — from lead capture to follow-up — so your team can focus on what matters: closing deals.
          </p>
          <a
            href="#pricing"
            className="inline-block bg-[#E94560] hover:bg-[#d63850] text-white font-semibold px-10 py-4 rounded-lg text-lg transition-all shadow-xl hover:shadow-2xl"
          >
            Start Free Trial
          </a>
          <p className="mt-4 text-sm text-gray-300">No credit card required • 14-day free trial</p>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-6 bg-[#16213E]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Sales Teams Are Drowning in Manual Work
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Your reps spend 65% of their time on admin tasks — logging calls, sending follow-ups, updating the CRM — instead of selling. Meanwhile, hot leads slip through the cracks, response times suffer, and revenue opportunities vanish.
          </p>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Everything You Need to Scale Sales
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-[#16213E] p-8 rounded-xl shadow-lg border border-[#0F3460] hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[#E94560] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Instant Lead Routing</h3>
              <p className="text-gray-300">AI assigns leads to the right rep in seconds based on territory, expertise, and availability.</p>
            </div>

            <div className="bg-[#16213E] p-8 rounded-xl shadow-lg border border-[#0F3460] hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[#E94560] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Smart Follow-Ups</h3>
              <p className="text-gray-300">Automatically send personalized emails at the perfect time to keep deals moving forward.</p>
            </div>

            <div className="bg-[#16213E] p-8 rounded-xl shadow-lg border border-[#0F3460] hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[#E94560] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Real-Time Analytics</h3>
              <p className="text-gray-300">Track pipeline health, conversion rates, and rep performance with actionable insights.</p>
            </div>

            <div className="bg-[#16213E] p-8 rounded-xl shadow-lg border border-[#0F3460] hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[#E94560] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">CRM Integration</h3>
              <p className="text-gray-300">Syncs seamlessly with Salesforce, HubSpot, and Pipedrive — no data migration needed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#1A1A2E] to-[#0F3460] text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Get Started in 3 Simple Steps
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E94560] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4">Connect Your CRM</h3>
              <p className="text-gray-200">Link SalesFlow to your existing CRM in under 2 minutes. No technical skills required.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#E94560] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4">Configure Your Workflow</h3>
              <p className="text-gray-200">Set your rules for lead routing, follow-up cadences, and automation triggers.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#E94560] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4">Watch Revenue Grow</h3>
              <p className="text-gray-200">Your team closes 40% more deals while spending 50% less time on admin work.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="text-center text-gray-300 mb-16 text-lg">
            Choose the plan that fits your team size. Cancel anytime.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic */}
            <div className="bg-[#16213E] rounded-2xl shadow-lg p-8 border-2 border-[#0F3460] hover:border-[#E94560] transition-all">
              <h3 className="text-2xl font-bold mb-2 text-white">Basic</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">$49</span>
                <span className="text-gray-300">/month</span>
              </div>
              <p className="text-gray-300 mb-6">Perfect for small teams getting started</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">Up to 5 users</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">500 leads/month</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">Basic CRM integration</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">Email support</span>
                </li>
              </ul>
              <button className="w-full bg-[#E94560] hover:bg-[#d63850] text-white font-semibold py-3 rounded-lg transition-all">
                Start Free Trial
              </button>
            </div>

            {/* Pro */}
            <div className="bg-gradient-to-br from-[#1A1A2E] to-[#0F3460] rounded-2xl shadow-2xl p-8 border-2 border-[#E94560] transform scale-105 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#E94560] text-white px-4 py-1 rounded-full text-sm font-semibold">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Pro</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">$149</span>
                <span className="text-gray-300">/month</span>
              </div>
              <p className="text-gray-300 mb-6">For growing sales teams</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Up to 20 users</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Unlimited leads</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Advanced AI features</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Priority support</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Custom workflows</span>
                </li>
              </ul>
              <button className="w-full bg-[#E94560] hover:bg-[#d63850] text-white font-semibold py-3 rounded-lg transition-all shadow-lg">
                Start Free Trial
              </button>
            </div>

            {/* Enterprise */}
            <div className="bg-[#16213E] rounded-2xl shadow-lg p-8 border-2 border-[#0F3460] hover:border-[#E94560] transition-all">
              <h3 className="text-2xl font-bold mb-2 text-white">Enterprise</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">Custom</span>
              </div>
              <p className="text-gray-300 mb-6">For large organizations</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">Unlimited users</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">Unlimited everything</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">Dedicated account manager</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">Custom integrations</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-[#E94560] mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-300">SLA guarantee</span>
                </li>
              </ul>
              <button className="w-full bg-[#E94560] hover:bg-[#d63850] text-white font-semibold py-3 rounded-lg transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-[#16213E]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Loved by Sales Teams Worldwide
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1A1A2E] p-8 rounded-xl shadow-lg border border-[#0F3460]">
              <div className="flex items-center mb-4">
                <div className="flex text-[#E94560]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                &ldquo;SalesFlow increased our conversion rate by 43% in the first quarter. The AI follow-ups are game-changing.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#E94560] rounded-full flex items-center justify-center text-white font-bold mr-3">
                  SM
                </div>
                <div>
                  <p className="font-semibold text-white">Sarah Mitchell</p>
                  <p className="text-sm text-gray-400">VP of Sales, TechCorp</p>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1A2E] p-8 rounded-xl shadow-lg border border-[#0F3460]">
              <div className="flex items-center mb-4">
                <div className="flex text-[#E94560]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                &ldquo;We cut our sales cycle from 45 days to 28 days. Our team finally has time to actually sell instead of doing data entry.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#E94560] rounded-full flex items-center justify-center text-white font-bold mr-3">
                  JC
                </div>
                <div>
                  <p className="font-semibold text-white">James Chen</p>
                  <p className="text-sm text-gray-400">CEO, GrowthLabs</p>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1A2E] p-8 rounded-xl shadow-lg border border-[#0F3460]">
              <div className="flex items-center mb-4">
                <div className="flex text-[#E94560]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                &ldquo;Setup took 10 minutes. Within a week, we saw measurable improvements in response times and lead engagement.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#E94560] rounded-full flex items-center justify-center text-white font-bold mr-3">
                  MP
                </div>
                <div>
                  <p className="font-semibold text-white">Maria Patel</p>
                  <p className="text-sm text-gray-400">Sales Director, CloudScale</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-[#16213E] p-6 rounded-xl shadow-md border border-[#0F3460]">
              <h3 className="text-xl font-bold mb-2 text-white">How long does implementation take?</h3>
              <p className="text-gray-300">Most teams are up and running in under 30 minutes. Connect your CRM, configure your preferences, and you&apos;re ready to go. Our onboarding team is available to help if needed.</p>
            </div>

            <div className="bg-[#16213E] p-6 rounded-xl shadow-md border border-[#0F3460]">
              <h3 className="text-xl font-bold mb-2 text-white">Which CRMs do you integrate with?</h3>
              <p className="text-gray-300">SalesFlow integrates seamlessly with Salesforce, HubSpot, Pipedrive, Zoho, and most major CRM platforms. Custom integrations are available for Enterprise customers.</p>
            </div>

            <div className="bg-[#16213E] p-6 rounded-xl shadow-md border border-[#0F3460]">
              <h3 className="text-xl font-bold mb-2 text-white">Can I cancel anytime?</h3>
              <p className="text-gray-300">Yes. There are no long-term contracts or cancellation fees. You can upgrade, downgrade, or cancel your subscription at any time from your account settings.</p>
            </div>

            <div className="bg-[#16213E] p-6 rounded-xl shadow-md border border-[#0F3460]">
              <h3 className="text-xl font-bold mb-2 text-white">Is my data secure?</h3>
              <p className="text-gray-300">Absolutely. We use bank-level encryption (AES-256), are SOC 2 Type II certified, and are fully GDPR compliant. Your data is never shared with third parties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#1A1A2E] to-[#0F3460] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Sales Process?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join 2,500+ sales teams using SalesFlow to close more deals with less effort.
          </p>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white rounded-xl p-8 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:border-[#E94560]"
              />
              <input
                type="email"
                placeholder="Work Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:border-[#E94560]"
              />
            </div>
            <input
              type="text"
              placeholder="Company Name"
              required
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 mb-4 focus:outline-none focus:border-[#E94560]"
            />
            <button
              type="submit"
              className="w-full bg-[#E94560] hover:bg-[#d63850] text-white font-semibold py-4 rounded-lg text-lg transition-all shadow-lg"
            >
              Start My Free 14-Day Trial
            </button>
            <p className="text-gray-500 text-sm mt-4">No credit card required • Full access to Pro features</p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A2E] text-gray-400 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 SalesFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
