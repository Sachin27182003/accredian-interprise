'use client';
import React from 'react';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-slate-100 shadow-sm">
      <Container className="flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="text-2xl font-bold text-blue-600 tracking-tight">
            accredian<span className="text-xs align-top text-slate-500 font-normal ml-1">enterprise</span>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="#about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">About Us</Link>
          <Link href="#offerings" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Our Offerings</Link>
          <Link href="#partners" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Partnerships</Link>
        </div>

        {/* Right CTA */}
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">Login</Button>
          <Button variant="primary" size="sm">Enquire Now</Button>
        </div>
      </Container>
    </nav>
  );
};