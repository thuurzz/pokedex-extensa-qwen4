import { PokemonCard } from '@/components/pokemon-card';
import { PaginationControls } from '@/components/pagination-controls';
import { SearchForm } from '@/components/search-form';
import { fetchPokemonList, fetchPokemonSearch } from '@/lib/api-client';

const PAGE_SIZE = 20;

interface HomePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function parsePage(value: string | string[] | undefined): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q.trim() : '';

  if (query !== '') {
    const results = await fetchPokemonSearch(query);
    return (
      <>
        <SearchForm q={query} />
        <h2>Resultados para &ldquo;{query}&rdquo;</h2>
        {results.length === 0 ? (
          <p className="empty-message">Nenhum Pokémon encontrado.</p>
        ) : (
          <ul className="pokemon-grid">
            {results.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </ul>
        )}
      </>
    );
  }

  const page = parsePage(params.page);
  const offset = (page - 1) * PAGE_SIZE;
  const pokemon = await fetchPokemonList(PAGE_SIZE, offset);

  return (
    <>
      <SearchForm />
      <h2>Todos os Pokémon</h2>
      {pokemon.length === 0 ? (
        <p className="empty-message">Nenhum Pokémon encontrado.</p>
      ) : (
        <ul className="pokemon-grid">
          {pokemon.map((pokemonItem) => (
            <PokemonCard key={pokemonItem.id} pokemon={pokemonItem} />
          ))}
        </ul>
      )}
      <PaginationControls page={page} hasNext={pokemon.length === PAGE_SIZE} />
    </>
  );
}
