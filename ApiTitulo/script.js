document.getElementById('buscar').addEventListener('click', function() {
    const id = document.getElementById('todo-id').value;
    if (!id) {
      document.getElementById('titulo-resultado').textContent = 'Por favor, insira um ID.';
      return;
    }
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then(response => response.json())
      .then(json => {
        if (json.title) {
          document.getElementById('titulo-resultado').textContent = `Título: ${json.title}`;
        } else {
          document.getElementById('titulo-resultado').textContent = 'Título não encontrado.';
        }
      });
  });
  