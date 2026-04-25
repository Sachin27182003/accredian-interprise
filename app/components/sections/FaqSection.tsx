'use client';
import React, { useState } from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Tabs } from '../interactive/Tabs';
import { AccordionItem } from '../interactive/AccordianItem';

const faqData = {
  'About the Course': [
    { q: "What types of corporate training programs do you offer?", a: "We offer customized learning tracks, executive programs, and certification bootcamps tailored to your enterprise goals." },
    { q: "How are the training programs structured?", a: "Our programs blend live online sessions, self-paced learning, and practical projects." }
  ],
  'Mode of Delivery': [
    { q: "Can we switch between online and offline delivery?", a: "Yes, we offer flexible hybrid models based on your organizational needs." }
  ],
  'How it Works': [
    { q: "What is the onboarding process?", a: "We conduct a skill gap analysis, propose a customized plan, and begin delivery within 2 weeks." }
  ]
};

export const FaqSection = () => {
  const [activeTab, setActiveTab] = useState('About the Course');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white" id="faqs">
      <Container>
        <SectionHeading preText="Frequently Asked" highlightText="Questions" align="left" className="mb-12" />
        
        <div className="flex flex-col md:flex-row gap-12">
          {/* Left Tabs */}
          <div className="w-full md:w-1/3 border-r border-slate-100 pr-4">
            <Tabs 
              tabs={Object.keys(faqData)} 
              activeTab={activeTab} 
              onTabChange={(tab) => {
                setActiveTab(tab);
                setOpenFaqIndex(0); // Reset accordion state on tab change
              }} 
            />
          </div>

          {/* Right Accordions */}
          <div className="w-full md:w-2/3">
            {faqData[activeTab as keyof typeof faqData].map((faq, index) => (
              <AccordionItem
                key={index}
                question={faq.q}
                answer={faq.a}
                isOpen={openFaqIndex === index}
                onClick={() => toggleFaq(index)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};