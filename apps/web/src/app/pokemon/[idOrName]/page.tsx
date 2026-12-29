import Image from 'next/image';
import Link from 'next/link';
import { ApiError, fetchPokemonDetail } from '@/lib/api-client';

interface PokemonDetailPageProps {
  params: Promise<{ idOrName: string }>;
}

export default async function PokemonDetailPage({ params }: PokemonDetailPageProps) {
  const { idOrName } = await params;

  let pokemon;
  try {
    pokemon = await fetchPokemonDetail(idOrName);
  } catch (error: unknown) {
    if (error instanceof ApiError && error.status === 404) {
      return (
        <div className="error-box">
          <h1>Pokémon não encontrado</h1>
          <p>Nenhum Pokémon corresponde a &ldquo;{idOrName}&rdquo;.</p>
          <Link href="/">Voltar para a lista</Link>
        </div>
      );
    }
    throw error;
  }

  return (
    <div className="pokemon-detail">
      <Link href="/">&larr; Voltar para a lista</Link>
      <h1>{pokemon.name}</h1>
      <p>#{pokemon.id}</p>
      <Image src={pokemon.sprite} alt={pokemon.name} width={160} height={160} />

      <h2>Types</h2>
      <p>
        {pokemon.types.map((type) => (
          <span key={type} className="badge">
            {type}
          </span>
        ))}
      </p>

      <h2>Stats</h2>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Base</th>
          </tr>
        </thead>
        <tbody>
          {pokemon.stats.map((stat) => (
            <tr key={stat.name}>
              <td>{stat.name}</td>
              <td>{stat.base}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Abilities</h2>
      <ul>
        {pokemon.abilities.map((ability) => (
          <li key={ability}>{ability}</li>
        ))}
      </ul>

      <h2>Medidas</h2>
      <p>
        Height: {pokemon.height} | Weight: {pokemon.weight}
      </p>
    </div>
  );
}
