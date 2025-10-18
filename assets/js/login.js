(function () {
  const goAdmin = () => {
    try { window.location.assign('admin.html'); return; } catch {}
    try { window.location.href = 'admin.html'; return; } catch {}
    setTimeout(() => { try { window.location.replace('admin.html'); } catch {} }, 0);
  };

  try {
    if (localStorage.getItem('loggedIn') === 'true') {
      goAdmin();
      return;
    }
  } catch {}

  const form = document.getElementById('loginForm');
  const errEl = document.getElementById('error');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const pass  = document.getElementById('password').value;

    const ok = (email === 'admin@example.com' && pass === '123456');

    if (ok) {
      try {
        localStorage.setItem('loggedIn', 'true');


        const SEED_VERSION = '2';
        const currentVer = localStorage.getItem('usersSeedVersion');
        const needSeed = !localStorage.getItem('users') || currentVer !== SEED_VERSION;

        if (needSeed) {
          localStorage.setItem('users', JSON.stringify([
            { name: 'Nguyễn Tùng Lâm', email: 'lamnguyen@gmail.com', role: 'User' },
            { name: 'Lam Tung', email: 'lam@email.com', role: 'User' }
          ]));
          localStorage.setItem('usersSeedVersion', SEED_VERSION);
        }
      } catch {}

      goAdmin();
    } else {
      errEl.textContent = 'Email hoặc mật khẩu không đúng.';
      errEl.style.display = 'block';
    }
  });
})();
