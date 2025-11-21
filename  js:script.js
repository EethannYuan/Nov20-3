// Home Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // User Form Submission
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', userForm);
    }

    // Excel Calculation
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', myExcelFuns);
    }

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        updateThemeButtonText();
    }
});

function userForm() {
    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const province = document.getElementById('province').value.trim();
    
    // Get selected membership
    const membershipRadios = document.getElementsByName('membership');
    let membership = 'Premium'; // default
    for (const radio of membershipRadios) {
        if (radio.checked) {
            membership = radio.value;
            break;
        }
    }

    // Validate required fields
    if (!firstName || !lastName || !email || !address || !city || !province) {
        alert('Please fill in all required fields.');
        return;
    }

    // Display results
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = `
        <div class="user-info">
            <div class="info-item">
                <span class="info-label">Full Name:</span> ${firstName} ${lastName}
            </div>
            <div class="info-item">
                <span class="info-label">Email:</span> ${email}
            </div>
            <div class="info-item">
                <span class="info-label">Address:</span> ${address}
            </div>
            <div class="info-item">
                <span class="info-label">City, Province:</span> ${city}, ${province}
            </div>
            <div class="info-item">
                <span class="info-label">Membership:</span> ${membership}
            </div>
        </div>
    `;
}

function myExcelFuns() {
    // Get user input
    const numberStr = document.getElementById('numbers').value;
    let result;

    // Validate input
    if (!numberStr.trim()) {
        alert('Please enter some numbers separated by spaces.');
        return false;
    }

    // Remove extra spaces and convert to array
    const trimmedStr = numberStr.trim();
    const numberArr = trimmedStr.split(' ');

    // Create final numeric array
    const finalNumericArray = [];
    for (let i = 0; i < numberArr.length; i++) {
        const num = numberArr[i].trim();
        if (num !== '' && !isNaN(num)) {
            finalNumericArray.push(parseFloat(num));
        }
    }

    // Check if we have valid numbers
    if (finalNumericArray.length === 0) {
        alert('Please enter valid numbers.');
        return false;
    }

    // Determine which function is selected
    if (document.getElementById('sum').checked) {
        // AutoSum - Total of all numbers
        result = finalNumericArray.reduce((total, num) => total + num, 0);
    } else if (document.getElementById('avg').checked) {
        // Average
        const total = finalNumericArray.reduce((sum, num) => sum + num, 0);
        result = total / finalNumericArray.length;
    } else if (document.getElementById('max').checked) {
        // Maximum
        result = Math.max(...finalNumericArray);
    } else if (document.getElementById('min').checked) {
        // Minimum
        result = Math.min(...finalNumericArray);
    }

    // Display result
    const resultDisplay = document.getElementById('resultDisplay');
    resultDisplay.textContent = result.toFixed(2);
    resultDisplay.style.color = '#28a745';
    resultDisplay.style.fontWeight = 'bold';

    return false;
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    updateThemeButtonText();
}

function updateThemeButtonText() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        if (document.body.classList.contains('dark-theme')) {
            themeToggle.textContent = 'Switch to Light Theme';
        } else {
            themeToggle.textContent = 'Switch to Dark Theme';
        }
    }
}