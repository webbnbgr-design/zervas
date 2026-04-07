import { motion } from "motion/react";

const team = [
  {
    name: "Θεόδωρος Ζέρβας",
    role: "Ιδρυτής & Διαχειριστής Εταίρος",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1974",
  },
  {
    name: "Αλέξανδρος Παπαδόπουλος",
    role: "Εταίρος - Εμπορικό Δίκαιο",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1974",
  },
  {
    name: "Ελένη Γεωργίου",
    role: "Εταίρος - Αστικό Δίκαιο",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1976",
  },
  {
    name: "Νικόλαος Σταύρου",
    role: "Συνεργάτης - Πτωχευτικό Δίκαιο",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1974",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 md:py-40 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif mb-6"
            >
              Η <span className="italic text-silver">Ομάδα</span> μας
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg font-light text-charcoal/60 leading-relaxed"
            >
              Το πολυμελές επιτελείο νομικών μας αποτελείται από εξειδικευμένους επαγγελματίες 
              με βαθιά γνώση και εμπειρία. Η δύναμή μας είναι η συλλογική τεχνογνωσία 
              και η αφοσίωση στην επίτευξη των στόχων των πελατών μας.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div className="bg-charcoal text-paper p-8 rounded-2xl shadow-xl">
              <span className="text-5xl font-serif block mb-2">25+</span>
              <span className="text-xs uppercase tracking-widest opacity-60">Εξειδικευμένοι Συνεργάτες</span>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="border-b border-charcoal/10 pb-8"
            >
              <h3 className="text-2xl font-serif mb-2">{member.name}</h3>
              <p className="text-sm text-charcoal/50 uppercase tracking-widest font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
