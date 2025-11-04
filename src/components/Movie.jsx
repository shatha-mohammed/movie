
export default function Movie({ poster, title, year, rating, description, link }) {
    return (
        <div className="movie-card">
            <a href={link} target="_blank" rel="noopener noreferrer">
                <img 
                    src={poster} 
                    className="movie-poster" 
                    alt={title} 
                />
            </a>
           <div className="movie-info">
             <h2>{title} ({year})</h2>
            <p>⭐ {rating}</p>
            <p>{description}</p>
           </div>
        </div>
    );
}
