# language: id
Fitur: Fungsi Login
  Sebagai pengguna
  Saya ingin login ke SauceDemo
  Agar saya dapat mengakses halaman produk

  Skenario: Login berhasil dengan kredensial yang valid
    Dengan saya berada di halaman login SauceDemo
    Ketika saya memasukkan username "standard_user"
    Dan saya memasukkan password "secret_sauce"
    Dan saya mengklik tombol login
    Maka saya harus melihat halaman produk

  Skenario: Login gagal dengan kredensial yang tidak valid
    Dengan saya berada di halaman login SauceDemo
    Ketika saya memasukkan username "invalid_user"
    Dan saya memasukkan password "wrong_password"
    Dan saya mengklik tombol login
    Maka saya harus melihat pesan error