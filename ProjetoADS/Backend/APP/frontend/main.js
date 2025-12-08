const apiBase = '/api/alunos';

const form = document.getElementById('aluno-form');
const nomeInput = document.getElementById('nome');
const dataInput = document.getElementById('data_nascimento');
const turmaInput = document.getElementById('turma_id');
const alunosTableBody = document.querySelector('#alunos-table tbody');
const messageDiv = document.getElementById('message');
const alunoIdInput = document.getElementById('aluno-id');
const formTitle = document.getElementById('form-title');
const cancelBtn = document.getElementById('cancel-btn');
const searchInput = document.getElementById('search');
const loadingDiv = document.getElementById('loading');
const saveBtn = document.getElementById('save-btn');

let editingId = null;
let alunosCache = [];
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

async function fetchAlunos() {
  setLoading(true);
  try {
    const res = await fetch(apiBase);
    const data = await res.json();
    alunosCache = Array.isArray(data) ? data : [];
    renderAlunos(alunosCache);
  } catch (err) {
    showMessage('Erro ao carregar alunos', true);
  } finally {
    setLoading(false);
  }
}

function renderAlunos(alunos) {
  const q = (searchInput.value || '').toLowerCase().trim();
  const filtered = q ? alunos.filter(a => (a.nome || '').toLowerCase().includes(q)) : alunos;
  alunosTableBody.innerHTML = '';
  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td colspan="5" class="empty">Nenhum aluno encontrado</td>';
    alunosTableBody.appendChild(tr);
    return;
  }
  filtered.forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${a.id}</td>
      <td>${escapeHtml(a.nome)}</td>
      <td>${formatDateDisplay(a.data_nascimento)}</td>
      <td>${a.turma_id ?? ''}</td>
      <td>
        <button class="edit" data-id="${a.id}">Editar</button>
        <button class="delete" data-id="${a.id}">Excluir</button>
      </td>
    `;
    alunosTableBody.appendChild(tr);
  });

  // attach handlers
  document.querySelectorAll('button.edit').forEach(b => b.addEventListener('click', onEdit));
  document.querySelectorAll('button.delete').forEach(b => b.addEventListener('click', onDelete));
}

function formatDateDisplay(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy}`;
}

function formatDateInput(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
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
    if (!res.ok) throw new Error('Não encontrado');
    const aluno = await res.json();
    nomeInput.value = aluno.nome || '';
    dataInput.value = formatDateInput(aluno.data_nascimento) || '';
    turmaInput.value = aluno.turma_id ?? '';
    alunoIdInput.value = aluno.id;
    editingId = aluno.id;
    formTitle.textContent = 'Editar Aluno';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    showMessage('Erro ao carregar aluno', true);
  } finally {
    setLoading(false);
  }
}

async function onDelete(e) {
  const id = e.target.dataset.id;
  if (!confirm('Confirma exclusão do aluno?')) return;
  setLoading(true);
  try {
    const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (res.status === 204) {
      showMessage('Aluno excluído');
      await fetchAlunos();
    } else {
      const err = await res.json();
      showMessage(err.message || 'Erro ao excluir', true);
    }
  } catch (err) {
    showMessage('Erro ao excluir aluno', true);
  } finally {
    setLoading(false);
  }
}

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const nome = nomeInput.value.trim();
  const data_nascimento = dataInput.value;
  if (!nome) return showMessage('Nome é obrigatório', true);
  if (!data_nascimento) return showMessage('Data de nascimento é obrigatória', true);

  const payload = {
    nome,
    data_nascimento,
    turma_id: turmaInput.value ? Number(turmaInput.value) : null,
  };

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
      showMessage('Aluno atualizado');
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
      showMessage('Aluno criado');
    }
    resetForm();
    await fetchAlunos();
  } catch (err) {
    showMessage(err.message || 'Erro na operação', true);
  } finally {
    setLoading(false);
  }
});

cancelBtn.addEventListener('click', () => {
  resetForm();
});

searchInput.addEventListener('input', () => renderAlunos(alunosCache));

function resetForm() {
  form.reset();
  editingId = null;
  alunoIdInput.value = '';
  formTitle.textContent = 'Adicionar Aluno';
}

// Inicializa
fetchAlunos();
