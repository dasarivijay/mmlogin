function login() {
  
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  
  if (username === "" || password === "") {
    alert("Please enter both username and password");
    return;
  }

  alert(`Welcome, ${username}!`);
}
