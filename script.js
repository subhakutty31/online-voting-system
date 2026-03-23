// Corrected script.js

// Function to update the current date and time
function updateDateTime() {
    const now = new Date();
    const utcDateTime = now.toISOString().replace('T', ' ').substr(0, 19);
    document.getElementById('currentDateTime').innerText = utcDateTime;
}

// Event listener for button click
document.getElementById('updateButton').addEventListener('click', updateDateTime);

// Initial call to display date and time immediately on load
updateDateTime();