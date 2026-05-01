document.getElementById('loadButton').addEventListener('click', async () => {
    try {
        const response = await fetch('/chunk');
        const chunkList = await response.json();
        
        const container = document.getElementById('chunksContainer');
        container.innerHTML = '';
        
        // chunkList is an array with one dictionary
        const chunkDict = chunkList[0];
        
        let chunkNumber = 1;
        for (const [chunk, size] of Object.entries(chunkDict)) {
            const chunkDiv = document.createElement('div');
            chunkDiv.className = 'chunk';
            
            const chunkHeader = document.createElement('div');
            chunkHeader.className = 'chunk-header';
            chunkHeader.innerHTML = `<strong>Chunk ${chunkNumber}</strong> - Size: <span class="size">${size} characters</span>`;
            
            const chunkContent = document.createElement('div');
            chunkContent.className = 'chunk-content';
            chunkContent.textContent = chunk;
            
            chunkDiv.appendChild(chunkHeader);
            chunkDiv.appendChild(chunkContent);
            container.appendChild(chunkDiv);
            
            chunkNumber++;
        }
    } catch (error) {
        console.error('Error loading chunks:', error);
        alert('Failed to load chunks');
    }
});
