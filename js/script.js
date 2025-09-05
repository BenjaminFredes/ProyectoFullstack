function mostrarMensaje(elemento, mensaje, tipo = 'danger') {
  elemento.innerHTML = `<div class="alert alert-${tipo}" role="alert">${mensaje}</div>`;
  elemento.className = 'mt-3';
}

function validarPassword(password) {
  const minLength = 6;
  const regex = /^(?=.*[A-Za-z])(?=.*\d).+$/;   
  if (password.length < minLength) return false;
  if (!regex.test(password)) return false;
  return true;
}

const formRegistro = document.getElementById('formRegistro');
if (formRegistro) {
  formRegistro.addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const equipo = document.getElementById('equipo').value;
    const password = document.getElementById('passwordReg').value;
    const passwordConf = document.getElementById('passwordConf').value;
    const mensaje = document.getElementById('mensajeRegistro');

    mensaje.innerHTML = '';

    if (!nombre || !email || !equipo || !password || !passwordConf) {
      mostrarMensaje(mensaje, 'Por favor, completa todos los campos.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      mostrarMensaje(mensaje, 'Por favor, ingresa un correo electrónico válido.');
      return;
    }

    if (password !== passwordConf) {
      mostrarMensaje(mensaje, 'Las contraseñas no coinciden.');
      return;
    }

    if (!validarPassword(password)) {
      mostrarMensaje(mensaje, 'La contraseña debe tener al menos 6 caracteres y contener letras y números.');
      return;
    }

    let usuarios = [];
    try {
      usuarios = JSON.parse(sessionStorage.getItem('usuarios')) || [];
    } catch (error) {
      usuarios = [];
    }

    if (usuarios.some(u => u.email === email)) {
      mostrarMensaje(mensaje, 'El correo ya está registrado.');
      return;
    }

    usuarios.push({ nombre, email, equipo, password });
    sessionStorage.setItem('usuarios', JSON.stringify(usuarios));

    formRegistro.reset();
    const nombreUsuario = nombre;
    const confirmar = confirm(`¡Bienvenido, ${nombreUsuario}! Gracias por registrarte. ¿Quieres iniciar sesión ahora?`);
    if (confirmar) {
      window.location.href = 'Pagina.html'; // Página de inicio de sesión
    } else {
      mostrarMensaje(mensaje, 'Registro exitoso. Ahora puedes iniciar sesión.', 'success');
    }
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

    let usuarios = [];
    try {
      usuarios = JSON.parse(sessionStorage.getItem('usuarios')) || [];
    } catch (error) {
      usuarios = [];
    }

    const usuarioEncontrado = usuarios.find(u =>
      (u.email === usuarioInput || u.nombre.toLowerCase() === usuarioInput) && u.password === passwordInput
    );

    if (usuarioEncontrado) {
      const { password, ...datosUsuario } = usuarioEncontrado;
      sessionStorage.setItem('usuario', JSON.stringify(datosUsuario));
      window.location.href = 'Perfil.html';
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
        li.innerHTML = `<a class="nav-link" href="Perfil.html" aria-current="page">Mi Perfil (${datosUsuario.nombre})</a>`;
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