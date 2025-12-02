import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-[80vh] bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        {/* Main Heading */}
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl lg:text-8xl">
          Build the Future of the Web
        </h1>

        {/* Subtext */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl md:mt-8">
          Empower your team to create exceptional digital experiences with cutting-edge tools and seamless collaboration.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          
          {/* Primary Button */}
          <button className="h-12 px-8 rounded-md bg-black text-white font-medium hover:bg-gray-800 transition-colors w-full sm:w-auto">
            Get Started
          </button>

          {/* Secondary Button */}
          <button className="h-12 px-8 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto bg-transparent">
            Learn More
          </button>

        </div>
      </div>
    </section>
  )
}