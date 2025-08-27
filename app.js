function loginUser(event) {
  event.preventDefault();
  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;
  if(user === "admin" && pass === "admin123") {
    window.location.href = "pages/dashboard.html";
  } else {
    document.getElementById('error-msg').innerText = "خطأ: اسم المستخدم أو كلمة المرور غير صحيحة";
  }
}