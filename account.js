document.addEventListener('DOMContentLoaded', () => {
    const accountForm = document.getElementById('accountForm');
  
    accountForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // You can handle form submission here
      // For demonstration, I'll just log the form data
      const formData = new FormData(accountForm);
      for (const [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
      }
      // You can send this formData to your backend for processing
      // For example, using fetch() or XMLHttpRequest
    });
  });
  