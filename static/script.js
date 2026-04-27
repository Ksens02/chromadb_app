// Function to display documents
function displayDocuments(documents, title = '') {
    const container = document.getElementById('documents-container');
    container.innerHTML = '';
    
    if (title) {
        const titleEl = document.createElement('div');
        titleEl.className = 'results-title';
        titleEl.textContent = title;
        container.appendChild(titleEl);
    }
    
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
}

// Fetch and display all documents
async function loadDocuments() {
    try {
        const response = await fetch('/documents');
        const documents = await response.json();
        displayDocuments(documents);
    } catch (error) {
        const container = document.getElementById('documents-container');
        container.innerHTML = `<div class="error">Failed to load documents: ${error.message}</div>`;
        console.error('Error loading documents:', error);
    }
}

// Search function
async function performSearch() {
    const query = document.getElementById('search-input').value.trim();
    
    if (!query) {
        alert('Please enter a search query');
        return;
    }
    
    try {
        const response = await fetch(`/search?query=${encodeURIComponent(query)}`);
        const results = await response.json();
        displayDocuments(results, `Top 5 Results for "${query}"`);
    } catch (error) {
        const container = document.getElementById('documents-container');
        container.innerHTML = `<div class="error">Search failed: ${error.message}</div>`;
        console.error('Error searching documents:', error);
    }
}

// Load documents when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadDocuments();
    
    // Add event listeners for search
    document.getElementById('search-btn').addEventListener('click', performSearch);
    document.getElementById('search-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});
