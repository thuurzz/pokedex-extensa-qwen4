'use client';

export default function Error({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="error-box">
      <h1>Erro ao carregar a lista</h1>
      <p>Não foi possível carregar os Pokémon. Tente novamente.</p>
      <button type="button" onClick={reset}>
        Tentar novamente
      </button>
    </div>
  );
}
