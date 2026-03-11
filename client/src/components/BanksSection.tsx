/**
 * BanksSection — Legacy Solutions
 * Design: Light background, bank logos in a clean row
 */

export default function BanksSection() {
  const banks = [
    { name: "Caixa Econômica Federal", abbr: "CAIXA", color: "#005CA9" },
    { name: "Banco do Brasil", abbr: "BB", color: "#FFCC00" },
    { name: "Bradesco", abbr: "BRAD", color: "#CC092F" },
    { name: "Santander", abbr: "SANT", color: "#EC0000" },
    { name: "BMG", abbr: "BMG", color: "#004F9F" },
    { name: "Itaú", abbr: "ITAÚ", color: "#003399" },
    { name: "Facta", abbr: "FACTA", color: "#00843D" },
    { name: "Pan", abbr: "PAN", color: "#FF6B00" },
  ];

  return (
    <section className="py-14 bg-[oklch(0.98_0.002_255)]">
      <div className="container">
        <div className="text-center mb-10 animate-fade-up">
          <p
            className="text-[oklch(0.52_0.02_255)] text-sm font-semibold uppercase tracking-widest mb-2"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Homologado pelos maiores bancos do Brasil
          </p>
          <div className="gold-line mx-auto" />
        </div>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 items-center animate-fade-up">
          {banks.map((bank) => (
            <div
              key={bank.name}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-[oklch(0.92_0.004_255)] hover:border-[oklch(0.72_0.12_75/0.4)] hover:shadow-md transition-all duration-300 group"
              title={bank.name}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs mb-1.5 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: bank.color, fontFamily: "'Source Sans 3', sans-serif" }}
              >
                {bank.abbr.slice(0, 3)}
              </div>
              <span
                className="text-[oklch(0.52_0.02_255)] text-xs text-center leading-tight hidden sm:block"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                {bank.name.split(" ").slice(0, 2).join(" ")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
