import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, Phone } from "lucide-react";

const LocationSection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm uppercase tracking-widest">Localisation</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mt-4 mb-6">
              Nous Trouver
            </h2>
            <div className="section-divider mb-8 mx-0" />
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-1">Adresse</h4>
                  <p className="text-muted-foreground">M'saken, Sousse, Tunisie</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-1">Horaires</h4>
                  <p className="text-muted-foreground">Lundi - Samedi: 8h00 - 18h00</p>
                  <p className="text-muted-foreground">Dimanche: Fermé</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-1">Téléphone</h4>
                  <a href="tel:73259514" className="text-gold hover:underline">73 259 514</a>
                </div>
              </div>
            </div>

            <motion.a
              href="https://maps.app.goo.gl/QxaMdejd8sqboqe68"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-luxury inline-flex items-center space-x-2 mt-8"
            >
              <Navigation className="w-5 h-5" />
              <span>Obtenir l'Itinéraire</span>
            </motion.a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Decorative frame */}
            <div className="absolute -inset-4 border border-gold/20 rounded-2xl" />
            
            <div className="relative rounded-xl overflow-hidden h-[400px] lg:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.1892883761787!2d10.571695076373887!3d35.73259997256073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fdf5ca180ef991%3A0xc70c83d372b02963!2sCabinet%20d&#39;Ophtalmologie%20Dr%20Ghassen%20Ladhari!5e0!3m2!1sen!2stn!4v1706000000000!5m2!1sen!2stn"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cabinet d'Ophtalmologie Dr Ghassen Ladhari"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 pointer-events-none border border-gold/10 rounded-xl" />
            </div>

            {/* Floating pin animation */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-4 right-4 glass-card-gold px-4 py-2"
            >
              <span className="text-sm text-gold">📍 M'saken</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
