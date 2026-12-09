import AnimeCard from "../components/animation/AnimeCard.jsx";
import {useEffect, useState} from "react";
import AnimeList from "../components/animation/AnimeList.jsx";

export default function AnimationPage({search}) {
    const [animes, setAnimes] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/animes")
            .then(res => res.json())
            .then(data => setAnimes(data))
    }, [])

    return (
        <main>
            <h1>Animation Page</h1>
            <AnimeList animes={animes} search={search} />
        </main>
    )
}