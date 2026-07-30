const TarjetaNoticia = ({ noticia }) => {
    return (
        <article className="card">
            <h2 className="card-title">{noticia.title}</h2>
            <p className="card-body">{noticia.body}</p>
            <button className="card-button">Leer más</button>
        </article>
    );
};

export default TarjetaNoticia;