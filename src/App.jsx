
import { useEffect, useState } from 'react';
import PokemonCard from './components/PokemonCard';
import './App.css';

function App() {
    const [pokemon, setPokemon] = useState([]);
    const [offset, setOffset] = useState(0);
    const [nextUrl, setNextUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchPokemon() {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(
                    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error('HTTP error: ' + response.status);
                }

                const data = await response.json();

                setNextUrl(data.next);

                const pokemonDetails = await Promise.all(
                    data.results.map(async (pokemonItem) => {
                        const response = await fetch(
                            pokemonItem.url,
                            { signal: controller.signal }
                        );

                        if (!response.ok) {
                            throw new Error('HTTP error: ' + response.status);
                        }

                        return await response.json();
                    })
                );

                setPokemon(pokemonDetails);

            } catch (error) {
                if (error.name !== 'AbortError') {
                    console.error(error);
                    setError('Er is iets misgegaan bij het ophalen van Pokémon.');
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchPokemon();

        return () => {
            controller.abort();
        };

    }, [offset]);

    return (
        <>
            <h1>Gotta catch em all!</h1>

            {loading && <p>Pokémon worden geladen...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && pokemon.map((pokemonItem) => (
                <PokemonCard
                    key={pokemonItem.id}
                    pokemon={pokemonItem}
                />
            ))}

            <button
                onClick={() => setOffset(offset - 20)}
                disabled={offset === 0 || loading}
            >
                Vorige
            </button>

            <button
                onClick={() => setOffset(offset + 20)}
                disabled={!nextUrl || loading}
            >
                Volgende
            </button>
        </>
    );
}

export default App;
