import bagAlice from "@/assets/bag-alice.jpg";
import bagLolla from "@/assets/bag-lolla.jpg";
import bagTiffany from "@/assets/bag-tiffany.jpg";
import bagPenelope from "@/assets/bag-penelope.jpg";
import bagColmeia from "@/assets/bag-colmeia.jpeg";
import bagBeatriz from "@/assets/bag-beatriz.jpeg";
import bagAurora from "@/assets/bag-aurora.jpeg";
import bagCharlotte from "@/assets/bag-charlotte.png";
import bagClutchAurora from "@/assets/bag-clutch-aurora.jpg.asset.json";
import { individualLessonPrice } from "@/lib/course-offer";
import { Button } from "@/components/ui/button";

declare global {
  interface Window {
    fbq: (track: string, event: string, data?: { value: number; currency: string }) => void;
  }
}

const BagGallery = () => {
  const handlePurchaseClick = (url: string, value: number) => {
    if (window.fbq) {
      window.fbq('track', 'Purchase', { value, currency: 'BRL' });
    }
    window.open(url, '_blank');
  };

  return (
    <section id="bolsas-avulsas" className="py-12 md:py-20 px-4 md:px-6 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase mb-3">Aulas avulsas</p>
          <h2 className="font-playfair text-3xl md:text-5xl lg:text-5xl font-bold text-primary mb-4 leading-tight">
            Sua próxima bolsa começa aqui
          </h2>
          <p className="font-montserrat text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Escolha o modelo que mais combina com você. Cada vídeo aula completa por R$ {individualLessonPrice} para transformar fios em uma peça que dá orgulho de usar e vender.
          </p>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {/* Clutch Aurora */}
          <div className="group animate-fade-up">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagClutchAurora.url} 
                alt="Clutch Aurora - Bolsa de crochê em tons neutros com trançado floral" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Clutch Aurora
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Elegância artesanal em tons neutros
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/HoH8dXN', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Bolsa Charlotte */}
          <div className="group animate-fade-up animation-delay-200">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagCharlotte} 
                alt="Bolsa Charlotte - Bolsa de crochê verde oliva com corrente dourada" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Bolsa Charlotte
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Estilo clássico e atemporal
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/r1ELM3S', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Bolsa Aurora */}
          <div className="group animate-fade-up animation-delay-400">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagAurora} 
                alt="Bolsa Aurora - Bolsa de crochê colorida em tons de laranja e lilás" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Bolsa Aurora
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Cores vibrantes e alegria
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/VoYrghq', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Clutch Beatriz */}
          <div className="group animate-fade-up animation-delay-600">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagBeatriz} 
                alt="Clutch Beatriz - Bolsa de crochê com trançado delicado e franjas douradas" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Clutch Beatriz
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Delicadeza e sofisticação
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/Jn9lzdz', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Bolsa Colmeia */}
          <div className="group animate-fade-up animation-delay-800">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagColmeia} 
                alt="Bolsa Colmeia - Bolsa de crochê com trançado delicado" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Bolsa Colmeia
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Textura única e diferenciada
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/7GFtmZf', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Bag Alice */}
          <div className="group animate-fade-up animation-delay-1000">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagAlice} 
                alt="Bolsa Alice - Bolsa de crochê azul com lenço elegante" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Bolsa Alice
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Elegância em tons de azul
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/4D9x4SZ', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Bag Lolla */}
          <div className="group animate-fade-up animation-delay-1200">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagLolla} 
                alt="Bolsa Lolla - Bolsa de crochê artesanal em tons naturais" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Bolsa Lolla
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Sofisticação artesanal
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/NRmkgUg', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Bag Tiffany */}
          <div className="group animate-fade-up animation-delay-1400">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagTiffany} 
                alt="Bolsa Tiffany - Bolsa de crochê turquesa com alça de pérolas" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Bolsa Tiffany
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Charme em tons turquesa
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/kDMQZZU', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

          {/* Clutch Penelope */}
          <div className="group animate-fade-up animation-delay-1600">
            <div className="relative overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-card">
              <img 
                src={bagPenelope} 
                alt="Clutch Penelope - Bolsa de crochê elegante em tons neutros" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Clutch Penelope
              </h3>
              <p className="font-montserrat text-muted-foreground mb-4">
                Elegância clássica
              </p>
              <Button 
                size="lg"
                className="font-montserrat font-semibold text-base md:text-lg rounded-full px-6 md:px-8 min-h-12 h-auto py-3 shadow-soft hover:scale-105 transition-transform w-full sm:w-auto"
                onClick={() => handlePurchaseClick('https://pay.kiwify.com.br/8AjEyhY', individualLessonPrice)}
              >
                Comprar agora · R$ {individualLessonPrice}
              </Button>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default BagGallery;
