import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-200 mt-12">
      <div className="max-w-6xl mx-auto px-5 py-10 ">
        <div className="flex flex-wrap justify-between gap-8">
          
          {/* Brand */}
          <div className="flex-1 min-w-[250px]">
            <h2 className="text-xl font-semibold mb-3">
              WebOConnect
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              We build secure, scalable and high-performance web applications
              using MERN Stack and Next.js.
            </p>
          </div>

          {/* Contact */}
          <div className="flex-1 min-w-[180px]"> 
            <h4 className="text-md font-medium mb-3">
              Contact
            </h4>
            <p className="text-sm leading-7 text-slate-300">
              📧 support@weboconnect.com <br />
              📞 +91 XXXXX XXXXX <br />
              📍 India
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-700 mt-8 pt-4 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} WebOConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
