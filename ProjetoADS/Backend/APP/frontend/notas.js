const apiBase = '/api/notas';

const form = document.getElementById('nota-form');
const alunoIdInput = document.getElementById('aluno_id');
const materiaIdInput = document.getElementById('materia_id');
const bimestreInput = document.getElementById('bimestre');
const notaInput = document.getElementById('nota');
const notasTableBody = document.querySelector('#notas-table tbody');
const messageDiv = document.getElementById('message');
const notaIdInput = document.getElementById('nota-id');
const formTitle = document.getElementById('form-title');
const cancelBtn = document.getElementById('cancel-btn');
const searchInput = document.getElementById('search');
const loadingDiv = document.getElementById('loading');
const saveBtn = document.getElementById('save-btn');

let editingId = null;
let notasCache = [];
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

async function fetchNotas() {
  setLoading(true);
  try {
    const res = await fetch(apiBase);
    const data = await res.json();
    notasCache = Array.isArray(data) ? data : [];
    renderNotas(notasCache);
  } catch (err) {
    showMessage('Erro ao carregar notas', true);
  } finally {
    setLoading(false);
  }
}

function renderNotas(notas) {
  const q = (searchInput.value || '').toLowerCase().trim();
  const filtered = q ? notas.filter(n => 
    String(n.aluno_id).includes(q) || String(n.materia_id).includes(q)
  ) : notas;
  notasTableBody.innerHTML = '';
  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td colspan="6" class="empty">Nenhuma nota encontrada</td>';
    notasTableBody.appendChild(tr);
    return;
  }
  filtered.forEach(n => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${n.id}</td>
      <td>${n.aluno_id}</td>
      <td>${n.materia_id}</td>
      <td>${n.bimestre}</td>
      <td>${parseFloat(n.nota).toFixed(2)}</td>
      <td>
        <button class="edit" data-id="${n.id}">Editar</button>
        <button class="delete" data-id="${n.id}">Excluir</button>
      </td>
    `;
    notasTableBody.appendChild(tr);
  });

  document.querySelectorAll('button.edit').forEach(b => b.addEventListener('click', onEdit));
  document.querySelectorAll('button.delete').forEach(b => b.addEventListener('click', onDelete));
}

async function onEdit(e) {
  const id = e.target.dataset.id;
  setLoading(true);
  try {
    const res = await fetch(`${apiBase}/${id}`);
    if (!res.ok) throw new Error('Não encontrada');
    const nota = await res.json();
    alunoIdInput.value = nota.aluno_id || '';
    materiaIdInput.value = nota.materia_id || '';
    bimestreInput.value = nota.bimestre || '';
    notaInput.value = nota.nota || '';
    notaIdInput.value = nota.id;
    editingId = nota.id;
    formTitle.textContent = 'Editar Nota';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    showMessage('Erro ao carregar nota', true);
  } finally {
    setLoading(false);
  }
}

async function onDelete(e) {
  const id = e.target.dataset.id;
  if (!confirm('Confirma exclusão da nota?')) return;
  setLoading(true);
  try {
    const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (res.status === 204) {
      showMessage('Nota excluída');
      await fetchNotas();
    } else {
      const err = await res.json();
      showMessage(err.message || 'Erro ao excluir', true);
    }
  } catch (err) {
    showMessage('Erro ao excluir nota', true);
  } finally {
    setLoading(false);
  }
}

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const aluno_id = parseInt(alunoIdInput.value);
  const materia_id = parseInt(materiaIdInput.value);
  const bimestre = parseInt(bimestreInput.value);
  const nota = parseFloat(notaInput.value);
  
  if (!aluno_id || !materia_id || !bimestre || nota === '') return showMessage('Todos os campos são obrigatórios', true);
  if (nota < 0 || nota > 10) return showMessage('Nota deve estar entre 0 e 10', true);
  if (bimestre < 1 || bimestre > 4) return showMessage('Bimestre deve estar entre 1 e 4', true);

  const payload = { aluno_id, materia_id, bimestre, nota };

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
      showMessage('Nota atualizada');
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
      showMessage('Nota criada');
    }
    resetForm();
    await fetchNotas();
  } catch (err) {
    showMessage(err.message || 'Erro na operação', true);
  } finally {
    setLoading(false);
  }
});

cancelBtn.addEventListener('click', () => {
  resetForm();
});

searchInput.addEventListener('input', () => renderNotas(notasCache));

function resetForm() {
  form.reset();
  editingId = null;
  notaIdInput.value = '';
  formTitle.textContent = 'Adicionar Nota';
}

fetchNotas();
