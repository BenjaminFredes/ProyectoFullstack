const formRegistro = document.getElementById('formRegistro');
if (formRegistro) {
  formRegistro.addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const equipo = document.getElementById('equipo').value.trim();
    const password = document.getElementById('passwordReg').value;
    const passwordConf = document.getElementById('passwordConf').value;
    const mensaje = document.getElementById('mensajeRegistro');

    // Limpiar mensaje previo
    mensaje.innerHTML = '';
    mensaje.className = 'mt-3'; // reset clases

    if (!nombre || !email || !equipo || !password || !passwordConf) {
      mensaje.innerHTML = '<div class="alert alert-danger" role="alert">Por favor, completa todos los campos.</div>';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      mensaje.innerHTML = '<div class="alert alert-danger" role="alert">Por favor, ingresa un correo electrónico válido.</div>';
      return;
    }

    if (password !== passwordConf) {
      mensaje.innerHTML = '<div class="alert alert-danger" role="alert">Las contraseñas no coinciden.</div>';
      return;
    }

    let usuarios = JSON.parse(sessionStorage.getItem('usuarios')) || [];

    if (usuarios.some(u => u.email === email)) {
      mensaje.innerHTML = '<div class="alert alert-danger" role="alert">El correo ya está registrado.</div>';
      return;
    }

    usuarios.push({ nombre, email, equipo, password });
    sessionStorage.setItem('usuarios', JSON.stringify(usuarios));

    mensaje.innerHTML = '<div class="alert alert-success" role="alert">Registro exitoso. Ahora puedes iniciar sesión.</div>';
    formRegistro.reset();
  });
}

const loginForm = document.getElementById('formLogin');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const usuarioInput = document.getElementById('usuario').value.trim().toLowerCase();
    const passwordInput = document.getElementById('password').value.trim();
    const mensaje = document.getElementById('mensajeLogin');

    mensaje.textContent = '';
    mensaje.classList.remove('text-danger');

    let usuarios = JSON.parse(sessionStorage.getItem('usuarios')) || [];

    const usuarioEncontrado = usuarios.find(u => 
      (u.email === usuarioInput || u.nombre.toLowerCase() === usuarioInput) && u.password === passwordInput
    );

    if (usuarioEncontrado) {
      const { password, ...datosUsuario } = usuarioEncontrado;
      sessionStorage.setItem('usuario', JSON.stringify(datosUsuario));
      window.location.href = 'perfil.html';
    } else {
      mensaje.textContent = 'Usuario o contraseña incorrectos';
      mensaje.classList.add('text-danger');
    }
  });
}

const menuNav = document.getElementById('menuNav');
if (menuNav) {
  const datosUsuarioStr = sessionStorage.getItem('usuario');
  if (datosUsuarioStr) {
    try {
      const datosUsuario = JSON.parse(datosUsuarioStr);
      if (!document.getElementById('miPerfilLink')) {
        const li = document.createElement('li');
        li.classList.add('nav-item');
        li.id = 'miPerfilLink';
        li.innerHTML = `<a class="nav-link" href="perfil.html">Mi Perfil (${datosUsuario.nombre})</a>`;
        menuNav.appendChild(li);
      }
    } catch (error) {
      console.error('Error al parsear datos de usuario:', error);
      sessionStorage.removeItem('usuario');
    }
  }
}

const nombreUsuario = document.getElementById('nombreUsuario');
if (nombreUsuario) {
  const datosUsuarioStr = sessionStorage.getItem('usuario');
  if (!datosUsuarioStr) {
    window.location.href = 'Pagina.html';
  } else {
    try {
      const datosUsuario = JSON.parse(datosUsuarioStr);
      document.getElementById('nombreUsuario').textContent = datosUsuario.nombre || '';
      document.getElementById('nombreUsuarioDatos').textContent = datosUsuario.nombre || '';
      const emailElem = document.getElementById('emailUsuario');
      if (emailElem) emailElem.textContent = datosUsuario.email || '';
      const equipoElem = document.getElementById('equipoUsuario');
      if (equipoElem) equipoElem.textContent = datosUsuario.equipo || '';
    } catch (error) {
      console.error('Error al parsear datos de usuario:', error);
      sessionStorage.removeItem('usuario');
      window.location.href = 'Pagina.html';
    }
  }

  const btnCerrarSesion = document.getElementById('btnCerrarSesion');
  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener('click', () => {
      sessionStorage.removeItem('usuario');
      window.location.href = 'Pagina.html';
    });
  }
}