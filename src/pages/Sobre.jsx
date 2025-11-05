import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";

export default function Sobre() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="flex-grow section bg-muted">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="heading mb-3">Sobre a ExploreMundo</h2>
          <p className="subtle">
            A ExploreMundo é uma agência de viagens focada em experiências de aventura,
            turismo sustentável e cultura local. Acreditamos em viagens que inspiram e
            respeitam o planeta.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card
            title="Missão"
            desc="Oferecer viagens únicas que conectam pessoas, natureza e culturas de forma responsável."
          >
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
              alt="Missão"
              className="w-full h-full object-cover"
            />
          </Card>

          <Card
            title="Destinos"
            desc="Aventuras em locais autênticos, promovendo o contacto com comunidades locais e o meio ambiente."
          >
            <img
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80"
              alt="Destinos"
              className="w-full h-full object-cover"
            />
          </Card>

          <Card
            title="Equipa"
            desc="Uma equipa apaixonada por explorar o mundo e criar experiências inesquecíveis para ti."
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="Equipa"
              className="w-full h-full object-cover"
            />
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
