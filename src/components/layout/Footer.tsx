import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-2xl tracking-wider text-white mb-4">TLAW</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Purveyors of fine luxury automobiles. We curate the world's most exclusive, high-performance, and elegant vehicles for our discerning clientele.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-white mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
            <div className="space-y-3">
              <a href="tel:08037702568" className="flex items-center text-slate-400 hover:text-amber-500 transition-colors text-sm">
                <Phone className="h-4 w-4 mr-3 text-slate-500" />
                0803 770 2568
              </a>
              <a href="tel:+4407466596461" className="flex items-center text-slate-400 hover:text-amber-500 transition-colors text-sm">
                <Phone className="h-4 w-4 mr-3 text-slate-500" />
                +44 07466 596461
              </a>
              <a href="mailto:inquiry@tlawautomobiles.com" className="flex items-center text-slate-400 hover:text-amber-500 transition-colors text-sm">
                <Mail className="h-4 w-4 mr-3 text-slate-500" />
                Dealer Inquiries
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-white mb-4 uppercase tracking-wider text-sm">Showroom</h4>
            <div className="flex items-start text-slate-400 text-sm">
              <MapPin className="h-4 w-4 mr-3 text-slate-500 mt-1 flex-shrink-0" />
              <p>Exclusive Viewing by Appointment Only.<br/>Contact our concierge to schedule a private gallery tour.</p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-900 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Tlaw Automobiles. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
