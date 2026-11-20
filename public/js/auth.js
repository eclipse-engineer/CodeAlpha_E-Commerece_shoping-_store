const form = document.getElementById('auth-form');
const isRegister = document.getElementById('name') !== null;

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const body = {
    email: document.getElementById('email').value,
    password: document.getElementById('password').value,
  };
  if (isRegister) {
    body.name = document.getElementById('name').value;
  }

  try {
    const data = await api(isRegister ? '/auth/register' : '/auth/login', 'POST', body);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    window.location.href = 'index.html';
  } catch (err) {
    showMessage('msg', err.message, 'error');
  }
});