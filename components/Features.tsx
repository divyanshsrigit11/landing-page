import { Zap, Shield, TrendingUp } from "lucide-react"; // Make sure you ran: npm install lucide-react

export default function Features() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
          Why Choose Us
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {/* Feature Card 1 */}
          <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Zap className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-900">Lightning Fast</h3>
            <p className="mt-3 leading-relaxed text-gray-600">
              Experience blazing-fast performance that keeps your users engaged and coming back for more.
            </p>
          </div>

          {/* Feature Card 2 */}
          <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-green-100 text-green-600">
              <Shield className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-900">Secure by Default</h3>
            <p className="mt-3 leading-relaxed text-gray-600">
              Built with security in mind from the ground up to protect your data and your users.
            </p>
          </div>

          {/* Feature Card 3 */}
          <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
              <TrendingUp className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-900">Scale with Ease</h3>
            <p className="mt-3 leading-relaxed text-gray-600">
              Grow your application effortlessly from prototype to production with seamless scalability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}