"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "VentureForge AI helped me validate my food startup idea and create a detailed business plan in just a few hours. Amazing!",
    name: "Priya Sharma",
    role: "Final Year Student",
    avatar: "/images/landing/avatar-priya.jpg",
    rating: 5,
  },
  {
    quote:
      "The market analysis and financial projections are incredibly detailed. It saved me weeks of research and planning.",
    name: "Rahul Mehta",
    role: "Startup Founder",
    avatar: "/images/landing/avatar-rahul.jpg",
    rating: 5,
  },
  {
    quote:
      "A must-have tool for anyone serious about building a business. The compliance guidance is especially helpful.",
    name: "Sneha Reddy",
    role: "Business Professional",
    avatar: "/images/landing/avatar-sneha.jpg",
    rating: 5,
  },
];

export function TestimonialCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const nextTestimonial = () => {
    setStartIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative w-full">
      {/* Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((item, index) => (
          <div
            key={item.name}
            className="bg-[#0D241C] border border-emerald-800/40 rounded-2xl p-6 flex flex-col justify-between shadow-xl hover:border-emerald-500/50 transition-all group"
          >
            <div>
              {/* Green Quote Mark */}
              <div className="text-3xl text-emerald-400 font-serif leading-none mb-3 opacity-80">
                “
              </div>
              <p className="text-emerald-50/90 text-sm leading-relaxed mb-6 font-body">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-emerald-900/50 flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-emerald-500/60 flex-shrink-0">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-white font-bold text-sm truncate font-headline">{item.name}</h5>
                <p className="text-emerald-400/80 text-xs truncate">{item.role}</p>
                {/* 5 Stars */}
                <div className="flex items-center text-amber-400 text-xs mt-1">
                  {"★".repeat(item.rating)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows for Mobile / Carousel */}
      <div className="flex justify-end gap-2 mt-6">
        <button
          onClick={prevTestimonial}
          className="w-9 h-9 rounded-full bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800/60 flex items-center justify-center transition-colors text-sm"
          aria-label="Previous testimonial"
        >
          ‹
        </button>
        <button
          onClick={nextTestimonial}
          className="w-9 h-9 rounded-full bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800/60 flex items-center justify-center transition-colors text-sm"
          aria-label="Next testimonial"
        >
          ›
        </button>
      </div>
    </div>
  );
}
