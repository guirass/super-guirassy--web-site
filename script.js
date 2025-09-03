document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Handle CV download button (example - replace with actual CV link)
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            alert('Le téléchargement de votre CV commencera bientôt !');
            // In a real application, you would link to your CV file like this:
            // window.open('votre-cv.pdf', '_blank');
        });
    }

    // Handle contact form submission (basic example without backend)
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            formMessage.style.display = 'none';
            formMessage.classList.remove('success', 'error');

            const formData = new FormData(contactForm);
            const name = formData.get('nom');
            const email = formData.get('email');
            const message = formData.get('message');

            // Basic client-side validation
            if (!name || !email || !message) {
                formMessage.textContent = 'Veuillez remplir tous les champs du formulaire.';
                formMessage.classList.add('error');
                formMessage.style.display = 'block';
                return;
            }

            // Simulate form submission (replace with actual backend call)
            try {
                // In a real application, you'd send this data to a server using fetch() or XMLHttpRequest
                // Example:
                // const response = await fetch('/api/contact', {
                //     method: 'POST',
                //     headers: {
                //         'Content-Type': 'application/json'
                //     },
                //     body: JSON.stringify({ name, email, message })
                // });

                // const result = await response.json();

                // For this example, we just simulate success after a delay
                await new Promise(resolve => setTimeout(resolve, 1500));

                formMessage.textContent = 'Votre message a été envoyé avec succès ! Je vous répondrai bientôt.';
                formMessage.classList.add('success');
                formMessage.style.display = 'block';
                contactForm.reset(); // Clear the form
            } catch (error) {
                formMessage.textContent = 'Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer.';
                formMessage.classList.add('error');
                formMessage.style.display = 'block';
                console.error('Erreur lors de l\'envoi du formulaire:', error);
            }
        });
    }
});