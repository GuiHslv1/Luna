
// Chave única utilizada no Local Storage
const ADMIN_STORAGE_KEY = "luna_admin_users";

// Elementos HTML
const adminForm = document.querySelector("#adminForm");
const adminName = document.querySelector("#adminName");
const adminEmail = document.querySelector("#adminEmail");
const adminUserList = document.querySelector("#adminUserList");
const searchInput = document.querySelector("#searchInput");
const deleteAllButton = document.querySelector("#deleteAllButton");
const emptyMessage = document.querySelector("#emptyMessage");

// Recupera os usuários armazenados
function getAdminUsers() {
    return JSON.parse(
        localStorage.getItem(ADMIN_STORAGE_KEY)
    ) || [];
}

// Salva os usuários no Local Storage
function saveAdminUsers(users) {
    localStorage.setItem(
        ADMIN_STORAGE_KEY,
        JSON.stringify(users)
    );
}

// Cadastra um usuário
adminForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = adminName.value.trim();
    const email = adminEmail.value.trim().toLowerCase();

    if (!name || !email) {
        alert("Preencha todos os campos.");
        return;
    }

    const users = getAdminUsers();

    // Verifica se o e-mail já existe
    const emailExists = users.some(user =>
        user.email.toLowerCase() === email
    );

    if (emailExists) {
        alert("Este e-mail já está cadastrado.");
        return;
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        date: new Date().toLocaleString("pt-BR")
    };

    users.push(newUser);

    saveAdminUsers(users);

    adminForm.reset();

    searchInput.value = "";

    renderUsers();

    alert("Usuário cadastrado com sucesso!");
});

// Exibe os usuários na lista
function renderUsers() {
    const users = getAdminUsers();

    const search = searchInput.value.trim().toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search)
    );

    adminUserList.innerHTML = "";

    emptyMessage.style.display =
        filteredUsers.length === 0 ? "block" : "none";

    if (filteredUsers.length === 0) {
        emptyMessage.textContent = users.length === 0
            ? "Nenhum usuário cadastrado."
            : "Nenhum usuário encontrado.";
    }

    filteredUsers.forEach(user => {
        const item = document.createElement("li");
        item.className = "admin-user-item";

        const info = document.createElement("div");
        info.className = "admin-user-info";

        const name = document.createElement("h3");
        name.textContent = user.name;

        const email = document.createElement("p");
        email.textContent = user.email;

        const date = document.createElement("small");
        date.textContent = "Data de cadastro: " + user.date;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-user-button";
        deleteButton.textContent = "Excluir";
        deleteButton.dataset.id = user.id;

        info.appendChild(name);
        info.appendChild(email);
        info.appendChild(date);

        item.appendChild(info);
        item.appendChild(deleteButton);

        adminUserList.appendChild(item);
    });
}

// Exclui um usuário individualmente
adminUserList.addEventListener("click", function(event) {
    const button = event.target.closest(".delete-user-button");

    if (!button) return;

    const userId = Number(button.dataset.id);

    const confirmation = confirm(
        "Deseja realmente excluir este usuário?"
    );

    if (!confirmation) return;

    const users = getAdminUsers();

    const updatedUsers = users.filter(user =>
        user.id !== userId
    );

    saveAdminUsers(updatedUsers);

    renderUsers();
});

// Exclui todos os usuários
deleteAllButton.addEventListener("click", function() {
    const users = getAdminUsers();

    if (users.length === 0) {
        alert("Não existem usuários para excluir.");
        return;
    }

    const confirmation = confirm(
        "Deseja realmente excluir todos os usuários?"
    );

    if (!confirmation) return;

    saveAdminUsers([]);

    renderUsers();

    alert("Todos os usuários foram excluídos.");
});

// Pesquisa usuários por nome ou e-mail
searchInput.addEventListener("input", function() {
    renderUsers();
});

// Limpa os campos do formulário
adminForm.addEventListener("reset", function() {
    setTimeout(renderUsers, 0);
});

// Carrega a lista ao abrir a página
renderUsers();
