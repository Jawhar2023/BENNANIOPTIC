import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Phone, Mail, MapPin, Clock, Facebook, Calendar, MessageCircle, Navigation } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
          
          <div className="relative container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-gold text-sm uppercase tracking-widest">Contact</span>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground mt-4 mb-6">
                Nous Contacter
              </h1>
              <div className="section-divider mb-8" />
              <p className="text-xl text-muted-foreground leading-relaxed">
                Prenez rendez-vous ou contactez-nous pour toute question concernant nos services.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info & Booking */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="font-serif text-3xl text-foreground mb-8">Informations de Contact</h2>
                
                <div className="space-y-6">
                  {/* Phone */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 flex items-center space-x-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-medium mb-1">Téléphone</h4>
                      <a href="tel:73259514" className="text-gold text-lg hover:underline">
                        73 259 514
                      </a>
                    </div>
                  </motion.div>

                  {/* WhatsApp */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 flex items-center space-x-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#25D366]/10 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-7 h-7 text-[#25D366]" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-medium mb-1">WhatsApp</h4>
                      <a 
                        href="https://wa.me/21673259514" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[#25D366] text-lg hover:underline"
                      >
                        +216 73 259 514
                      </a>
                    </div>
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 flex items-center space-x-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-turquoise/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-7 h-7 text-turquoise" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-medium mb-1">Email</h4>
                      <a href="mailto:ghassen.ladhari@gmail.com" className="text-turquoise hover:underline">
                        ghassen.ladhari@gmail.com
                      </a>
                    </div>
                  </motion.div>

                  {/* Facebook */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 flex items-center space-x-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#1877F2]/10 flex items-center justify-center flex-shrink-0">
                      <Facebook className="w-7 h-7 text-[#1877F2]" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-medium mb-1">Facebook</h4>
                      <a 
                        href="https://www.facebook.com/msakenophtalmo" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[#1877F2] hover:underline"
                      >
                        @msakenophtalmo
                      </a>
                    </div>
                  </motion.div>

                  {/* Address */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 flex items-start space-x-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-medium mb-1">Adresse</h4>
                      <p className="text-muted-foreground">M'saken, Sousse, Tunisie</p>
                      <a
                        href="https://maps.app.goo.gl/QxaMdejd8sqboqe68"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-gold text-sm mt-2 hover:underline"
                      >
                        <Navigation className="w-4 h-4" />
                        <span>Obtenir l'itinéraire</span>
                      </a>
                    </div>
                  </motion.div>

                  {/* Hours */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 flex items-start space-x-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-medium mb-2">Horaires d'ouverture</h4>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Lundi - Vendredi: 8h00 - 18h00</p>
                        <p>Samedi: 8h00 - 13h00</p>
                        <p>Dimanche: Fermé</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Calendly Booking */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="font-serif text-3xl text-foreground mb-8">Prendre Rendez-vous</h2>
                
                <div className="glass-card-gold p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center">
                      <Calendar className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-serif text-xl">Réservation en ligne</h3>
                      <p className="text-muted-foreground text-sm">Choisissez votre créneau horaire</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Réservez votre consultation directement en ligne. Sélectionnez la date et l'heure qui vous conviennent le mieux.
                  </p>

                  {/* Calendly Embed */}
                  <div className="rounded-xl overflow-hidden bg-background/50 mb-6" style={{ minHeight: "500px" }}>
                    <iframe
                      src="https://calendly.com/jawharchahed49/new-meeting?hide_gdpr_banner=1"
                      width="100%"
                      height="500"
                      frameBorder="0"
                      title="Prendre rendez-vous"
                      className="w-full"
                    />
                  </div>

                  <p className="text-sm text-muted-foreground text-center">
                    Pour les urgences, veuillez nous appeler directement au{" "}
                    <a href="tel:73259514" className="text-gold hover:underline">73 259 514</a>
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-gold text-sm uppercase tracking-widest">Localisation</span>
              <h2 className="font-serif text-4xl text-foreground mt-4">Nous Trouver</h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 border border-gold/20 rounded-2xl" />
              <div className="relative rounded-xl overflow-hidden h-[400px]">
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
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-8"
            >
              <a
                href="https://maps.app.goo.gl/QxaMdejd8sqboqe68"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury inline-flex items-center space-x-2"
              >
                <Navigation className="w-5 h-5" />
                <span>Obtenir l'Itinéraire</span>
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

export default Contact;
