  function checkAuth() {
        const token = localStorage.getItem("token");

        const loginBtn = document.getElementById("loginBtn");
        const signupBtn = document.getElementById("signupBtn");
        const logoutBtn = document.getElementById("logoutBtn");

        if (!token) {
            // User NOT logged in
            loginBtn.style.display = "inline-block";
            signupBtn.style.display = "inline-block";
            logoutBtn.style.display = "none";
        } else {
            // User logged in
            loginBtn.style.display = "none";
            signupBtn.style.display = "none";
            logoutBtn.style.display = "inline-block";
        }
    }

    checkAuth();

    // Redirect buttons
    document.getElementById("loginBtn").onclick = () => window.location.href = "login.html";
    document.getElementById("signupBtn").onclick = () => window.location.href = "register.html";

    document.getElementById("logoutBtn").onclick = () => {
        localStorage.removeItem("token");

        // Optional: call backend logout
        fetch("https://mypms-project-1.onrender.com/api/auth/logout", { method: "POST" });

        alert("Logged out!");
        window.location.reload(); // Refresh to update UI
    };