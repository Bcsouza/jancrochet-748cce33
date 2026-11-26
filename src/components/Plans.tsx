import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { courseOffer, courseSavings } from "@/lib/course-offer";

declare global {
  interface Window {
    fbq: (track: string, event: string, data?: { value: number; currency: string }) => void;
  }
}

const Plans = () => {
  const handleClick = (url: string, event: string, value: number) => {
    if (window.fbq) {
      window.fbq('track', event, { value, currency: 'BRL' });
    }
    window.open(url, '_blank');
  };

  return (
    <section id="planos" className="py-12 md:py-20 px-4 md:px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-14 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase mb-3">Black Friday JanCrochet</p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Apaixonou por mais de uma? Aprenda todas.
          </h2>
          <p className="font-montserrat text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Garanta o curso completo com as 9 bolsas ou comece pela bolsa que mais combina com você. Acesso vitalício e suporte pra nunca travar.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Card 1 - Curso Completo */}
          <div className="bf-featured animate-fade-up bg-campaign text-campaign-foreground rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 border border-primary/20 shadow-soft flex flex-col h-full">
            <div className="inline-block self-start bg-primary/20 text-primary px-3 md:px-4 py-1 rounded-full text-xs md:text-sm font-montserrat font-semibold mb-4">
              BLACK FRIDAY · CURSO COMPLETO
            </div>
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-3">
              Curso Completo — Todas as 9 Bolsas
            </h3>
            <p className="font-montserrat text-sm md:text-base text-muted-foreground mb-6">
              Aprenda a fazer 9 bolsas exclusivas, do zero, e comece a vender suas próprias peças.
            </p>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-6">
              <span className="font-montserrat text-xl md:text-2xl text-muted-foreground line-through">
                De R$ {courseOffer.originalPrice}
              </span>
              <span className="font-playfair text-4xl md:text-5xl font-bold text-primary">
                por R$ {courseOffer.price}
              </span>
            </div>
            <p className="text-sm font-semibold text-primary mb-6">Economize R$ {courseSavings} em relação ao preço original do curso</p>
            <p className="text-sm font-semibold text-primary mb-6">Promoção válida somente até 30/11.</p>
            <ul className="font-montserrat text-sm md:text-base text-muted-foreground space-y-3 mb-8">
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>As 9 bolsas do curso, passo a passo, com acesso VITALÍCIO</span>
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Suporte exclusivo pra você nunca travar</span>
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Aprenda a fazer peças bonitas o suficiente pra vender</span>
              </li>
            </ul>
            <Button
              size="lg"
              className="font-montserrat text-sm md:text-base px-4 md:px-6 min-h-12 h-auto py-4 whitespace-normal rounded-full shadow-hover transition-transform mt-auto w-full"
              onClick={() => handleClick('https://pay.kiwify.com.br/iBXyKqe', 'Purchase', courseOffer.price)}
            >
              GARANTIR AS 9 BOLSAS · R$ 299
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
