# Visijaya Insan Cemerlang Website

Website resmi untuk **PT Visijaya Insan Cemerlang**, sebuah perusahaan kontraktor proyek telekomunikasi dan solusi data di Indonesia sejak tahun 2001.

Website ini dibangun menggunakan **React.js**, **Tailwind CSS**, **DaisyUI**, dan **Framer Motion** dengan pendekatan arsitektur **MVC-style** untuk komponen.

## 🚀 Fitur

*   **Responsif:** Tampil sempurna di berbagai perangkat (desktop, tablet, mobile).
*   **Mode Gelap/Terang:** Dapat diubah pengguna dengan tombol toggle yang mengingat preferensi.
*   **Animasi Halus:** Menggunakan Framer Motion untuk transisi dan efek masuk yang menarik.
*   **Struktur MVC-style:** Kode diorganisir untuk kemudahan pengembangan dan pemeliharaan.
*   **Data Perusahaan:** Menampilkan informasi profil perusahaan berdasarkan dokumen profil 2015.

## 📁 Struktur Proyek
```
visijaya-website/
├── node_modules/
├── public/
├── src/
│ ├── models/ # Model (Data perusahaan)
│ │ └── companyData.js
│ ├── views/
│ │ ├── components/ # View Components (UI)
│ │ │ ├── ThemeToggle.js
│ │ │ ├── Navbar.js
│ │ │ ├── Hero.js
│ │ │ ├── AboutSection.js
│ │ │ ├── Services.js
│ │ │ ├── Team.js
│ │ │ ├── Projects.js
│ │ │ ├── Contact.js
│ │ │ └── Footer.js
│ │ └── pages/
│ │ └── Home.js # Halaman utama
│ ├── App.js
│ ├── index.js
│ └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```


## 🧰 Teknologi yang Digunakan

*   **[React.js](https://reactjs.org/):** Library JavaScript untuk membangun antarmuka pengguna.
*   **[Tailwind CSS](https://tailwindcss.com/):** Framework CSS utility-first untuk styling yang cepat.
*   **[DaisyUI](https://daisyui.com/):** Plugin Tailwind CSS yang menyediakan komponen siap pakai dengan tema.
*   **[Framer Motion](https://www.framer.com/motion/):** Library untuk animasi React yang kuat dan mudah digunakan.
*   **[React Icons](https://react-icons.github.io/react-icons/):** Kumpulan ikon populer sebagai komponen React.
*   **[React Scroll](https://www.npmjs.com/package/react-scroll):** Komponen untuk scrolling halus ke elemen.

## ▶️ Cara Menjalankan Proyek

1.  **Clone repository ini (jika tersedia) atau salin kode:**
    ```bash
    git clone https://github.com/rayfarandi/visijayaic
    cd visijaya-website
    ```

2.  **Instal dependensi:**
    Pastikan Anda berada di direktori `visijaya-website`.
    ```bash
    npm install
    ```

3.  **Jalankan aplikasi dalam mode development:**
    ```bash
    npm start
    ```
    Perintah ini akan menjalankan aplikasi dalam mode pengembangan.
    Buka [http://localhost:3000](http://localhost:3000) untuk melihatnya di browser Anda.

## 🛠️ Cara Membangun untuk Produksi

Untuk membuat versi produksi yang dioptimalkan, jalankan:

```bash
npm run build
```

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

rayfarandi1994@gmail.com
Project Link: https://github.com/rayfarandi/visijayaic