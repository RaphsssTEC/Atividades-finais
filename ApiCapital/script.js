document.getElementById('buscar').onclick = function() {
    var cap = document.getElementById('capital').value;
    var resultado = document.getElementById('pais-resultado');
    resultado.innerHTML = '';
  
    if (cap === '') {
      resultado.textContent = 'Digite o nome da capital.';
      return;
    }
  
    fetch('https://restcountries.com/v3.1/capital/' + cap)
      .then(function(resp) {
        return resp.json();
      })
      .then(function(dados) {
        if (!Array.isArray(dados) || !dados[0]) {
          resultado.textContent = 'País não encontrado.';
          return;
        }
        var pais = dados[0];
        var idiomas = pais.languages ? Object.values(pais.languages).join(', ') : '-';
        var fronteiras = pais.borders ? pais.borders.join(', ') : '-';
  
        var html = '';
        html += '<b>País:</b> ' + (pais.name.common || '-') + '<br>';
        html += '<b>Região:</b> ' + (pais.region || '-') + '<br>';
        html += '<b>Sub-região:</b> ' + (pais.subregion || '-') + '<br>';
        html += '<b>Idiomas:</b> ' + idiomas + '<br>';
        html += '<b>Fronteiras:</b> ' + fronteiras + '<br>';
        html += '<b>Área:</b> ' + (pais.area || '-') + ' km²<br>';
        if(pais.flags && pais.flags.png) {
          html += '<img src="' + pais.flags.png + '" alt="Bandeira"><br>';
        }
        html += '<b>Descrição:</b> País localizado na região ' + (pais.region || '-') +
                ', sub-região ' + (pais.subregion || '-') +
                ', cuja capital é ' + (cap || '-') + '.';
  
        resultado.innerHTML = html;
      })
      .catch(function() {
        resultado.textContent = 'Erro ao buscar informações.';
      });
  };
  