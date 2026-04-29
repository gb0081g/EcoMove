async function getAllActivities() {
    const res = await fetch('http://localhost:3001/api/activities' /*,
    {
        method: 'GET',
        headers: {'Content-Type': 'application/json'}
        body: ''
    }'*/

    );
    let activities = await res.json();
    console.log(activities);
    
    render_activities(activities);
}

function render_activities(activities) {
    const container = document.getElementById('activities');
    let conteudoHtml = '';  

    for (i = 0; i < activities.length; i++) {
        conteudoHtml += `
        <div class = "atividade">
            <div class="todasAtividades">
           <img src="${activities[i].foto_usuario || 'https://via.placeholder.com/40'}"style="width:40px; height:40px; border-radius:50%;"/>

                ${activities[i].nome_usuario}|
                ${activities[i].data_formatada} |
                ${activities[i].tipo} |
                ${activities[i].distancia_metros} |
                ${activities[i].duracao_minutos} |
                ${activities[i].co2_kg} CO2
            </div>
            <div class="comentarios">
             <img class="iconComentarios" src="../imagens/icones/comentario(1).svg" alt="">   <p class="total-comentarios">${activities[i].total_comentarios}</p>
              <img class="iconLikes" src="../imagens/icones/coracao.svg" alt="">   <p class="total-likes">${activities[i].total_likes}</p>
            </div>
            </div>
        `;
    }

    conteudo.innerHTML = conteudoHtml;
}

getAllActivities();

