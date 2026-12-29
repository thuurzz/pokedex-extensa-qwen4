import Image from 'next/image';
import Link from 'next/link';
import { PokemonSummary } from '@/lib/api-client';

export function PokemonCard({ pokemon }: { pokemon: PokemonSummary }) {
  return (
    <li>
      <Link className="pokemon-card" href={`/pokemon/${pokemon.id}`}>
        <Image src={pokemon.sprite} alt={pokemon.name} width={96} height={96} />
        <span className="name">{pokemon.name}</span>
        <span className="id">#{pokemon.id}</span>
      </Link>
    </li>
  );
}
