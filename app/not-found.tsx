import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-start justify-center gap-6 px-6 py-24">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-[color:var(--accent-strong)]">
        Rota inexistente
      </p>
      <h1 className="text-4xl font-semibold tracking-[-0.05em] text-[color:var(--foreground)] sm:text-6xl">
        Essa combinação de nicho, oferta e tráfego não foi encontrada.
      </h1>
      <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
        Volte para a vitrine principal para abrir uma variação válida do sistema
        ou escolher outro recorte de campanha.
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-full bg-[color:var(--foreground)] px-5 py-3 text-sm font-medium text-[color:var(--background)]"
      >
        Ir para a home
      </Link>
    </main>
  );
}
