/**
 * LocationSection — Legacy Solutions
 * Design: Navy background, contact info + embedded map
 */

import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { MapView } from "@/components/Map";

export default function LocationSection() {
  return (
    <section className="py-20" style={{ background: "oklch(0.20 0.06 255)" }}>
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <p
            className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-3"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Onde Estamos
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Nossa{" "}
            <span className="text-[oklch(0.72_0.12_75)] italic">Localização</span>
          </h2>
          <p
            className="text-white/60 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Atendimento presencial e digital para todo o Brasil
          </p>
          <div className="gold-line mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact Info */}
          <div className="animate-fade-up space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3
                className="text-xl font-bold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Legacy Solutions
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={18} className="text-[oklch(0.72_0.12_75)]" />
                  </div>
                  <div>
                    <p
                      className="text-white/50 text-xs uppercase tracking-wider mb-1"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      Endereço
                    </p>
                    <p
                      className="text-white font-medium"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      Rua Drongo, 1221 — Centro
                    </p>
                    <p
                      className="text-white/70 text-sm"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      CEP 86701-220 — Arapongas / PR
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock size={18} className="text-[oklch(0.72_0.12_75)]" />
                  </div>
                  <div>
                    <p
                      className="text-white/50 text-xs uppercase tracking-wider mb-1"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      Horário de Atendimento
                    </p>
                    <p
                      className="text-white font-medium"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      Segunda a Sexta
                    </p>
                    <p
                      className="text-white/70 text-sm"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      08h às 18h
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={18} className="text-[oklch(0.72_0.12_75)]" />
                  </div>
                  <div>
                    <p
                      className="text-white/50 text-xs uppercase tracking-wider mb-1"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      Telefone / WhatsApp
                    </p>
                    <a
                      href="tel:+554392001-8318"
                      className="text-white font-medium hover:text-[oklch(0.72_0.12_75)] transition-colors"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      (43) 92001-8318
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="oklch(0.72 0.12 75)">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <p
                      className="text-white/50 text-xs uppercase tracking-wider mb-1"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      WhatsApp
                    </p>
                    <a
                      href="https://wa.me/554392001-8318"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-medium hover:text-[oklch(0.72_0.12_75)] transition-colors"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      Clique para conversar
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Coverage */}
            <div className="bg-[oklch(0.72_0.12_75/0.1)] border border-[oklch(0.72_0.12_75/0.3)] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[oklch(0.72_0.12_75)] flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="oklch(0.15 0.02 255)" strokeWidth="2.5">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h4
                  className="text-white font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Atendemos todo o Brasil
                </h4>
              </div>
              <p
                className="text-white/60 text-sm leading-relaxed"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Nosso atendimento digital permite que você contrate seu crédito
                de qualquer lugar do Brasil, sem precisar sair de casa.
              </p>
            </div>
          </div>

          {/* Right: Map */}
          <div className="animate-fade-up rounded-2xl overflow-hidden shadow-2xl h-[480px] border border-white/10">
            <MapView
              onMapReady={(map) => {
                const geocoder = new google.maps.Geocoder();
                geocoder.geocode(
                  { address: "Rua Drongo, 1221, Centro, Arapongas, PR, Brasil" },
                  (results, status) => {
                    if (status === "OK" && results && results[0]) {
                      map.setCenter(results[0].geometry.location);
                      map.setZoom(16);
                      new google.maps.Marker({
                        map,
                        position: results[0].geometry.location,
                        title: "Legacy Solutions",
                        icon: {
                          path: google.maps.SymbolPath.CIRCLE,
                          scale: 12,
                          fillColor: "#C9A84C",
                          fillOpacity: 1,
                          strokeColor: "#ffffff",
                          strokeWeight: 3,
                        },
                      });
                    }
                  }
                );
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
