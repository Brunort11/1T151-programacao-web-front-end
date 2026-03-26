const API_URL = "https://improved-sniffle-q7v67wj54rqxh4jr5-8000.app.github.dev"; 

async function register(e) {
    if(e) e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    try {
        const r = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ name, email, password })
        });
        if(r.ok) {
            alert("Conta criada com sucesso!");
            window.location.href = "login.html";
        }
    } catch (err) {
        alert("Erro de conexão com o servidor.");
    }
}

async function login(e) {
    if(e) e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    try {
        const r = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ email, password })
        });
        if(r.ok) window.location.href = "tasks.html";
        else alert("Dados incorretos.");
    } catch (err) {
        alert("Erro de conexão.");
    }
}

async function saveTask(e) {
    if(e) e.preventDefault(); 
    const titleInput = document.getElementById('taskTitle');
    const descInput = document.getElementById('taskDesc');
    const r = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ title: titleInput.value, desc: descInput.value })
    });
    if(r.ok) {
        titleInput.value = '';
        descInput.value = '';
        loadTasks();
    }
}

// FUNÇÃO CARREGAR (ATUALIZADA COM BOTÃO EDITAR)
async function loadTasks() {
    const list = document.getElementById('tasksList');
    if (!list) return;
    try {
        const r = await fetch(`${API_URL}/tasks`);
        const data = await r.json();
        list.innerHTML = data.tasks.map(t => `
            <div class="card" style="color:black; margin-bottom:15px; padding:15px; background:white; display:flex; justify-content:space-between; align-items:center; border-left: 5px solid #6366f1;">
                <div style="flex: 1; text-align: left;">
                    <h3 style="margin:0;">${t.title}</h3>
                    <p style="color:#666; margin:5px 0 0 0;">${t.desc || 'Sem descrição'}</p>
                </div>
                <div style="display:flex; gap:10px;">
                    <button onclick="editTask('${t.id}', '${t.title}', '${t.desc}')" style="background:#f39c12; color:white; border:none; padding:8px 12px; border-radius:4px; cursor:pointer; width:auto;">Editar</button>
                    <button onclick="deleteTask('${t.id}')" style="background:#ef4444; color:white; border:none; padding:8px 12px; border-radius:4px; cursor:pointer; width:auto;">Excluir</button>
                </div>
            </div>
        `).join('');
    } catch (err) { console.error(err); }
}

// NOVA FUNÇÃO: EDITAR
async function editTask(id, oldTitle, oldDesc) {
    const newTitle = prompt("Novo título:", oldTitle);
    const newDesc = prompt("Nova descrição:", oldDesc);

    if (newTitle !== null) {
        await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle, desc: newDesc })
        });
        loadTasks();
    }
}

async function deleteTask(id) {
    if(confirm("Deseja excluir?")) {
        await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
        loadTasks();
    }
}

function checkPass() {
    const p = document.getElementById('regPassword').value;
    const r1 = p.length >= 8;
    const r2 = /[A-Z]/.test(p);
    const r3 = /[0-9]/.test(p);
    if(document.getElementById('l1')) {
        document.getElementById('l1').style.color = r1 ? "#10b981" : "#ef4444";
        document.getElementById('l2').style.color = r2 ? "#10b981" : "#ef4444";
        document.getElementById('l3').style.color = r3 ? "#10b981" : "#ef4444";
    }
}

window.onload = loadTasks;