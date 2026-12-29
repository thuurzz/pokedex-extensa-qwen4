export function SearchForm({ q }: { q?: string }) {
  return (
    <form className="search-form" method="get" action="/">
      <label htmlFor="q">Buscar por nome</label>
      <input id="q" name="q" type="text" defaultValue={q ?? ''} placeholder="ex: pikachu" />
      <button type="submit">Buscar</button>
    </form>
  );
}
