import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sun, DollarSign, Leaf, Zap, ShieldCheck } from "lucide-react";

// You can keep this component here or move it to your components folder
function BenefitCard({ icon, title, children }) {
  return (
    <Card className="text-center shadow-lg border-t-4 border-green-500">
      <CardHeader>
        <div className="mx-auto bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center">
          {icon}
        </div>
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">{children}</p>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Sun className="h-6 w-6 text-green-600" />
            <span>Alarth Green</span>
          </Link>
          <nav>
            <Button asChild>
              <Link href="/login">Login / Get Quote</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-white">
          <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
          
          <div className="container mx-auto px-4 text-center relative">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-gray-900 leading-tight">
              Power Your Future with Clean Solar Energy
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              Join the green revolution with Alarth Green. We make switching to solar simple, affordable, and seamless for your home and business.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/login">Get a Free, Instant Quote</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Why Go Solar?</h2>
              <p className="mt-2 text-gray-500">Embrace energy independence and sustainability.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <BenefitCard icon={<DollarSign size={32} />} title="Reduce Electric Bills">
                Generate your own clean electricity and lock in low, predictable energy costs for decades to come.
              </BenefitCard>
              <BenefitCard icon={<Leaf size={32} />} title="Protect the Environment">
                Dramatically reduce your carbon footprint and contribute to a healthier planet for future generations.
              </BenefitCard>
              <BenefitCard icon={<Zap size={32} />} title="Increase Property Value">
                Solar installations are a smart investment that can significantly increase the resale value of your home.
              </BenefitCard>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Our Simple 4-Step Process</h2>
              <p className="mt-2 text-gray-500">We handle everything from start to finish.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="font-bold text-green-600 bg-green-100 rounded-full w-12 h-12 flex items-center justify-center text-2xl mb-4">1</div>
                <h3 className="font-semibold mb-2">Consultation</h3>
                <p className="text-gray-600 text-sm">We assess your energy needs and provide a free, no-obligation quote.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="font-bold text-green-600 bg-green-100 rounded-full w-12 h-12 flex items-center justify-center text-2xl mb-4">2</div>
                <h3 className="font-semibold mb-2">Design & Permitting</h3>
                <p className="text-gray-600 text-sm">Our experts design a custom system for your roof and handle all paperwork.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="font-bold text-green-600 bg-green-100 rounded-full w-12 h-12 flex items-center justify-center text-2xl mb-4">3</div>
                <h3 className="font-semibold mb-2">Installation</h3>
                <p className="text-gray-600 text-sm">Our certified installers set up your system, typically in just 1-2 days.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="font-bold text-green-600 bg-green-100 rounded-full w-12 h-12 flex items-center justify-center text-2xl mb-4">4</div>
                <h3 className="font-semibold mb-2">Activation & Savings</h3>
                <p className="text-gray-600 text-sm">We get your system approved by the utility, and you start saving money.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <Card className="bg-green-600 text-white overflow-hidden">
              
              <div className="p-10 md:p-16 text-center">
                <h2 className="text-3xl font-bold">Ready to Make the Switch?</h2>
                <p className="mt-4 max-w-xl mx-auto">
                  Take the first step towards energy freedom. Our team is ready to help you design the perfect solar solution.
                </p>
                <div className="mt-8">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/login">Claim Your Free Quote Today</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="container mx-auto py-8 px-4 text-center">
          <div className="flex items-center justify-center gap-2 font-bold text-lg">
            <Sun className="h-5 w-5 text-green-400" />
            <span>Alarth Green Pvt. Ltd.</span>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            &copy; 2025 Alarth Green. All Rights Reserved. Powering a brighter, cleaner tomorrow.
          </p>
        </div>
      </footer>
    </div>
  );
}