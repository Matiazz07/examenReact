# Respuestas a las Preguntas Cortas - Examen Unidad II

## Parte 1: Validación en Postman
1. **¿Qué significa que el servidor responda con el código 200 OK?**
   Significa que la solicitud HTTP tipo GET fue procesada de manera exitosa y el servidor ha devuelto la información solicitada. Un ejemplo de error común es el `404 Not Found`, que indica que el recurso o endpoint que se busca no existe, o un `500 Internal Server Error`, que indica que el servidor falló al procesar la solicitud.
2. **La respuesta llega entre corchetes [ ]. ¿Qué tipo de estructura de datos de JavaScript representa eso una vez que la conviertes con .json()?**
   Representa un arreglo (Array) de objetos.
3. **¿Por qué es importante probar un endpoint en Postman antes de consumirlo desde React?**
   Permite asegurar que la API funciona correctamente, confirmar el formato exacto en el que llega la información y aislar posibles errores. Si algo falla, sabremos de antemano si el error es del servidor (Backend) o de nuestro código en React (Frontend).

## Parte 2: Arquitectura React y Componentes
1. **¿Qué es una prop en React y para qué sirve?**
   Las *props* (propiedades) son argumentos que se pasan de un componente padre a un componente hijo para transferir información y permitir que el componente hijo sea reutilizable y dinámico.
2. **¿Por qué TarjetaNoticia debería recibir el post completo como un solo objeto (info) en vez de recibir title y body como props separadas?**
   **Ventaja:** Mejora la escalabilidad y limpieza del código. Si en el futuro la API agrega campos adicionales (como un autor, imagen o fecha), no es necesario modificar la estructura de las props que recibe el componente; el objeto entero ya está disponible y listo para usarse.
3. **Explica con tus palabras por qué dividir la app en 3 componentes es mejor práctica que escribir todo en un solo archivo App.jsx.**
   Dividir la app permite mantener el código ordenado, facilita su lectura y ayuda al mantenimiento. Además, al separar `TarjetaNoticia`, podemos reutilizar el diseño varias veces creando un bucle dinámico, lo cual sería muy confuso si todo estuviera amontonado en un solo archivo.

## Parte 3: Consumo Dinámico de la API
1. **¿Para qué sirve el arreglo de dependencias vacío [] en useEffect? ¿Qué pasaría si lo quitas por completo?**
   El arreglo vacío indica a React que el efecto (la llamada a la API) solo debe ejecutarse una única vez, cuando el componente se monta por primera vez. Si se quita, el `useEffect` se ejecutará cada vez que el componente se renderice, creando un bucle infinito de peticiones al servidor que acabaría saturando la aplicación.
2. **¿Por qué React exige la prop key al renderizar una lista con map()? ¿Qué problema evita?**
   La prop `key` proporciona a React un identificador único para cada elemento de la lista. Evita problemas de rendimiento y renderizado, permitiendo que React sepa exactamente qué elemento se ha añadido, modificado o eliminado sin tener que re-renderizar toda la lista completa.
3. **¿Qué diferencia hay entre el estado noticias cuando el componente se monta por primera vez y cuando ya llegó la respuesta del fetch?**
   Cuando se monta por primera vez, el estado `noticias` es un arreglo vacío `[]`, porque la respuesta asíncrona aún no ocurre. Una vez que llega la respuesta, el estado se actualiza y pasa a ser un arreglo con los 12 objetos de las noticias extraídos de la API.

## Parte 4: Diseño Visual Asistido por IA
1. **¿El CSS generado por la IA funcionó tal cual, o tuviste que corregir/adaptar algo?**
   *(Ejemplo para poner en tu entrega)*: Tuve que adaptar algunas clases. Por ejemplo, la IA generó contenedores genéricos, por lo que tuve que cambiar nombres como `.container` a `.noticias-grid` y asegurar que la clase del botón `.card-button` coincidiera exactamente con mi JSX.
2. **¿Por qué es importante revisar y entender el código que genera una IA antes de usarlo?**
   Es crucial porque la IA puede usar prácticas desactualizadas, generar código que interfiera con otros estilos de la aplicación o utilizar selectores ineficientes. Además, entender el código es la única forma de poder modificarlo o arreglar bugs si algo se rompe en el futuro.