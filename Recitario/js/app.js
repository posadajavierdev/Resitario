document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();

    document.getElementById('recetas').addEventListener('change', (e) => {
        cargarRecetas(e.target.value);
    });
});

function cargarCategorias() {
    const listasRecetas = document.getElementById('recetas');

    fetch('https://dummyjson.com/recipes/tags')
        .then(respuesta => respuesta.json())
        .then(recetas => {
            recetas.forEach(receta => {
                listasRecetas.appendChild(new Option(receta, receta));
            }); 

            if (recetas.length > 0) {
                cargarRecetas(recetas[0]);
            }
        });
}

function cargarRecetas(receta) {
    const listaRecetas = document.getElementById('listaRecetas');

    fetch(`https://dummyjson.com/recipes/tag/${receta}`)
        .then(respuesta => respuesta.json())
        .then(datos => {
            listaRecetas.innerHTML = '';

            datos.recipes.forEach(platillo => {
                const tarjetaRecetas = document.createElement('div');

                const ingredientesHTML = platillo.ingredients
                    .map(ing => `<li>${ing}</li>`)
                    .join('');

                const instruccionesHTML = platillo.instructions
                    .map(paso => `<li>${paso}</li>`)
                    .join('');

                tarjetaRecetas.innerHTML = `
                    <div class="card">
                        <p><strong>Dificultad:</strong> ${platillo.difficulty}</p>
                        <h3>${platillo.name}</h3>
                        <img class="img" src="${platillo.image}" alt="${platillo.name}">
                        <div class="texto">
                            <p class="info">Ingredientes:</p><ul>${ingredientesHTML}</ul>
                            <p class="info">Receta:</p><ol>${instruccionesHTML}</ol>
                        </div> 
                    </div>
                `;
                listaRecetas.appendChild(tarjetaRecetas);
            });
        });
}