# language: id
Fitur: Proses Checkout
  Sebagai pengguna yang sudah login dengan item di keranjang
  Saya ingin menyelesaikan checkout
  Agar saya dapat membeli item saya

  Latar Belakang:
    Dengan saya sudah login sebagai "standard_user"
    Dan saya sudah menambahkan produk ke keranjang

  Skenario: Menyelesaikan checkout dengan sukses
    Ketika saya melanjutkan ke checkout
    Dan saya memasukkan nama depan "Afiq"
    Dan saya memasukkan nama belakang "Atsari"
    Dan saya memasukkan kode pos "12345"
    Dan saya melanjutkan ke halaman overview
    Dan saya menyelesaikan checkout
    Maka saya harus melihat konfirmasi pesanan