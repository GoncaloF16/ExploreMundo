import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Newsletter from "../components/Newsletter";
import DestinationCard from "../components/DestinationCard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="relative h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center container-px">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">Explora o Mundo de Forma Sustentável</h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
            Aventuras, experiências culturais e turismo responsável em destinos únicos.
          </p>
          <button
            onClick={() => navigate("/sobre")}
            className="btn-primary shadow-xl shadow-black/30 ring-1 ring-white/30"
            aria-label="Saber mais sobre a ExploreMundo"
          >
            Saber Mais
          </button>
        </div>
      </section>

      <section className="section bg-muted">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="heading mb-3">O que oferecemos</h2>
          <p className="subtle">Experiências únicas que combinam aventura, cultura e sustentabilidade.</p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card
            title="Aventura"
            desc="Viagens que desafiam e inspiram, para quem ama explorar."
          >
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
              alt="Aventura"
              className="w-full h-48 object-cover"
            />
          </Card>

          <Card
            title="Turismo Sustentável"
            desc="Experiências que respeitam o planeta e as comunidades locais."
          >
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=800&q=80"
              alt="Sustentável"
              className="w-full h-48 object-cover"
            />
          </Card>

          <Card
            title="Experiências Culturais"
            desc="Imersão em tradições, gastronomia e arte de cada destino."
          >
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=800&q=80"
              alt="Cultural"
              className="w-full h-48 object-cover"
            />
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="heading mb-3">Destinos em Destaque</h2>
          <p className="subtle">Alguns dos nossos destinos favoritos para aventuras inesquecíveis.</p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <DestinationCard
            image="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=1171"
            name="Peru"
          />
          <DestinationCard
            image="https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&q=80&w=687"
            name="Nepal"
          />
          <DestinationCard
            image="https://plus.unsplash.com/premium_photo-1673415819362-c2ca640bfafe?auto=format&fit=crop&q=80&w=2071"
            name="Marrocos"
          />
          <DestinationCard
            image="https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?auto=format&fit=crop&q=80&w=1170"
            name="Tailândia"
          />
        </div>
      </section>
      
      <Newsletter />
      <Footer />
    </div>
  );
}
