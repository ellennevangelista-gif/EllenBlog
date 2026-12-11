
// Aguarda o carregamento do HTML
document.addEventListener('DOMContentLoaded', function () {

    // 1. Fecha os alerts após 10 segundos
    document.querySelectorAll('.alert-dismissible').forEach(alert => {
        if (window.bootstrap?.Alert) {
            setTimeout(() => {
                bootstrap.Alert.getOrCreateInstance(alert).close();
            }, 10000);
        }
    });

    // 2. Exibe o modal de login quando solicitado
    const showLoginModal = document.body.dataset.showLogin === 'true';
    const modalElement = document.getElementById('loginModal');

    if (showLoginModal && modalElement && window.bootstrap?.Modal) {
        const loginModal = new bootstrap.Modal(modalElement);
        loginModal.show();
    }

    // 3. Ajustes visuais no formulário de perfil
    const fileInput = document.getElementById('id_image');

    if (fileInput) {
        const container = fileInput.closest('.mb-3');

        if (container) {
            container.classList.add('text-center');

            const mainLabel = container.querySelector('label[for="id_image"]');

            if (mainLabel) {
                mainLabel.classList.add('d-block', 'fw-bold');
            }

            const currentLink = container.querySelector('a[href*="/media/"]');

            if (currentLink) {
                currentLink.remove();
            }

            const br = container.querySelector('br');

            if (br) {
                br.remove();
            }

            container.childNodes.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) {
                    const text = node.textContent.trim();

                    if (text.startsWith('Atualmente:') || text.startsWith('Modificar:')) {
                        node.textContent = '';
                    }
                }
            });

            const clearCheckbox = document.getElementById('image-clear_id');
            const clearLabel = container.querySelector('label[for="image-clear_id"]');

            if (clearCheckbox && clearLabel) {
                const checkWrapper = document.createElement('div');

                checkWrapper.className = 'd-inline-flex align-items-center justify-content-center gap-2 mb-3';

                clearCheckbox.classList.add('form-check-input', 'mt-0');
                clearLabel.classList.add('form-check-label');

                container.insertBefore(checkWrapper, fileInput);
                checkWrapper.appendChild(clearCheckbox);
                checkWrapper.appendChild(clearLabel);
            }
        }
    }

    // 4. Inicializa os popovers do Bootstrap
    if (window.bootstrap?.Popover) {
        document.querySelectorAll('[data-bs-toggle="popover"]').forEach(element => {
            bootstrap.Popover.getOrCreateInstance(element);
        });
    }

});
