import PokemonCard from "./PokemonCard";

export default function PokemonList({pokemons}){
    return (
        <section className="flexs">
            <h2>Pokemons</h2>
            {pokemons?.map((poke) => (<PokemonCard key={poke.name} url={poke.url} />)
            )}
        </section>
    )
}