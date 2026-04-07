import { motion } from "motion/react";
import { MapPin, Phone, Mail } from "lucide-react";

const offices = [
  {
    city: "Θεσσαλονίκη",
    address: "Αριστοτέλους 21, 54624",
    phone: "+30 2310 123456",
    email: "thessaloniki@zervas-law.gr",
    image: "https://images.unsplash.com/photo-1541044846196-0675f1c394ee?auto=format&fit=crop&q=80&w=1935",
  },
  {
    city: "Αθήνα",
    address: "Βασιλίσσης Σοφίας 10, 10674",
    phone: "+30 210 9876543",
    email: "athens@zervas-law.gr",
    image: "https://images.unsplash.com/photo-1503152394-c571994fd383?auto=format&fit=crop&q=80&w=2070",
  },
];

export default function Offices() {
  return (
    <section id="offices" className="py-24 md:py-40 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Τα <span className="italic text-silver">Γραφεία</span> μας
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-lg font-light text-charcoal/60"
          >
            Με έδρα τη Θεσσαλονίκη και ισχυρή παρουσία στην Αθήνα, βρισκόμαστε δίπλα σας 
            σε κάθε βήμα, προσφέροντας άμεση και αποτελεσματική νομική υποστήριξη.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {offices.map((office, i) => (
            <motion.div
              key={office.city}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl shadow-2xl"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={office.image} 
                  alt={office.city} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10 text-paper">
                <h3 className="text-3xl font-serif mb-6">{office.city}</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 text-paper/80">
                    <MapPin size={18} className="text-silver" />
                    <span className="text-sm font-light uppercase tracking-widest">{office.address}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-paper/80">
                    <Phone size={18} className="text-silver" />
                    <span className="text-sm font-light uppercase tracking-widest">{office.phone}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-paper/80">
                    <Mail size={18} className="text-silver" />
                    <span className="text-sm font-light uppercase tracking-widest">{office.email}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
