import { Link } from "react-router-dom";

export default function Example() {
  return (
    <main className="grid min-h-full place-items-center bg-background container-px py-24 sm:py-32">
      <div className="text-center">
        <p className="text-base font-semibold text-primary">404</p>
        <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-balance text-foreground sm:text-7xl">
          Página não encontrada
        </h1>
        <p className="mt-6 text-lg font-medium text-pretty text-muted-foreground">
          Desculpa, não encontrámos a página que procuras.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            to="/"
            className="btn-primary"
          >
            Voltar ao início
          </Link>
          <Link to="/contactos" className="text-sm font-semibold text-foreground">
            Contactar suporte <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </main>
  );
}