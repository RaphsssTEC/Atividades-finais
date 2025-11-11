document.getElementById('buscar').onclick = function() {
    var termo = document.getElementById('book-query').value;
    var resultado = document.getElementById('livro-resultado');
    resultado.innerHTML = '';
  
    if (termo === '') {
      resultado.textContent = 'Digite o nome do livro.';
      return;
    }
  
    fetch('https://www.googleapis.com/books/v1/volumes?q=' + termo)
      .then(function(resposta) {
        return resposta.json();
      })
      .then(function(dados) {
        if (!dados.items || dados.items.length === 0) {
          resultado.textContent = 'Livro não encontrado.';
          return;
        }
  
        var livro = dados.items[0].volumeInfo;
        var html = '';
        html += '<b>Título:</b> ' + (livro.title || '-') + '<br>';
        html += '<b>Descrição:</b> ' + (livro.description || '-') + '<br>';
        html += '<b>Ano:</b> ' + (livro.publishedDate ? livro.publishedDate.substring(0,4) : '-') + '<br>';
        html += '<b>Autor:</b> ' + (livro.authors ? livro.authors.join(', ') : '-') + '<br>';
        html += '<b>Editora:</b> ' + (livro.publisher || '-') + '<br>';
        if (livro.imageLinks) {
          html += '<img src="' + livro.imageLinks.thumbnail + '"><br>';
        }
        if (livro.infoLink) {
          html += '<a href="' + livro.infoLink + '" target="_blank">Mais informações</a>';
        }
        resultado.innerHTML = html;
      })
      .catch(function() {
        resultado.textContent = 'Erro ao buscar.';
      });
  };
  