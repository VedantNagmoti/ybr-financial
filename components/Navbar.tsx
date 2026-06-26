import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20">
        
        {/* The Brand/Logo Matrix */}
        <Link href="/" className="text-2xl font-bold text-blue-700 tracking-tight">
          YBR <span className="text-slate-500 text-sm font-normal tracking-normal uppercase ml-2 border-l border-slate-300 pl-2">Advisory</span>
        </Link>

        {/* Core Navigation Links */}
        <div className="hidden md:flex space-x-8">
          <Link href="/services" className="text-slate-600 hover:text-blue-600 text-sm font-semibold uppercase tracking-wider transition-colors">
            Services
          </Link>
          <Link href="/portfolio-audit" className="text-slate-600 hover:text-blue-600 text-sm font-semibold uppercase tracking-wider transition-colors">
            Portfolio Audit
          </Link>
        </div>

        {/* Primary Call-to-Action (Subtle Curve Geometry) */}
        <div className="flex items-center">
          <Link href="/contact" className="bg-blue-600 text-white px-6 py-2 text-sm font-semibold tracking-wide hover:bg-blue-700 transition-colors rounded-md shadow-sm">
            Book Call
          </Link>
        </div>

      </div>
    </nav>
  );
}