// Fetch and display documents from the endpoint
async function loadDocuments() {
    try {
        const response = await fetch('/documents');
        const documents = await response.json();
        
        const container = document.getElementById('documents-container');
        container.innerHTML = '';
        
        documents.forEach(docObj => {
            // Each docObj is a single-key dictionary like {"doc1": "content"}
            const docId = Object.keys(docObj)[0];
            const docContent = docObj[docId];
            
            const docCard = document.createElement('div');
            docCard.className = 'document-card';
            docCard.innerHTML = `
                <div class="doc-id">${docId}</div>
                <div class="doc-content">${docContent}</div>
            `;
            
            container.appendChild(docCard);
        });
    } catch (error) {
        const container = document.getElementById('documents-container');
        container.innerHTML = `<div class="error">Failed to load documents: ${error.message}</div>`;
        console.error('Error loading documents:', error);
    }
}

// Load documents when the page loads
document.addEventListener('DOMContentLoaded', loadDocuments);
