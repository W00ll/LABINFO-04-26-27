//ficheiro de script
(() => {
    'use strict';

    const form = document.getElementById('formContacto');

    // Validação ao submeter
    form.addEventListener('submit', (event) => {
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }
        form.classList.add('was-validated');
    });

    // Ao cancelar (reset), remove os estados de validação
    form.addEventListener('reset', () => {
        form.classList.remove('was-validated');
    });
})();