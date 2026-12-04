import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Check } from "lucide-react";
import { courseDiscountPercent, courseOffer, coursePricePerBag, courseSavings } from "@/lib/course-offer";

declare global {
  interface Window {
    fbq: (track: string, event: string, data?: { value: number; currency: string }) => void;
  }
}

const brl = (value: number) => value.toFixed(2).replace(".", ",");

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
          <p className="text-primary text-sm font-semibold uppercase mb-3">Curso completo JanCrochet</p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Apaixonou por mais de uma? Aprenda todas.
          </h2>
          <p className="font-montserrat text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Garanta o curso completo com as 9 bolsas ou comece pela bolsa que mais combina com você. Acesso vitalício e suporte pra nunca travar.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute -inset-4 md:-inset-8 rounded-[3rem] bg-gradient-to-br from-primary/25 to-accent/30 blur-3xl pointer-events-none" />

          <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 md:px-5 py-2 text-[11px] md:text-sm font-montserrat font-bold uppercase tracking-wide text-primary-foreground shadow-hover">
            <Award className="h-4 w-4 shrink-0" />
            Melhor custo-benefício
          </div>

          <div className="featured-card animate-fade-up relative flex h-full flex-col overflow-hidden rounded-2xl border-2 p-6 pt-10 text-card-foreground md:rounded-3xl md:p-10 md:pt-12 lg:p-12 lg:pt-14">
            <div className="featured-shine" />

            <h3 className="font-playfair text-2xl md:text-4xl font-bold text-foreground mb-3">
              Curso Completo — Todas as 9 Bolsas
            </h3>
            <p className="font-montserrat text-sm md:text-base text-muted-foreground mb-6">
              Aprenda a fazer 9 bolsas exclusivas, do zero, e comece a vender suas próprias peças.
            </p>

            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 md:gap-x-4">
              <span className="font-montserrat text-lg md:text-2xl text-muted-foreground line-through">
                De R$ {courseOffer.originalPrice}
              </span>
              <span className="font-playfair text-4xl md:text-6xl font-bold leading-none text-primary">
                por R$ {courseOffer.price}
              </span>
              <span className="rounded-full bg-primary px-3 py-1 font-montserrat text-xs md:text-sm font-bold text-primary-foreground">
                {courseDiscountPercent}% OFF
              </span>
            </div>

            <p className="mb-6 font-montserrat text-sm md:text-base font-semibold text-primary">
              Economize R$ {courseSavings} · sai por R$ {brl(coursePricePerBag)} cada bolsa
            </p>

            <ul className="mb-8 space-y-3 font-montserrat text-sm md:text-base text-muted-foreground">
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
              className="featured-cta mt-auto w-full whitespace-normal rounded-full bg-primary px-4 py-5 font-montserrat text-base font-semibold text-primary-foreground hover:bg-primary/90 md:px-8 md:text-lg"
              onClick={() => handleClick('https://pay.kiwify.com.br/iBXyKqe', 'Purchase', courseOffer.price)}
            >
              <span className="inline-flex items-center justify-center gap-2">
                GARANTIR AS 9 BOLSAS · R$ {courseOffer.price}
                <ArrowRight className="h-5 w-5 shrink-0" />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
