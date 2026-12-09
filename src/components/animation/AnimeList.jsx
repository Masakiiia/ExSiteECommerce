import AnimeCard from "./AnimeCard.jsx";

export default function AnimeList({animes}) {
    return (
        <div className="card">
            {animes.map(anime => (
            <AnimeCard key={anime.id} {...anime} />
            ))}
        </div>
    )
}