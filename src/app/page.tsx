import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, BookOpen, Clock, Users, ArrowUpRight, BookOpenCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-24 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-50 via-white to-white -z-10" />
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-8 border border-primary-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            GuruMitra Early Access is Live
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            Find Trusted <span className="text-primary-600">College Mentors</span> For Your Child
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            GuruMitra connects verified college students with parents looking for quality offline home tutoring. No algorithms, just personal verification and genuine connections.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register/parent"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg shadow-primary-600/20 hover:shadow-xl hover:-translate-y-1"
            >
              Find a Mentor <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/register/mentor"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 hover:border-slate-300 px-8 py-4 rounded-full text-lg font-semibold transition-all"
            >
              Become a Mentor
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How GuruMitra Works</h2>
            <p className="text-slate-600 text-lg">A simple, transparent, and guided process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Register", desc: "Create your profile with basic details and requirements." },
              { step: "2", title: "Verification", desc: "Our team personally reviews and verifies every profile." },
              { step: "3", title: "Matching", desc: "We manually find the best mentor matching your needs." },
              { step: "4", title: "Interview", desc: "A brief introductory call between parent and mentor." },
              { step: "5", title: "Offline Demo", desc: "A free first session to ensure it's a great fit." },
              { step: "6", title: "Start Learning", desc: "Begin the offline home tutoring journey safely." },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-xl flex items-center justify-center text-xl font-bold mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Built on Trust and Quality</h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                We believe that the best learning happens in person. That's why we focus exclusively on verified offline home tuition, ensuring safety and quality above all else.
              </p>
              <ul className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "Manual Verification", desc: "Every single mentor and parent is vetted by our team. No exceptions." },
                  { icon: BookOpen, title: "Offline Home Tuition", desc: "Real, in-person mentorship for better focus and understanding." },
                  { icon: Users, title: "Long-Term Mentorship", desc: "Build lasting relationships with bright college students." },
                ].map((feature, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-success-50 flex items-center justify-center text-success-600">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-1">{feature.title}</h4>
                      <p className="text-slate-600">{feature.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 rounded-3xl p-8 lg:p-12 border border-slate-100 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-100/50 to-transparent rounded-3xl" />
              <div className="relative">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6 transform -rotate-2">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-slate-200 rounded-full flex-shrink-0" />
                    <div>
                      <div className="h-4 w-24 bg-slate-200 rounded mb-2" />
                      <div className="h-3 w-16 bg-slate-100 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-slate-100 rounded" />
                    <div className="h-3 w-4/5 bg-slate-100 rounded" />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transform rotate-2 translate-x-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-medium bg-success-50 text-success-700">
                      <span className="w-2 h-2 rounded-full bg-success-500" /> Verified Mentor
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                      <span className="text-slate-500 text-sm">Status</span>
                      <span className="text-slate-900 font-medium">Ready to Teach</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-sm">Location</span>
                      <span className="text-slate-900 font-medium">Offline Home</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <BookOpenCheck className="h-6 w-6 text-primary-500" />
            <span className="font-bold text-xl tracking-tight text-white">GuruMitra</span>
          </div>
          <p className="mb-6 max-w-md mx-auto">Connecting bright minds with eager learners through trusted offline mentorship.</p>
          <div className="flex justify-center gap-6 text-sm">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
          <div className="mt-12 text-sm text-slate-500">
            &copy; {new Date().getFullYear()} GuruMitra. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
