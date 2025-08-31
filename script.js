const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");

const requirements = {
  length: document.getElementById("length"),
  upper: document.getElementById("upper"),
  lower: document.getElementById("lower"),
  number: document.getElementById("number"),
  special: document.getElementById("special"),
};

passwordInput.addEventListener("input", () => {
  const pwd = passwordInput.value;
  let score = 0;

  // Check requirements
  const checks = {
    length: pwd.length >= 8,
    upper: /[A-Z]/.test(pwd),
    lower: /[a-z]/.test(pwd),
    number: /[0-9]/.test(pwd),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
  };

  // Update requirement list UI
  for (let key in checks) {
    if (checks[key]) {
      requirements[key].textContent = "✅ " + requirements[key].textContent.slice(2);
      requirements[key].classList.add("valid");
      requirements[key].classList.remove("invalid");
      score++;
    } else {
      requirements[key].textContent = "❌ " + requirements[key].textContent.slice(2);
      requirements[key].classList.add("invalid");
      requirements[key].classList.remove("valid");
    }
  }

  // Strength meter
  const percent = (score / 5) * 100;
  strengthBar.style.width = percent + "%";

  let feedback = "";
  if (score === 0) {
    feedback = "😴 Start typing...";
    strengthBar.style.background = "red";
  } else if (score <= 2) {
    feedback = "Weak AF, bro...Do something";
    strengthBar.style.background = "orangered";
  } else if (score === 3) {
    feedback = "Decent, but still hackable bro.";
    strengthBar.style.background = "orange";
  } else if (score === 4) {
    feedback = "Strong, hacker tears incoming😂.";
    strengthBar.style.background = "yellowgreen";
  } else if (score === 5) {
    feedback = " Uncrackable. Hackers actually crying rn.";
    strengthBar.style.background = "limegreen";
  }

  strengthText.textContent = feedback;
});
