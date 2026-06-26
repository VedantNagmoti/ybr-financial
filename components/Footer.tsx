export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-8 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-b border-slate-700 pb-8">
          {/* Brand & Mission */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4 tracking-tight">YBR Financial Advisory</h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Preserving capital and engineering generational wealth through data-driven mutual fund allocation and strict risk management.
            </p>
          </div>

          {/* Quick Routing */}
          <div>
            <h4 className="text-white font-semibold mb-4">Platform Matrix</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-blue-400 transition-colors">Operational Home</a></li>
              <li><a href="/services" className="hover:text-blue-400 transition-colors">Advisory Services</a></li>
              <li><a href="/portfolio-audit" className="hover:text-blue-400 transition-colors">Portfolio Audit Tool</a></li>
              <li><a href="/contact" className="hover:text-blue-400 transition-colors">Schedule Consultation</a></li>
            </ul>
          </div>

          {/* Compliance & Registration */}
          <div>
            <h4 className="text-white font-semibold mb-4">Regulatory Compliance</h4>
            <div className="bg-slate-800 p-4 rounded-md border border-slate-700 text-xs text-slate-400 space-y-2">
              <p><strong className="text-slate-200">SEBI Registration:</strong> INA0000XXXXX</p>
              <p><strong className="text-slate-200">AMFI ARN:</strong> ARN-XXXXXX</p>
              <p><strong className="text-slate-200">BSE Star MF:</strong> Member ID XXXX</p>
              <p className="mt-2 text-[10px] leading-tight">
                Mutual Fund investments are subject to market risks. Read all scheme related documents carefully.
              </p>
            </div>
          </div>
        </div>

        {/* Global SLA and Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} YBR Financial Advisory. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            SLA: Dedicated callbacks within 4 business hours.
          </p>
        </div>
      </div>
    </footer>
  );
}