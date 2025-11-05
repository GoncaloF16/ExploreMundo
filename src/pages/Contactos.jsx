import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contactos() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!nome || !email || !assunto) {
      setErro("Por favor, preenche todos os campos corretamente.");
      setMensagem("");
      return;
    }

    if (!email.includes("@")) {
      setErro("Insere um email válido.");
      setMensagem("");
      return;
    }

    setMensagem("Mensagem enviada com sucesso!");
    setErro("");
    setNome("");
    setEmail("");
    setAssunto("");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="flex-grow flex items-center justify-center bg-background container-px py-16">
        <div className="card-base w-full max-w-md p-8 bg-white/90 backdrop-blur overflow-hidden">
          <div className="h-1 mb-6 rounded-full bg-gradient-to-r from-amber-400 via-amber-600 to-amber-800" />
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center tracking-tight">
            Contacta-nos
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Nome
              </label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="input"
                placeholder="O teu nome"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="teuemail@exemplo.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Assunto
              </label>
              <textarea
                value={assunto}
                onChange={(e) => setAssunto(e.target.value)}
                className="input h-28 resize-none"
                placeholder="Escreve a tua mensagem..."
              />
            </div>

            {erro && <p className="text-red-500 text-sm">{erro}</p>}
            {mensagem && <p className="text-green-600 text-sm">{mensagem}</p>}

            <button
              type="submit"
              className="w-full btn-primary"
            >
              Enviar
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
