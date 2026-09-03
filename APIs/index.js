fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(usuarios => {

    usuarios.forEach(usuario => {

      document.getElementById("usuarios").innerHTML += `
        <p>
          ID: ${usuario.id}<br>
          Nome: ${usuario.name}<br>
          Email: ${usuario.email}
        </p>
      `;

    });

  });

fetch('https://jsonplaceholder.typicode.com/posts?userId=2')
  .then(response => response.json())
  .then(posts => {

    posts.forEach(post => {

      document.getElementById("posts").innerHTML += `
        <p>
          Título: ${post.title}<br>
          Conteúdo: ${post.body}
        </p>
      `;

    });

  });