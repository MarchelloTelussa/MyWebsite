const loginForm = document.getElementById("login-form"); // document. objek utama representasi semua halaman HTML yang terbuka
                                                        // getElementById ambil input berdasarkan Id element di HTML, di kasus ini input yang idnya login-form
                                                        // lalu memakai const loginForm jadi instance yang memiliki property dan setiap property punya value
loginForm.addEventListener("submit", async (event) => { // addEventListener => menunggu aktivitas dari loginForm dengan parameter "submit" lalu memanggil fungsi event() secara async (tidak di tunggu, jalan di latar belakang)
    event.preventDefault(); // browser secara default akan merefresh halaman, dan ganggu aktivitas async, maka dipakai preventDefault ketika event jalan


    const email = loginForm.email.value; //mengambil data dari instance loginForm
    const password = loginForm.password.value;

    
    const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    console.log(data);

    if (response.ok) {
        window.location.href = "about.html";
    } else {
        alert(data.message);
    }
});
