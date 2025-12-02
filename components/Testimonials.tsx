import React from 'react';
import Image from "next/image"; // 1. Import the Image component

export default function Testimonials() {
  return (
    <section className="bg-gray-900 py-16 px-4 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          What Our Clients Say
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          
          {/* Testimonial Card 1 */}
          <div className="flex flex-col rounded-lg bg-gray-800 p-6">
            <div className="flex items-center gap-4">
              {/* User Avatar */}
              <div className="relative h-12 w-12 flex-shrink-0">
                <Image
                  className="rounded-full object-cover"
                  src="https://randomuser.me/api/portraits/women/65.jpg"
                  alt="Sarah Johnson"
                  fill // This makes the image fill the parent container
                  sizes="48px"
                />
              </div>
              <div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-gray-300">
              "This platform has completely transformed how we build and deploy our applications. The speed and reliability are unmatched."
            </p>
            <p className="mt-4 font-bold text-white">Sarah Johnson</p>
          </div>

          {/* Testimonial Card 2 */}
          <div className="flex flex-col rounded-lg bg-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 flex-shrink-0">
                <Image
                  className="rounded-full object-cover"
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Michael Chen"
                  fill
                  sizes="48px"
                />
              </div>
              <div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-gray-300">
              "Outstanding developer experience with powerful features. Our team's productivity has increased significantly since switching."
            </p>
            <p className="mt-4 font-bold text-white">Michael Chen</p>
          </div>

          {/* Testimonial Card 3 */}
          <div className="flex flex-col rounded-lg bg-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 flex-shrink-0">
                <Image
                  className="rounded-full object-cover"
                  src="https://randomuser.me/api/portraits/women/12.jpg"
                  alt="Emily Rodriguez"
                  fill
                  sizes="48px"
                />
              </div>
              <div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-gray-300">
              "The best investment we've made for our infrastructure. Seamless scaling and incredible support make it a no-brainer."
            </p>
            <p className="mt-4 font-bold text-white">Emily Rodriguez</p>
          </div>

        </div>
      </div>
    </section>
  );
}