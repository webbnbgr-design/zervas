import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-charcoal/80 via-transparent to-charcoal/90" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center text-paper">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 inline-block"
        >
          <div className="border border-paper/20 px-6 py-2 rounded-full backdrop-blur-sm">
            <span className="text-xs uppercase tracking-[0.3em] font-medium">45 Χρόνια Νομικής Υπεροχής | Since 1981</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-8xl font-serif leading-[1.1] mb-8 tracking-tight"
        >
          Στρατηγική Νομική <br />
          <span className="italic text-silver">Εξειδίκευση</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl mx-auto text-lg md:text-xl font-light text-paper/80 leading-relaxed mb-12"
        >
          Συνδυάζουμε την παράδοση τεσσάρων δεκαετιών με τη σύγχρονη νομική τεχνογνωσία, 
          προσφέροντας ολοκληρωμένες λύσεις για την επιτυχία των επιχειρήσεων-πελατών μας.
        </motion.p>
      </div>
    </section>
  );
}
