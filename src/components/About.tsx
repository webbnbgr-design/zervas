import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-40 bg-paper">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -top-10 -left-10 text-[180px] font-serif font-black text-charcoal/5 pointer-events-none select-none">
            1981
          </div>
          <h2 className="text-4xl md:text-6xl font-serif mb-12 leading-tight">
            Η Εταιρεία μας: <br />
            <span className="italic text-silver">Τέσσερις Δεκαετίες Κύρους</span>
          </h2>
          <p className="text-lg md:text-xl font-light leading-relaxed text-charcoal/80 mb-8">
            Ιδρυθείσα το 1981 από τον Θεόδωρο Ζέρβα, η εταιρεία μας αποτελεί έναν από τους πλέον 
            αναγνωρισμένους φορείς νομικών υπηρεσιών στην Ελλάδα. Με έδρα τη Θεσσαλονίκη και 
            ισχυρή παρουσία στην Αθήνα, προσφέρουμε εξειδικευμένη νομική υποστήριξη σε 
            επιχειρήσεις και ιδιώτες.
          </p>
          <p className="text-lg md:text-xl font-light leading-relaxed text-charcoal/80">
            Η αφοσίωσή μας στην επιτυχία των επιχειρήσεων-πελατών μας είναι η κινητήριος δύναμή μας. 
            Σε μια αγορά γεμάτη προκλήσεις, η εμπειρία 45 ετών αποτελεί την εγγύηση για την 
            ασφάλεια και τη στρατηγική ανάπτυξη των συμφερόντων σας.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=2070" 
            alt="Office Interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-charcoal/10" />
        </motion.div>
      </div>
    </section>
  );
}
