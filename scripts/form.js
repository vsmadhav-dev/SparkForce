const selectElement = document.querySelector('.category');
const poster = document.querySelector('.poster-fields');
const fixer = document.querySelector('.fixer-fields');
const form = document.querySelector('.signup-sheet');
const alertMessage = document.querySelector('.alert-message');

selectElement.addEventListener('change', () => {
    alertMessage.textContent = '';
    if (selectElement.value === 'job-poster') {
        poster.classList.remove('hide');
        fixer.classList.add('hide');
    } else {
        fixer.classList.remove('hide');
        poster.classList.add('hide');
    }
});

function validateForm() {
    alertMessage.textContent = '';

    if (selectElement.value === 'job-poster') {
        const posterName = document.querySelector('#poster-name').value.trim();
        const posterEmail = document.querySelector('#poster-email').value.trim();
        const posterPhone = document.querySelector('#poster-phone').value.trim();
        const posterArea = document.querySelector('#poster-area').value.trim();
        const posterCity = document.querySelector('#poster-city').value.trim();
        const posterPincode = document.querySelector('#poster-pincode').value.trim();
        const posterPassword = document.querySelector('#poster-password').value.trim();
        const posterConfirmPassword = document.querySelector('#poster-confirm-password').value.trim();

        if (!posterName || !posterEmail || !posterPhone || !posterPincode || !posterArea || !posterPassword || !posterCity) {
            alertMessage.textContent = 'Please fill all the required details';
            return false;
        }
        if (posterPassword.length < 8) {
            alertMessage.textContent = 'Password should be minimum of 8 characters';
            return false;
        }
        if (posterPassword !== posterConfirmPassword) {
            alertMessage.textContent = 'Confirm password text should match the password';
            return false;
        }
    } else if (selectElement.value === 'job-seeker') {
        const fixerName = document.querySelector('#fixer-name').value.trim();
        const fixerEmail = document.querySelector('#fixer-email').value.trim();
        const fixerPhone = document.querySelector('#fixer-phone').value.trim();
        const fixerArea = document.querySelector('#fixer-area').value.trim();
        const fixerCity = document.querySelector('#fixer-city').value.trim();
        const fixerPincode = document.querySelector('#fixer-pincode').value.trim();
        const fixerPassword = document.querySelector('#fixer-password').value.trim();
        const fixerConfirmPassword = document.querySelector('#fixer-confirm-password').value.trim();

        if (!fixerName || !fixerEmail || !fixerPhone || !fixerPincode || !fixerArea || !fixerPassword || !fixerCity) {
            alertMessage.textContent = 'Please fill all the required details';
            return false;
        }
        if (fixerPassword.length < 8) {
            alertMessage.textContent = 'Password should be minimum of 8 characters';
            return false;
        }
        if (fixerPassword !== fixerConfirmPassword) {
            alertMessage.textContent = 'The confirm password text must match the password.';
            return false;
        }
    }

    return true;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm()) {
        console.log('Form validated and ready to submit!');
    }
});