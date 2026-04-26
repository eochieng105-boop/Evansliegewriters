const form = document.getElementById('contact-form');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(form);

    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            alert('Thank you for your submission!');
            form.reset();
        } else {
            alert('There was a problem with your submission. Please try again.');
        }
    })
    .catch(error => {
        alert('There was a problem with your submission. Please try again.');
    });
});