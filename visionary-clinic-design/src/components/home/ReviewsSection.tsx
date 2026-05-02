import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";

const reviews = [
  {
    name: "Ahmed B.",
    rating: 5,
    text: "Excellent médecin, très professionnel et à l'écoute. Le cabinet est moderne et bien équipé. Je recommande vivement!",
    date: "Il y a 2 semaines",
  },
  {
    name: "Sonia M.",
    rating: 5,
    text: "Dr Ladhari m'a opéré de la cataracte avec un résultat parfait. Je vois maintenant comme à 20 ans!",
    date: "Il y a 1 mois",
  },
  {
    name: "Karim T.",
    rating: 4,
    text: "Très bon suivi médical. Le docteur prend le temps d'expliquer chaque étape du traitement.",
    date: "Il y a 2 mois",
  },
];

const ReviewsSection = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-card">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm uppercase tracking-widest">Témoignages</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mt-4 mb-4">
            Avis de nos Patients
          </h2>
          <div className="section-divider mb-6" />
          
          {/* Overall Rating */}
          <div className="flex items-center justify-center space-x-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${i < 4 ? "text-gold fill-gold" : "text-gold/30"}`}
                />
              ))}
            </div>
            <span className="text-2xl font-serif text-gold">4.3</span>
            <span className="text-muted-foreground">/ 5</span>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < review.rating ? "text-gold fill-gold" : "text-muted"}`}
                  />
                ))}
              </div>
              
              <p className="text-foreground/90 leading-relaxed mb-6 italic">
                "{review.text}"
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground font-medium">{review.name}</p>
                  <p className="text-muted-foreground text-sm">{review.date}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <span className="text-gold font-serif font-bold">G</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJkfkOGMr1_RIRoykLctODDMc"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury inline-flex items-center space-x-2"
          >
            <Star className="w-5 h-5" />
            <span>Laisser un avis</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;
