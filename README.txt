E-FINANCE PLUS - LAUNCHER PWA

1. Isi deploymentUrl di config.js dengan URL Apps Script aktif /exec.
2. Upload ISI folder ini ke repository GitHub baru (tidak perlu upload proyek Finance).
3. GitHub > Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Buka URL GitHub Pages menggunakan HTTPS, lalu pasang dari menu browser.

Jika dipasang pada subfolder repository, semua path sudah relatif.
Tidak memakai library, font eksternal, pelacak, atau menyimpan password.
Cache hanya file launcher. Data keuangan dan sesi tetap dikelola Apps Script.
Launcher menampilkan tombol Buka Aplikasi; tidak otomatis mengalihkan halaman agar petunjuk instalasi tetap tersedia.
Perpindahan ke Apps Script dapat membuka browser/bilah alamat, tergantung perangkat.
Setelah mengubah tampilan, naikkan versi CACHE di sw.js. URL deployment online selalu dibaca ulang.
Uji instalasi Android dan iPhone sebelum dibagikan. Tidak perlu mengunggah APK.
