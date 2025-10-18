(function () {
  if (localStorage.getItem('loggedIn') !== 'true') {
    window.location.href = 'login.html';
    return;
  }

  const LS_KEY = 'users';
  const tbody = document.getElementById('userTableBody');
  const form  = document.getElementById('userForm');
  const nameI = document.getElementById('name');
  const emailI= document.getElementById('email');
  const roleI = document.getElementById('role');
  const cancelBtn = document.getElementById('cancelEdit');
  const logoutBtn = document.getElementById('logoutBtn');
  const resetBtn  = document.getElementById('resetBtn');
  const saveBtn = document.getElementById('saveBtn');

  let editIndex = null; 

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
    catch { return []; }
  }

  function saveUsers(list) {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
  }

  function render() {
    const users = loadUsers();
    tbody.innerHTML = '';
    users.forEach((u, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${escapeHtml(u.name)}</td>
        <td>${escapeHtml(u.email)}</td>
        <td>${escapeHtml(u.role)}</td>
        <td class="actions">
          <button class="btn" data-edit="${idx}" type="button">Sửa</button>
          <button class="btn secondary" data-del="${idx}" type="button">Xóa</button>
        </td>`;
      tbody.appendChild(tr);
    });
  }


  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name  = nameI.value.trim();
    const email = emailI.value.trim();
    const role  = roleI.value;

    if (!name || !email) return;

    const users = loadUsers();

    if (editIndex === null) {
      users.push({ name, email, role });
    } else {
      users[editIndex] = { name, email, role };
    }

    saveUsers(users);
    render();
    form.reset();
    editIndex = null;
    cancelBtn.style.display = 'none';
    saveBtn.textContent = 'Lưu';
  });


  tbody.addEventListener('click', function (e) {
    const editBtn = e.target.closest('button[data-edit]');
    const delBtn  = e.target.closest('button[data-del]');
    const users = loadUsers();

    if (editBtn) {
      const idx = Number(editBtn.getAttribute('data-edit'));
      const u = users[idx];
      nameI.value = u.name;
      emailI.value = u.email;
      roleI.value = u.role;
      editIndex = idx;
      cancelBtn.style.display = 'inline-block';
      saveBtn.textContent = 'Cập nhật';
    }

    if (delBtn) {
      const idx = Number(delBtn.getAttribute('data-del'));
      if (confirm('Xóa người dùng này?')) {
        users.splice(idx, 1);
        saveUsers(users);
        render();
      }
    }
  });


  cancelBtn.addEventListener('click', () => {
    form.reset();
    editIndex = null;
    cancelBtn.style.display = 'none';
    saveBtn.textContent = 'Lưu';
  });


  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedIn');
    window.location.href = 'login.html';
  });


  resetBtn.addEventListener('click', () => {
    if (confirm('Xóa toàn bộ người dùng demo và tải lại?')) {
      localStorage.removeItem('users');
      location.reload();
    }
  });


  render();
})();
