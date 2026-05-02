import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Star, ExternalLink, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ahmed Ben Salah",
    rating: 5,
    text: "Excellent médecin, très professionnel et à l'écoute. Le cabinet est moderne et bien équipé. L'opération de la cataracte s'est très bien passée. Je recommande vivement!",
    date: "Janvier 2026",
    avatar: "A",
  },
  {
    name: "Sonia Mhiri",
    rating: 5,
    text: "Dr Ladhari m'a opéré de la cataracte avec un résultat parfait. Je vois maintenant comme à 20 ans! Toute l'équipe est accueillante et rassurante.",
    date: "Décembre 2025",
    avatar: "S",
  },
  {
    name: "Karim Trabelsi",
    rating: 5,
    text: "Très bon suivi médical. Le docteur prend le temps d'expliquer chaque étape du traitement. Cabinet moderne avec équipements de dernière génération.",
    date: "Novembre 2025",
    avatar: "K",
  },
  {
    name: "Fatma Hamdi",
    rating: 4,
    text: "Consultation très professionnelle. Le Dr Ladhari est patient et prend le temps de bien expliquer. Je recommande pour tout problème de vue.",
    date: "Octobre 2025",
    avatar: "F",
  },
  {
    name: "Mohamed Riahi",
    rating: 5,
    text: "J'ai fait ma correction laser chez Dr Ladhari. Résultat impeccable! Plus besoin de lunettes après 15 ans. Merci infiniment!",
    date: "Septembre 2025",
    avatar: "M",
  },
  {
    name: "Amira Bouaziz",
    rating: 5,
    text: "Suivi régulier pour mon glaucome. Le docteur est toujours disponible et attentif. Le personnel est très gentil. Cabinet propre et bien organisé.",
    date: "Août 2025",
    avatar: "A",
  },
  {
    name: "Youssef Chahed",
    rating: 4,
    text: "Bon médecin, compétent et professionnel. Les examens sont complets et le diagnostic précis. Un peu d'attente parfois mais ça vaut le coup.",
    date: "Juillet 2025",
    avatar: "Y",
  },
  {
    name: "Nadia Saidi",
    rating: 5,
    text: "Mon fils a été suivi pour son strabisme. Le Dr Ladhari est très doux avec les enfants et nous a bien accompagnés tout au long du traitement.",
    date: "Juin 2025",
    avatar: "N",
  },
];

const Reviews = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden bg-card">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          
          <div className="relative container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-gold text-sm uppercase tracking-widest">Témoignages</span>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground mt-4 mb-6">
                Avis de nos Patients
              </h1>
              <div className="section-divider mb-8" />
              
              {/* Overall Rating */}
              <div className="glass-card-gold inline-flex items-center space-x-6 px-8 py-4">
                <div className="text-center">
                  <p className="text-4xl font-serif text-gold">4.3</p>
                  <p className="text-sm text-muted-foreground">sur 5</p>
                </div>
                <div className="w-px h-12 bg-gold/30" />
                <div>
                  <div className="flex mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < 4 ? "text-gold fill-gold" : "text-gold/30"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">+100 avis Google</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass-card p-8 h-full flex flex-col"
                >
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-gold/30 mb-4" />
                  
                  {/* Stars */}
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? "text-gold fill-gold" : "text-muted"}`}
                      />
                    ))}
                  </div>
                  
                  {/* Review Text */}
                  <p className="text-foreground/90 leading-relaxed flex-1 mb-6">
                    "{review.text}"
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                        <span className="text-gold font-serif font-bold">{review.avatar}</span>
                      </div>
                      <div>
                        <p className="text-foreground font-medium text-sm">{review.name}</p>
                        <p className="text-muted-foreground text-xs">{review.date}</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-xs font-bold text-gold">G</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto"
            >
              <h2 className="font-serif text-4xl text-foreground mb-4">
                Partagez Votre Expérience
              </h2>
              <p className="text-muted-foreground mb-8">
                Votre avis nous aide à améliorer nos services et guide d'autres patients dans leur choix.
              </p>
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJkfkOGMr1_RIRoykLctODDMc"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury inline-flex items-center space-x-2"
              >
                <Star className="w-5 h-5" />
                <span>Laisser un Avis Google</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Reviews;
