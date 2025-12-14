import type { Metadata } from "next";
import Link from 'next/link';
import { ArrowRight, Users, Target, Award, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: "About Us - Digital Infrastructure for African Livestock",
  description: "Learn about Digikraal's mission to transform livestock management in South Africa through innovative technology and local expertise.",
  openGraph: {
    title: "About Digikraal - Digital Infrastructure for African Livestock",
    description: "Learn about Digikraal's mission to transform livestock management in South Africa.",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 via-white to-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            About Digikraal
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            We&apos;re building the digital infrastructure that empowers South African farmers 
            to protect their livestock, optimize their operations, and secure their livelihoods.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
                Our Mission
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Transforming African Livestock Management
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Livestock theft and poor health management cost South African farmers millions 
                of rands annually. Traditional methods are no longer sufficient in an increasingly 
                connected world.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                Digikraal was founded to bridge this gap. We combine cutting-edge IoT technology 
                with deep understanding of African farming conditions to deliver solutions that 
                actually work in the field.
              </p>
              <p className="text-lg text-slate-600">
                Our mission is simple: empower every farmer with the tools they need to protect 
                their livestock, optimize their operations, and build sustainable, profitable farms.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-slate-50 rounded-2xl p-8 border border-slate-200">
              <div className="space-y-6">
                {[
                  { icon: Target, title: 'Our Vision', text: 'A future where every African farmer has access to world-class livestock management technology.' },
                  { icon: Heart, title: 'Our Values', text: 'Local expertise, reliable technology, and genuine commitment to farmer success.' },
                  { icon: Award, title: 'Our Promise', text: 'Products that work in real African conditions, backed by local support.' },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                        <p className="text-slate-600">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Digikraal Exists</h2>
            <p className="text-xl text-slate-600">The challenges facing South African farmers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Livestock Theft',
                stat: 'R1.5B+',
                description: 'Annual losses from livestock theft in South Africa. Farmers need real-time tracking and alerts.',
              },
              {
                title: 'Health Management',
                stat: '30%',
                description: 'Of livestock losses could be prevented with early health detection and monitoring.',
              },
              {
                title: 'Fencing Costs',
                stat: 'R50K+',
                description: 'Per kilometer for physical fencing. Virtual fencing reduces costs by up to 80%.',
              },
            ].map((challenge, index) => (
              <div key={index} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-4xl font-bold text-green-600 mb-2">{challenge.stat}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{challenge.title}</h3>
                <p className="text-slate-600">{challenge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Approach</h2>
            <p className="text-xl text-slate-600">How we&apos;re different</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Built for Africa',
                description: 'Our products are designed specifically for African conditions: harsh weather, long distances, challenging terrain, and limited infrastructure.',
              },
              {
                title: 'Local Support',
                description: 'South African-based team with deep understanding of local farming practices. Quick response times and on-site support when needed.',
              },
              {
                title: 'Proven Technology',
                description: 'LoRaWAN, solar power, and rugged design - technologies proven to work in agricultural IoT applications worldwide.',
              },
              {
                title: 'Farmer-First Design',
                description: 'Every feature is designed based on real farmer feedback. We build what farmers actually need, not what looks good in a demo.',
              },
            ].map((approach, index) => (
              <div key={index} className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{approach.title}</h3>
                <p className="text-slate-600">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Team</h2>
            <p className="text-xl text-slate-600">Passionate about transforming African agriculture</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Engineering Team',
                role: 'IoT & Hardware',
                description: 'Experienced engineers specializing in agricultural IoT, LoRaWAN, and rugged hardware design.',
              },
              {
                name: 'Field Support',
                role: 'Installation & Service',
                description: 'Local technicians who understand South African farms and can provide on-site installation and support.',
              },
              {
                name: 'Customer Success',
                role: 'Farmer Relations',
                description: 'Dedicated team focused on ensuring farmers get maximum value from our products.',
              },
            ].map((team, index) => (
              <div key={index} className="bg-white p-8 rounded-xl border border-slate-200 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{team.name}</h3>
                <div className="text-green-600 font-medium mb-3">{team.role}</div>
                <p className="text-slate-600">{team.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Us in Transforming African Agriculture</h2>
          <p className="text-xl text-green-50 mb-8">
            Whether you&apos;re a farmer, investor, or partner, we&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-green-600 px-8 py-4 rounded-lg hover:bg-green-50 transition-colors font-semibold text-lg shadow-lg"
            >
              Get in Touch
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/products/smart-collar"
              className="inline-flex items-center justify-center bg-green-800 text-white px-8 py-4 rounded-lg hover:bg-green-900 transition-colors font-semibold text-lg border-2 border-white/20"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


