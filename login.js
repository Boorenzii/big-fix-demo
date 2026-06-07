// Login button click handler
function handleLoginClick() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    
    // FIX APPLIED: Changed assignment operator (=) to 
    // comparison operator (==) to correctly validate input.
    if (username && password == "submit") {  // Fixed: == instead of =
        submitForm(username, password);
    }
}

document.getElementById("login-btn").addEventListener("click", handleLoginClick);
