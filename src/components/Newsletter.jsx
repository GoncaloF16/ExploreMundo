import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setErro("Por favor, insere um email válido.");
      setMensagem("");
      return;
    }

    setMensagem("Obrigado por subscrever a nossa newsletter!");
    setErro("");
    setEmail("");
  };

  return (
    <section className="flex-grow flex items-center justify-center py-20 container-px bg-gradient-to-br from-amber-900 to-amber-800 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">Subscreve a nossa Newsletter</h2>
        <p className="mb-8 text-white/80">
          Recebe novidades, ofertas e dicas exclusivas diretamente no teu email.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Insira o seu email"
            className="input bg-white/95"
          />
          <button
            type="submit"
            className="btn-primary"
          >
            Subscrever
          </button>
        </form>

        {erro && <p className="text-red-200 mt-3">{erro}</p>}
        {mensagem && <p className="text-emerald-200 mt-3">{mensagem}</p>}
      </div>
    </section>
  );
}
