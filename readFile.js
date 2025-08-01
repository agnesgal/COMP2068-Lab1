// Import fs.promises for non-blocking file operations
const fs = require('fs').promises;

// Async function to read and log the file
async function readAndDisplay() {
    try {
        const content = await fs.readFile('paragraph.txt', 'utf8'); // Non-blocking read
        console.log('File content:\n', content); // Output to terminal
    } catch (err) {
        console.error('Error reading file:', err); // Handle errors
    }
}

// Execute the function
readAndDisplay();