import { Mail, Hammer, Clock } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-primary-600 p-6 flex flex-col items-center justify-center text-white">
          <Hammer className="h-12 w-12 mb-2 animate-bounce" />
          <h1 className="text-2xl font-bold text-center">Under Construction</h1>
        </div>
        
        <div className="p-8 text-center space-y-6">
          <p className="text-slate-600 text-lg">
            <strong>GuruMitra</strong> is currently under active development. We are working hard to bring you the best experience possible!
          </p>
          
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col items-center gap-2">
            <Mail className="h-6 w-6 text-primary-600" />
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Contact Us</h2>
            <a 
              href="mailto:gurumitra369@gmail.com" 
              className="text-lg font-medium text-slate-900 hover:text-primary-600 transition-colors"
            >
              gurumitra369@gmail.com
            </a>
          </div>

          <div className="flex items-start gap-3 text-left bg-amber-50 text-amber-800 p-4 rounded-xl text-sm border border-amber-100">
            <Clock className="h-5 w-5 shrink-0 mt-0.5 text-amber-600" />
            <p>
              Please note that it may take some time for us to respond to your inquiries. We kindly ask for your patience. Please wait!
            </p>
          </div>
          
          <div className="pt-4">
            <Link 
              href="/"
              className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-2.5 rounded-full transition-colors w-full"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
