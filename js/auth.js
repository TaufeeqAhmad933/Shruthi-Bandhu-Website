function signup() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const gender = document.getElementById('gender').value;
    
    // Basic validation
    if (!username || !password || !age || !gender) {
        alert('Please fill all fields.');
        return;
    }
    if (password.length < 6) {
        alert('Password must be at least 6 characters.');
        return;
    }
    if (age < 13) {
        alert('Age must be 13 or older.');
        return;
    }

    localStorage.setItem('user', JSON.stringify({ username, password, age, gender }));
    alert('Signup successful!');
    window.location.href = 'index.html';
}

function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!username || !password) {
        alert('Please enter username and password.');
        return;
    }
    if (user && user.username === username && user.password === password) {
        alert('Login successful!');
        window.location.href = 'index.html';
    } else {
        alert('Invalid credentials. Please try again.');
    }
}