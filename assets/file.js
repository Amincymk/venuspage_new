
function openPopup() {
    document.getElementById('popup').classList.add('active');
}

function closePopup() {
    document.getElementById('popup').classList.remove('active');
}

function handleSignup() {
    alert('sucessfully created an account!');
    closePopup();
    
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closePopup();
});
