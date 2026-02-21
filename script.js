// script.js – form validation + photo upload preview & validation

// Get DOM elements
const photoInput = document.getElementById('photo');
const photoPreviewContainer = document.getElementById('photoPreviewContainer');
const photoPreview = document.getElementById('photoPreview');
const errorPhoto = document.getElementById('error-photo');

// Maximum file size: 2MB
const MAX_SIZE = 2 * 1024 * 1024; // 2MB in bytes

// Allowed image types
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

// --- Photo change handler (preview & validation) ---
photoInput.addEventListener('change', function() {
    const file = this.files[0];
    
    // Clear previous error and hide preview
    errorPhoto.textContent = '';
    photoPreviewContainer.style.display = 'none';
    photoPreview.src = '#';

    if (!file) return; // No file selected

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
        errorPhoto.textContent = 'Only JPG, PNG, GIF, or WEBP images are allowed.';
        this.value = ''; // Clear the input
        return;
    }

    // Validate file size
    if (file.size > MAX_SIZE) {
        errorPhoto.textContent = 'File size must be less than 2MB.';
        this.value = ''; // Clear the input
        return;
    }

    // If valid, show preview
    const reader = new FileReader();
    reader.onload = function(e) {
        photoPreview.src = e.target.result;
        photoPreviewContainer.style.display = 'block';
    };
    reader.readAsDataURL(file);
});

// --- Form submit handler ---
document.getElementById('biodataForm').addEventListener('submit', function(e) {
    e.preventDefault();  // block actual submission

    // Clear previous error messages
    clearErrors();

    let isValid = true;

    // ---- Full Name ----
    const name = document.getElementById('fullName').value.trim();
    if (name === '') {
        showError('fullName', 'Full name is required.');
        isValid = false;
    } else if (name.length < 2) {
        showError('fullName', 'Name must be at least 2 characters.');
        isValid = false;
    }

    // ---- Date of Birth (must be at least 18 years old) ----
    const dobInput = document.getElementById('dob').value;
    if (!dobInput) {
        showError('dob', 'Date of birth is required.');
        isValid = false;
    } else {
        const birthDate = new Date(dobInput);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        if (age < 18) {
            showError('dob', 'You must be at least 18 years old.');
            isValid = false;
        }
    }

    // ---- Gender ----
    const genderSelected = document.querySelector('input[name="gender"]:checked');
    if (!genderSelected) {
        showError('gender', 'Please select your gender.');
        isValid = false;
    }

    // ---- Religion ----
    const religion = document.getElementById('religion').value;
    if (!religion) {
        showError('religion', 'Please select your religion.');
        isValid = false;
    }

    // ---- Education ----
    const education = document.getElementById('education').value;
    if (!education) {
        showError('education', 'Please select your education level.');
        isValid = false;
    }

    // ---- Profession ----
    const profession = document.getElementById('profession').value.trim();
    if (!profession) {
        showError('profession', 'Profession is required.');
        isValid = false;
    }

    // ---- Email ----
    const email = document.getElementById('email').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showError('email', 'Email address is required.');
        isValid = false;
    } else if (!emailPattern.test(email)) {
        showError('email', 'Enter a valid email address (e.g. name@domain.com).');
        isValid = false;
    }

    // ---- Phone (10-digit Indian mobile number style) ----
    const phone = document.getElementById('phone').value.trim();
    const phonePattern = /^[6-9]\d{9}$/;
    if (!phone) {
        showError('phone', 'Phone number is required.');
        isValid = false;
    } else if (!phonePattern.test(phone)) {
        showError('phone', 'Enter a valid 10-digit Indian mobile number (starting with 6-9).');
        isValid = false;
    }

    // ---- Photo (optional, but if provided must be valid) ----
    const photoFile = photoInput.files[0];
    if (photoFile) {
        // Re-validate type and size (in case user somehow bypassed the change event)
        if (!ALLOWED_TYPES.includes(photoFile.type)) {
            showError('photo', 'Only JPG, PNG, GIF, or WEBP images are allowed.');
            isValid = false;
        } else if (photoFile.size > MAX_SIZE) {
            showError('photo', 'File size must be less than 2MB.');
            isValid = false;
        }
    }

    // If all valid, show success message
    if (isValid) {
        alert('✅ Biodata submitted successfully! We will contact you soon.');
        // Optional: you could actually submit the form here:
        // this.submit();
    }
});

// Helper: show error message under a field
function showError(fieldId, message) {
    const errorDiv = document.getElementById(`error-${fieldId}`);
    if (errorDiv) {
        errorDiv.textContent = message;
    }
}

// Helper: clear all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error');
    errorElements.forEach(el => el.textContent = '');
}

// Reset handler: also clear photo preview and error
document.querySelector('.btn-reset').addEventListener('click', function() {
    // Small delay to let the native reset happen first
    setTimeout(() => {
        clearErrors();
        // Reset photo preview
        photoPreviewContainer.style.display = 'none';
        photoPreview.src = '#';
        errorPhoto.textContent = '';
    }, 10);
});