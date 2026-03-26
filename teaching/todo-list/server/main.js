const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let users = []; 
let tasks = []; 

// CADASTRO
app.post('/auth/signup', (req, res) => {
    const { name, email, password } = req.body;
    users.push({ name, email, password });
    res.status(201).json({ message: "Conta criada!" });
});

// LOGIN
app.post('/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        res.json({ message: "Entrou!" });
    } else {
        res.status(401).json({ error: "Dados inválidos" });
    }
});

// TAREFAS
app.get('/tasks', (req, res) => res.json({ tasks }));

app.post('/tasks', (req, res) => {
    const newTask = { 
        id: Date.now().toString(), 
        title: req.body.title, 
        desc: req.body.desc || "" 
    };
    tasks.push(newTask);
    res.json(newTask);
});

// NOVA ROTA: EDITAR TAREFA
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title, desc } = req.body;
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.title = title;
        task.desc = desc;
        res.json(task);
    } else {
        res.status(404).send();
    }
});

app.delete('/tasks/:id', (req, res) => {
    tasks = tasks.filter(t => t.id !== req.params.id);
    res.send();
});

app.listen(8000, '0.0.0.0', () => console.log("✅ Servidor pronto na porta 8000!"));