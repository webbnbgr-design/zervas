import { motion } from "motion/react";
import { Briefcase, ShoppingCart, Scale, Landmark, TrendingUp, ShieldAlert } from "lucide-react";

const practices = [
  {
    title: "Δίκαιο Επιχειρήσεων",
    description: "Ολοκληρωμένη νομική υποστήριξη για την ίδρυση, λειτουργία και ανάπτυξη εταιρειών.",
    icon: Briefcase,
  },
  {
    title: "Εμπορικό Δίκαιο",
    description: "Συμβάσεις, εμπορικές διαφορές και προστασία εμπορικών σημάτων.",
    icon: TrendingUp,
  },
  {
    title: "Αστικό Δίκαιο",
    description: "Εμπράγματο, ενοχικό και κληρονομικό δίκαιο με έμφαση στην προστασία των συμφερόντων σας.",
    icon: Scale,
  },
  {
    title: "Συγχωνεύσεις & Εξαγορές",
    description: "Στρατηγική καθοδήγηση σε σύνθετες εταιρικές συναλλαγές και αναδιαρθρώσεις.",
    icon: Landmark,
  },
  {
    title: "Πτωχευτικό Δίκαιο",
    description: "Διαχείριση αφερεγγυότητας και εξυγίανση επιχειρήσεων.",
    icon: ShieldAlert,
  },
  {
    title: "Ηλεκτρονικό Εμπόριο",
    description: "Νομική θωράκιση ψηφιακών πλατφορμών και προστασία δεδομένων (GDPR).",
    icon: ShoppingCart,
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice" className="py-24 md:py-40 bg-charcoal text-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Τομείς <span className="italic text-silver">Πρακτικής</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-lg font-light text-paper/60"
          >
            Προσφέρουμε εξειδικευμένες νομικές υπηρεσίες σε ένα ευρύ φάσμα τομέων, 
            καλύπτοντας κάθε ανάγκη της σύγχρονης επιχείρησης.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {practices.map((practice, i) => (
            <motion.div
              key={practice.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 border border-paper/10 hover:border-silver/40 transition-all duration-500 group"
            >
              <practice.icon size={32} className="mb-8 text-silver group-hover:scale-110 transition-transform duration-500" />
              <h3 className="text-2xl font-serif mb-4">{practice.title}</h3>
              <p className="text-paper/60 font-light leading-relaxed">
                {practice.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
