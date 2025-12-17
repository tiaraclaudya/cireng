document.getElementById('getDataBtn').addEventListener('click', async () => {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        
        document.getElementById('dataContainer').innerHTML = `
            <p><strong>Pesan:</strong> ${data.message}</p>
            <p><strong>Waktu:</strong> ${new Date(data.timestamp).toLocaleString()}</p>
        `;
    } catch (error) {
        console.error('Error:', error);
    }
});