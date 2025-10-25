document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('registrationForm');
    const logDiv = document.getElementById('log');

    
    if (!form) {
        console.error('Form dengan ID "registrationForm" tidak ditemukan di DOM.');
        return;
    }
    
    if (!logDiv) {
        console.error('Elemen dengan ID "log" tidak ditemukan di DOM.');
        return;
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        
        const firstNameInput = document.getElementById('firstName');
        const lastNameInput = document.getElementById('lastName');

        
        if (!firstNameInput) {
            console.error('Input dengan ID "firstName" tidak ditemukan di DOM.');
            return;
        }
        
        if (!lastNameInput) {
            console.error('Input dengan ID "lastName" tidak ditemukan di DOM.');
            return;
        }

        
        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        
        
        if (firstName === '' || lastName === '') {
            console.error('Nama depan dan nama belakang tidak boleh kosong!');
            return;
        }
        
        
        const fullName = firstName + ' ' + lastName;
        
        
        logDiv.textContent = 'Nama Lengkap : ' + fullName + '.';
        logDiv.classList.add('show');
        
        
        console.log('Nama Lengkap : ' + fullName + '.');
        
        
        form.reset();
    });
});