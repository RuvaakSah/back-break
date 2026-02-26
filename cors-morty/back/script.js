function getCharacter() {
    const name = document.getElementById('characterName').value;
    const infoDiv = document.getElementById('characterInfo');

    fetch(`http://localhost:3000/characters/${name}`)
        .then(response => response.json())
        .then(data => {
            // Cogemos el primer resultado del array
            const char = data[0]; 
            infoDiv.innerHTML = `
                <h2>${char.name}</h2>
                <img src="${char.image}" alt="${char.name}">
                <p><strong>Estado:</strong> ${char.status}</p>
                <p><strong>Especie:</strong> ${char.species}</p>
                <p><strong>Género:</strong> ${char.gender}</p>
                <p><strong>Origen:</strong> ${char.origin.name}</p>
            `;
        })
        .catch(err => {
            infoDiv.innerHTML = `<p style="color:red">Personaje no encontrado.</p>`;
        });
}