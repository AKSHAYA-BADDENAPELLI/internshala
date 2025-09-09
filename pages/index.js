import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-green-700">BetterMortgage</h1>
          <nav className="hidden sm:flex space-x-8 text-gray-700 font-medium">
            <Link href="/" className="hover:text-green-600 transition">Home</Link>
            <Link href="#features" className="hover:text-green-600 transition">Features</Link>
            <Link href="/start" className="text-green-600 font-semibold hover:underline">Get Started</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-grow bg-gradient-to-br from-green-100 via-blue-100 to-white flex items-center justify-center px-4 py-24">
        <div className="max-w-3xl text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Mortgages made simple</h2>
          <p className="text-lg text-gray-700 mb-10">
            Get a better mortgage experience with fast approvals, transparent rates, and personalized service you can trust.
          </p>
          <Link
            href="/start"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium text-lg px-8 py-3 rounded-lg shadow-md transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-12">Why Choose Us</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 text-left">
            {/* Feature 1 */}
            <div className="p-6 border rounded-lg shadow hover:shadow-md transition">
              <h4 className="text-xl font-semibold text-green-700 mb-2">Fast Approvals</h4>
              <p className="text-gray-600">We streamline the process for quick turnarounds.</p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 border rounded-lg shadow hover:shadow-md transition">
              <h4 className="text-xl font-semibold text-green-700 mb-2">Transparent Rates</h4>
              <p className="text-gray-600">No hidden fees. What you see is what you pay.</p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 border rounded-lg shadow hover:shadow-md transition">
              <h4 className="text-xl font-semibold text-green-700 mb-2">Expert Support</h4>
              <p className="text-gray-600">Talk to real humans who understand mortgages.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="bg-gray-100 py-12 px-6 text-center">
        <h4 className="text-2xl font-bold text-gray-800 mb-4">Ready to get started?</h4>
        <Link
          href="/start"
          className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition"
        >
          Apply Now
        </Link>
        <p className="text-gray-500 mt-6 text-sm">
          &copy; 2025 BetterMortgage. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
