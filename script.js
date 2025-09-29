document.addEventListener('DOMContentLoaded', () => {
    // Exemplo de interatividade: fechar os cards de "buscando emprego" e "contratando"
    const closeButtons = document.querySelectorAll('.close-btn');

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.closest('.section-card').style.display = 'none';
        });
    });

    // Você adicionaria mais JS para funcionalidades complexas do LinkedIn aqui,
    // como menus suspensos, validação de formulários, chamadas de API, etc.
});