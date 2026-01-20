# language: id
Fitur: Keranjang Belanja
  Sebagai pengguna yang sudah login
  Saya ingin mengelola keranjang belanja saya
  Agar saya dapat membeli produk

  Latar Belakang:
    Dengan saya sudah login sebagai "standard_user"

  Skenario: Menambahkan satu produk ke keranjang
    Ketika saya menambahkan "Sauce Labs Backpack" ke keranjang
    Maka badge keranjang harus menampilkan "1"

  Skenario: Menambahkan beberapa produk ke keranjang
    Ketika saya menambahkan "Sauce Labs Backpack" ke keranjang
    Dan saya menambahkan "Sauce Labs Bike Light" ke keranjang
    Maka badge keranjang harus menampilkan "2"

  Skenario: Menghapus produk dari keranjang
    Ketika saya menambahkan "Sauce Labs Backpack" ke keranjang
    Dan saya membuka keranjang
    Dan saya menghapus produk dari keranjang
    Maka keranjang harus kosong