/* ===== Menu Hamburguer ===== */
const hamburger = document.querySelector(".hamburger");
const navBar = document.querySelector(".nav-bar");

if (hamburger && navBar) {
    hamburger.addEventListener('click', () => {
        navBar.classList.toggle("active");
    });
}

/* ===== Efeito de Opacidade ao Scroll ===== */
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const welcomeTextEl = document.getElementById('welcome-text');
    const studentsText = document.getElementById('students-text');

    if (welcomeTextEl) {
        let opacity = 1 - scrollPosition / 500;
        welcomeTextEl.style.opacity = Math.max(opacity, 0);
    }
    if (studentsText) {
        let opacityStudents = 1 - (scrollPosition - 100) / 500;
        studentsText.style.opacity = Math.max(opacityStudents, 0);
    }
});

/* ===== Gerenciamento de Login ===== */
document.addEventListener('DOMContentLoaded', () => {
    const loginContainer = document.querySelector('.login-container');
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (usuarioLogado) {
        // Substitui o botão Login por ícone + nome do usuário
        loginContainer.innerHTML = `
            <div class="user-info">
                <i class="fas fa-user-circle"></i>
                <span class="username">${usuarioLogado.nome}</span>
                <div class="dropdown">
                    <button class="dropdown-btn">▼</button>
                    <div class="dropdown-content">
                        <button id="logout">Sair</button>
                    </div>
                </div>
            </div>
        `;

        // Evento de logout
        const logoutBtn = document.getElementById('logout');
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('usuarioLogado');
            window.location.reload();
        });

        // Toggle do dropdown
        const dropdownBtn = loginContainer.querySelector('.dropdown-btn');
        const dropdownContent = loginContainer.querySelector('.dropdown-content');
        const userInfo = loginContainer.querySelector('.user-info');
        
        userInfo.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownContent.classList.toggle('show');
        });

        // Fecha dropdown ao clicar fora
        document.addEventListener('click', (e) => {
            if (!loginContainer.contains(e.target)) {
                dropdownContent.classList.remove('show');
            }
        });
    }
});