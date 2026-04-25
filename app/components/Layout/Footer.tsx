import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { TestimonialCard } from '../card/TestimonialCard';
import { Button } from '../ui/Button';

export const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20">
      <Container>
        {/* Testimonials */}
        <SectionHeading preText="Testimonials from" highlightText="Our Partners" className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <TestimonialCard 
            logoSrc="/api/placeholder/100/40" 
            quote="Their custom solutions completely transformed our engineering team's output."
          />
          <TestimonialCard 
            logoSrc="/api/placeholder/100/40" 
            quote="The CAT framework is revolutionary for scaling corporate training programs."
          />
        </div>

        {/* Final CTA Banner */}
        <div className="bg-blue-600 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-xl mb-16">
          <div className="text-white mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">Want to Learn More About Our Training Solutions?</h3>
            <p className="text-blue-100">Talk to our Enterprise Strategy team today.</p>
          </div>
          <Button variant="outline" className="bg-white hover:bg-slate-50 whitespace-nowrap">Contact Us →</Button>
        </div>

        {/* Bottom Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200">
          <div className="col-span-1 md:col-span-2">
             <h2 className="text-2xl font-bold text-blue-600 tracking-tight mb-4">accredian<span className="text-sm align-top text-slate-500 font-normal">enterprise</span></h2>
             <p className="text-sm text-slate-500 max-w-sm">Empowering enterprises with cutting-edge learning paths and strategic skill enhancement.</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>Email: enterprise@accredian.com</li>
              <li>Phone: +1 234 567 890</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center py-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Accredian Enterprise. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};