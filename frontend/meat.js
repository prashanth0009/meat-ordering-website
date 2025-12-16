
const form = document.getElementById("loginform");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop reload

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  console.log("Submitting login:", email, password);

  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: email,
      password: password
    })
  })
  .then(res => {
    if (res.redirected) {
      window.location.href = res.url;
      return;
    }
    return res.text();
  })
  .then(msg => {
    if (msg) alert(msg);
  })
  .catch(err => {
    console.error("Fetch error:", err);
  });
});
