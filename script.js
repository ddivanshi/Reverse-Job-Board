// Get elements
const signinTab = document.getElementById("signin-tab");
const signupTab = document.getElementById("signup-tab");
const signinForm = document.getElementById("signin-form");
const signupForm = document.getElementById("signup-form");
const goSignup = document.getElementById("go-signup");
const goSignin = document.getElementById("go-signin");

function showSignIn() {
  signinTab.classList.add("active");
  signupTab.classList.remove("active");
  signinForm.classList.add("active");
  signupForm.classList.remove("active");
}

function showSignUp() {
  signupTab.classList.add("active");
  signinTab.classList.remove("active");
  signupForm.classList.add("active");
  signinForm.classList.remove("active");
}

// Tab click events
signinTab.addEventListener("click", showSignIn);
signupTab.addEventListener("click", showSignUp);

// Link click events inside forms
goSignup.addEventListener("click", (e) => {
  e.preventDefault();
  showSignUp();
});

goSignin.addEventListener("click", (e) => {
  e.preventDefault();
  showSignIn();
});

// Temporary form handling
signinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Logging in...");
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Signing up...");
});
