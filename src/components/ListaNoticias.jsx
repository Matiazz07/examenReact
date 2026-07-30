import { useState, useEffect } from 'react';
import TarjetaNoticia from './TarjetaNoticia';

const ListaNoticias = () => {
    const [noticias, setNoticias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Consumo de la API [cite: 49]
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Error en la red');
                }
                return response.json();
            })
            .then((data) => {
                // Limita el resultado a los primeros 12 posts [cite: 50]
                setNoticias(data.slice(0, 12));
                setCargando(false);
            })
            .catch((error) => {
                // Maneja el caso de error [cite: 52]
                setError(error.message);
                setCargando(false);
            });
    }, []);

    if (cargando) return <p className="loading">Cargando...</p>; // Estado de carga [cite: 53]
    if (error) return <p className="error">Error: {error}</p>;

    return (
        <div className="noticias-grid">
            {noticias.map((noticia) => (
                // Pasa el objeto completo y usa la key [cite: 51]
                <TarjetaNoticia key={noticia.id} noticia={noticia} />
            ))}
        </div>
    );
};

export default ListaNoticias;