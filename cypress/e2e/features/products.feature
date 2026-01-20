# language: id
Fitur: Manajemen Produk
  Sebagai pengguna yang sudah login
  Saya ingin memfilter dan melihat produk
  Agar saya dapat menemukan yang saya butuhkan

  Latar Belakang:
    Dengan saya sudah login sebagai "standard_user"

  Skenario: Memfilter produk berdasarkan harga rendah ke tinggi
    Ketika saya memilih filter "Price (low to high)"
    Maka produk harus diurutkan berdasarkan harga menaik

  Skenario: Logout dengan sukses
    Ketika saya mengklik tombol menu
    Dan saya mengklik logout
    Maka saya harus berada di halaman login