document.getElementById('accountabilityForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const outputDiv = document.getElementById('output');
    outputDiv.textContent = 'Generating...';

    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        outputDiv.textContent = result.accountabilityText;
    } catch (error) {
        outputDiv.textContent = 'Error: ' + error.message;
    }
});
