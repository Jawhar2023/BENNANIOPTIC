import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-card border-t border-border">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="text-xl font-serif font-bold text-secondary-foreground">GL</span>
              </div>
              <div>
                <p className="font-serif text-lg text-gold">Dr Ghassen Ladhari</p>
                <p className="text-sm text-muted-foreground">Ophtalmologiste</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Cabinet d'ophtalmologie de renommée offrant des soins oculaires de classe mondiale avec une technologie de pointe.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-serif text-lg text-foreground mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: "Accueil", path: "/" },
                { name: "À Propos", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Avis", path: "/reviews" },
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-muted-foreground hover:text-gold transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-serif text-lg text-foreground mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold" />
                <a href="tel:73259514" className="text-muted-foreground hover:text-gold transition-colors">
                  73 259 514
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold" />
                <a href="mailto:ghassen.ladhari@gmail.com" className="text-muted-foreground hover:text-gold transition-colors">
                  ghassen.ladhari@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold mt-1" />
                <span className="text-muted-foreground">M'saken, Tunisie</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-gold mt-1" />
                <span className="text-muted-foreground">Lun - Sam: 8h - 18h</span>
              </li>
            </ul>
          </motion.div>

          {/* Social & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-serif text-lg text-foreground mb-6">Suivez-nous</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://www.facebook.com/msakenophtalmo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-gold hover:text-secondary-foreground transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <a
              href="https://calendly.com/jawharchahed49/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury inline-block"
            >
              Prendre Rendez-vous
            </a>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2026 Cabinet d'Ophtalmologie Dr Ghassen Ladhari. Tous droits réservés.
          </p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <span className="text-gold">★</span>
            <span className="text-muted-foreground text-sm">4.3 / 5 sur Google</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
