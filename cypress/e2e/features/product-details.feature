# language: id
Fitur: Detail Produk
  Sebagai pengguna yang sudah login
  Saya ingin melihat detail produk
  Agar saya dapat membuat keputusan pembelian

  Latar Belakang:
    Dengan saya sudah login sebagai "standard_user"

  Skenario: Melihat detail produk
    Ketika saya mengklik produk "Sauce Labs Backpack"
    Maka saya harus melihat halaman detail produk
    Dan saya harus melihat deskripsi produk
    Dan saya harus melihat harga produk

  Skenario: Menambahkan produk dari halaman detail
    Ketika saya mengklik produk "Sauce Labs Backpack"
    Dan saya mengklik tombol tambah ke keranjang
    Maka badge keranjang harus menampilkan "1"

  Skenario: Kembali dari halaman detail
    Ketika saya mengklik produk "Sauce Labs Backpack"
    Dan saya mengklik tombol kembali ke produk
    Maka saya harus melihat halaman produk

  Skenario: Menghapus produk dari halaman detail
    Ketika saya mengklik produk "Sauce Labs Backpack"
    Dan saya mengklik tombol tambah ke keranjang
    Dan saya mengklik tombol hapus dari keranjang
    Maka badge keranjang tidak harus terlihat