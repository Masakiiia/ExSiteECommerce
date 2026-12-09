import "./AnimeCard.css"
export default function AnimeCard({nom, url}) {
    return (
        <div>
            <img
                src={url}
                alt={nom} style={{ width: "100%" }}/>
            <h3 className="test">{nom}</h3>
        </div>
    )
}