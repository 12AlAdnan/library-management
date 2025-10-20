const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');
const guestButton = document.getElementById('guestButton');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const role = document.getElementById('role').value;

  if (username && password) {
    message.textContent = `✅ Welcome ${role.charAt(0).toUpperCase() + role.slice(1)}: ${username}`;
    message.classList.remove('text-red-400');
    message.classList.add('text-green-400');
  } else {
    message.textContent = '⚠️ Please enter both username and password!';
    message.classList.remove('text-green-400');
    message.classList.add('text-red-400');
  }
});

guestButton.addEventListener('click', () => {
  message.textContent = '👤 You are logged in as a Guest!';
  message.classList.remove('text-red-400');
  message.classList.add('text-green-400');
});

togglePassword.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);
  togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

 const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });