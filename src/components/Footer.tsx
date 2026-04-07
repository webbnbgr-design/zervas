import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="py-24 bg-charcoal text-paper border-t border-paper/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col leading-tight mb-8"
            >
              <span className="font-serif text-3xl font-bold tracking-tight uppercase">ΖΕΡΒΑΣ & ΣΥΝΕΡΓΑΤΕΣ</span>
              <span className="text-xs uppercase tracking-[0.2em] text-silver font-medium">ΔΙΚΗΓΟΡΙΚΗ ΕΤΑΙΡΕΙΑ | SINCE 1981</span>
            </motion.div>
            <p className="max-w-md text-paper/40 font-light leading-relaxed">
              Τέσσερις δεκαετίες νομικής υπεροχής και αφοσίωσης στην επιτυχία των πελατών μας. 
              Συνδυάζουμε την παράδοση με τη σύγχρονη τεχνογνωσία για να προσφέρουμε 
              στρατηγικές λύσεις σε κάθε νομική πρόκληση.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-silver">Σύνδεσμοι</h4>
            <ul className="space-y-4">
              {["Η Εταιρεία", "Τομείς Πρακτικής", "Η Ομάδα μας", "Γραφεία", "Καριέρα", "Νέα"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm font-light text-paper/60 hover:text-paper transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-silver">Επικοινωνία</h4>
            <ul className="space-y-4">
              <li className="text-sm font-light text-paper/60">
                <span className="block text-paper/40 mb-1">Thessaloniki</span>
                +30 2310 123456
              </li>
              <li className="text-sm font-light text-paper/60">
                <span className="block text-paper/40 mb-1">Athens</span>
                +30 210 9876543
              </li>
              <li className="text-sm font-light text-paper/60">
                info@zervas-law.gr
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-paper/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-[0.2em] text-paper/30">
            © {new Date().getFullYear()} Zervas & Associates Law Firm. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-paper/30 hover:text-paper transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-paper/30 hover:text-paper transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
