
function PokemonCard({ pokemon }) {
    return (
        <article>
            <h2>{pokemon.name}</h2>

            <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
            />

            <p>Moves: {pokemon.moves.length}</p>

            <p>Weight: {pokemon.weight}</p>

            <h4>Abilities:</h4>

            <ul>
                {pokemon.abilities.map((ability) => (
                    <li key={ability.ability.name}>
                        {ability.ability.name}
                    </li>
                ))}
            </ul>
        </article>
    );
}

export default PokemonCard;
