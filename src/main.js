// Form HTML5 yerleşik doğrulama (validation) mekanizmasını kullanıyor.
// LAB-2 & 3 föyünde JavaScript ile doğrulamanın sonraki LAB'a bırakıldığı, 
// şimdilik form hazırlığı yapıldığı belirtilmiştir.
// Gelecekte eklenecek JS kodları için entry point.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');

    if (form) {
        form.addEventListener('submit', (e) => {
            // Custom validation logic would go here
            // For now we just prevent default for demonstration
            e.preventDefault();

            const isValid = form.checkValidity();

            if (isValid) {
                alert("Form başarılı bir şekilde gönderildi! (Simülasyon)");
                form.reset();
            } else {
                // Find the first invalid element and focus it
                for (const element of form.elements) {
                    if (!element.checkValidity()) {
                        element.focus();

                        // Show custom error to the designated aria-describedby element
                        const errorId = element.getAttribute('aria-describedby');
                        if (errorId) {
                            const errorEl = document.getElementById(errorId);
                            if (errorEl) {
                                errorEl.textContent = element.validationMessage;
                                // Auto hide the message after user inputs
                                element.addEventListener('input', function handler() {
                                    errorEl.textContent = '';
                                    element.removeEventListener('input', handler);
                                });
                            }
                        }
                        break;
                    }
                }
            }
        });
    }
});
