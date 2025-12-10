const apiBase = '/api/materias';

const form = document.getElementById('materia-form');
const nomeInput = document.getElementById('nome');
const materiasTableBody = document.querySelector('#materias-table tbody');
const messageDiv = document.getElementById('message');
const materiaIdInput = document.getElementById('materia-id');
const formTitle = document.getElementById('form-title');
const cancelBtn = document.getElementById('cancel-btn');
const searchInput = document.getElementById('search');
const loadingDiv = document.getElementById('loading');
const saveBtn = document.getElementById('save-btn');

let editingId = null;
let materiasCache = [];
let isLoading = false;

function setLoading(v) {
  isLoading = !!v;
  if (isLoading) {
    loadingDiv.classList.remove('hidden');
    loadingDiv.setAttribute('aria-hidden', 'false');
    saveBtn.disabled = true;
  } else {
    loadingDiv.classList.add('hidden');
    loadingDiv.setAttribute('aria-hidden', 'true');
    saveBtn.disabled = false;
  }
}

function showMessage(msg, isError = false) {
  messageDiv.textContent = msg;
  messageDiv.className = isError ? 'message error' : 'message success';
  setTimeout(() => { messageDiv.textContent = ''; messageDiv.className = 'message'; }, 3500);
}

async function fetchMaterias() {
  setLoading(true);
  try {
    const res = await fetch(apiBase);
    const data = await res.json();
    materiasCache = Array.isArray(data) ? data : [];
    renderMaterias(materiasCache);
  } catch (err) {
    showMessage('Erro ao carregar matérias', true);
  } finally {
    setLoading(false);
  }
}

function renderMaterias(materias) {
  const q = (searchInput.value || '').toLowerCase().trim();
  const filtered = q ? materias.filter(m => (m.nome || '').toLowerCase().includes(q)) : materias;
  materiasTableBody.innerHTML = '';
  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td colspan="3" class="empty">Nenhuma matéria encontrada</td>';
    materiasTableBody.appendChild(tr);
    return;
  }
  filtered.forEach(m => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.id}</td>
      <td>${escapeHtml(m.nome)}</td>
      <td>
        <button class="edit" data-id="${m.id}">Editar</button>
        <button class="delete" data-id="${m.id}">Excluir</button>
      </td>
    `;
    materiasTableBody.appendChild(tr);
  });

  document.querySelectorAll('button.edit').forEach(b => b.addEventListener('click', onEdit));
  document.querySelectorAll('button.delete').forEach(b => b.addEventListener('click', onDelete));
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}

async function onEdit(e) {
  const id = e.target.dataset.id;
  setLoading(true);
  try {
    const res = await fetch(`${apiBase}/${id}`);
    if (!res.ok) throw new Error('Não encontrada');
    const materia = await res.json();
    nomeInput.value = materia.nome || '';
    materiaIdInput.value = materia.id;
    editingId = materia.id;
    formTitle.textContent = 'Editar Matéria';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    showMessage('Erro ao carregar matéria', true);
  } finally {
    setLoading(false);
  }
}

async function onDelete(e) {
  const id = e.target.dataset.id;
  if (!confirm('Confirma exclusão da matéria?')) return;
  setLoading(true);
  try {
    const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (res.status === 204) {
      showMessage('Matéria excluída');
      await fetchMaterias();
    } else {
      const err = await res.json();
      showMessage(err.message || 'Erro ao excluir', true);
    }
  } catch (err) {
    showMessage('Erro ao excluir matéria', true);
  } finally {
    setLoading(false);
  }
}

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const nome = nomeInput.value.trim();
  if (!nome) return showMessage('Nome é obrigatório', true);

  const payload = { nome };

  setLoading(true);
  try {
    if (editingId) {
      const res = await fetch(`${apiBase}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Erro ao atualizar');
      }
      showMessage('Matéria atualizada');
    } else {
      const res = await fetch(apiBase, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Erro ao criar');
      }
      showMessage('Matéria criada');
    }
    resetForm();
    await fetchMaterias();
  } catch (err) {
    showMessage(err.message || 'Erro na operação', true);
  } finally {
    setLoading(false);
  }
});

cancelBtn.addEventListener('click', () => {
  resetForm();
});

searchInput.addEventListener('input', () => renderMaterias(materiasCache));

function resetForm() {
  form.reset();
  editingId = null;
  materiaIdInput.value = '';
  formTitle.textContent = 'Adicionar Matéria';
}

fetchMaterias();
