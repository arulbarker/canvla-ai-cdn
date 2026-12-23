
    document.addEventListener('DOMContentLoaded', () => {

        // === I18N ===
        const T = {
            id: {
                'app.title': 'Canvla AI — Studio Color Grading AI',
                'app.tagline': 'Studio Color Grading AI',
                'a11y.logout': 'Keluar',
                'a11y.toggle-menu': 'Buka/tutup menu',
                'a11y.close-preview': 'Tutup pratinjau',
                'nav.home': 'Beranda',
                'nav.section': 'Color Grading',
                'nav.section-editing': 'AI Editing',
                'nav.section-studio': 'Studio',
                'home.title': 'Selamat datang di Canvla AI',
                'home.sub': 'Ubah fotomu jadi karya sinematik dengan color grading AI — pilih tema, proses, selesai.',
                'home.s1': 'Unggah foto',
                'home.s1d': 'JPG, PNG, WEBP, atau HEIC dari iPhone — semua bisa.',
                'home.s2': 'Pilih tema color grading',
                'home.s2d': '{themes} tema di {cats} kategori — dari Hutan Berkabut sampai Sinematik Premium. Atau tulis prompt sendiri di Studio Kustom.',
                'home.s3': 'Proses',
                'home.s3d': 'Atur intensitas, rasio (10 pilihan), dan jumlah (1-10 foto) — lalu unduh hasilnya.',
                'badge.new': 'Baru',
                'wiz.step1': 'Unggah Foto',
                'wiz.step-mode': 'Mode Edit',
                'mode.grading': 'Color Grading',
                'mode.grading-desc': 'Foto 100% asli — hanya warna & tone yang berubah',
                'mode.editor': 'Editor AI',
                'mode.editor-desc': 'AI mendramatisir lingkungan & atmosfer — subjek tetap asli',
                'wiz.step2': 'Pilih Tema',
                'wiz.step3': 'Intensitas Efek',
                'wiz.step4': 'Rasio Foto',
                'wiz.step5': 'Jumlah Hasil',
                'wiz.upload-hint': 'Klik atau tarik foto ke sini',
                'wiz.upload-formats': 'JPG · PNG · WEBP · HEIC',
                'wiz.paste-hint': 'Bisa juga tempel foto: Ctrl+V (Mac: Cmd+V)',
                'wiz.change-photo': 'Ganti Foto',
                'wiz.custom-label': 'Prompt Tambahan (opsional)',
                'wiz.remove-people': 'Hapus Orang Lain',
                'wiz.rp-off': 'Tidak',
                'wiz.rp-on': 'Ya, hapus',
                'wiz.remove-people-desc': 'Kalau aktif, semua orang lain di foto dihapus dan hanya subjek utama yang tersisa — background ditambal otomatis.',
                'wiz.ios-save-title': 'Simpan ke Galeri',
                'wiz.ios-save-hint': 'Tekan & tahan gambar di bawah, lalu pilih "Simpan ke Foto" / "Add to Photos".',
                'wiz.ios-save-close': 'Tutup',
                'wiz.custom-placeholder': 'Tulis instruksi tambahan...',
                'wiz.custom-required': 'Tulis prompt color grading kamu di sini...',
                'wiz.generate': 'Proses Foto',
                'wiz.stop': 'Hentikan Proses',
                'wiz.results': 'Hasil',
                'wiz.download': 'Unduh',
                'wiz.download-all': 'Unduh Semua',
                'wiz.count-locked': 'Jumlah foto bisa diganti setelah proses selesai (atau tekan Hentikan Proses dulu).',
                'wiz.settings-locked': 'Pengaturan terkunci selama proses berjalan supaya hasilnya cocok dengan pilihanmu. Tekan Hentikan Proses dulu kalau mau mengubah.',
                'wiz.preview': 'Pratinjau',
                'wiz.preview-prev': 'Foto sebelumnya',
                'wiz.preview-next': 'Foto berikutnya',
                'wiz.photo-shared': 'Foto ini otomatis dipakai juga di semua kategori lain',
                'wiz.ratio-fit': 'Sesuai foto',
                'wiz.photo-loading': 'Menyiapkan foto...',
                'cmp.compare': 'Bandingkan',
                'cmp.before': 'Sebelum',
                'cmp.after': 'Sesudah',
                'cmp.download': 'Unduh Perbandingan',
                'wiz.empty': 'Hasil akan muncul di sini',
                'wiz.empty-hint': 'Unggah foto lalu klik Proses Foto',
                'wiz.err-upload': 'Silakan unggah foto dulu.',
                'wiz.err-file': 'File tidak didukung. Gunakan JPG, PNG, WEBP, atau HEIC.',
                'wiz.err-custom': 'Tulis prompt dulu di Studio Kustom.',
                'wiz.err-quota': 'Gagal memproses. Akun Google ini kemungkinan mencapai batas — coba ganti akun Google lalu ulangi.',
                'wiz.stopped-msg': 'Proses dihentikan. Klik Proses Foto untuk mencoba lagi.',
                'wiz.retrying': 'Belum ada foto yang jadi, mencoba lagi otomatis ({n}/{max})...',
                'wiz.partial': '{ok} dari {total} foto berhasil. Sisanya gagal diproses — klik Proses Foto lagi kalau mau tambah.',
                'wiz.err-blocked': 'Foto ini ditolak filter keamanan Google (bukan karena batas akun). Coba foto lain lalu ulangi.',
                'int.subtle': 'Halus',
                'int.medium': 'Sedang',
                'int.strong': 'Kuat',
                'int.max': 'Sangat Kuat',
                'cat.cinematic.name': 'Film Sinematik',
                'cat.cinematic.desc': 'Gradasi warna gaya film Hollywood',
                'cat.forest.name': 'Alam & Hutan',
                'cat.forest.desc': 'Hutan berkabut dan nuansa alam',
                'cat.golden.name': 'Cahaya Emas & Hangat',
                'cat.golden.desc': 'Cahaya emas hangat matahari',
                'cat.moody.name': 'Gelap & Dramatis',
                'cat.moody.desc': 'Gelap, kelam, penuh suasana',
                'cat.vintage.name': 'Vintage & Film Analog',
                'cat.vintage.desc': 'Emulasi film analog klasik',
                'cat.urban.name': 'Kota & Malam',
                'cat.urban.desc': 'Kota malam dan cahaya neon',
                'cat.aesthetic.name': 'Bersih & Estetik',
                'cat.aesthetic.desc': 'Bersih, terang, kekinian',
                'cat.bw.name': 'Hitam Putih',
                'cat.bw.desc': 'Monokrom klasik dan dramatis',
                'cat.weather.name': 'Cuaca & Musim',
                'cat.weather.desc': 'Kabut, hujan, salju, musim',
                'cat.travel.name': 'Wisata & Lanskap',
                'cat.travel.desc': 'Warna khas destinasi dunia',
                'cat.food.name': 'Makanan & Produk',
                'cat.food.desc': 'Foto makanan dan produk menggugah',
                'cat.cloud-inversion.name': 'Lautan Awan',
                'cat.cloud-inversion.desc': 'Puncak gunung di atas lautan awan: sunrise, sunset emas, blue hour, kabut — wajah tetap asli',
                'cat.blue-hour-env.name': 'Blue Hour Senja',
                'cat.blue-hour-env.desc': 'Suasana langit biru senja usai matahari terbenam — wajah tetap asli',
                'cat.ultra-wide.name': 'Ultra-Wide 0.5x',
                'cat.ultra-wide.desc': 'Perspektif lensa ultra-wide 0.5x smartphone — subjek tetap asli',
                'cat.dslr-portra.name': 'DSLR Portra 85mm',
                'cat.dslr-portra.desc': 'Bokeh 85mm f/1.8 + grading Kodak Portra 400 — subjek tetap asli',
                'cat.window-shadow.name': 'Bayangan Jendela',
                'cat.window-shadow.desc': 'Cahaya matahari hangat + bayangan kisi jendela — subjek tetap asli',
                'cat.cinematic-pro.name': 'Sinematik Premium',
                'cat.cinematic-pro.desc': 'Ubah foto biasa jadi sinematik premium: monsoon, hujan, long exposure, ladang bunga — subjek tetap asli',
                'cat.flash-retro.name': 'Flash & Kamera Retro',
                'cat.flash-retro.desc': 'Gaya flash kamera saku & retro: Y2K, paparazzi, Polaroid, dll — subjek tetap asli',
                'cat.senja-dusk.name': 'Senja Dusk',
                'cat.senja-dusk.desc': 'Ubah langit foto jadi senja — gradient emas, pink, lavender, biru; langit lebih gelap tapi subjek tetap terang',
                'cat.tahun-baru.name': 'Tahun Baru',
                'cat.tahun-baru.desc': 'Ubah foto jadi suasana tahun baru: kembang api, pesta countdown, bokeh emas, fajar pertama — subjek tetap asli',
                'wiz.step-extra': 'Prompt Tambahan (Opsional)',
                'cat.custom.name': 'Studio Kustom',
                'cat.custom.desc': 'Tulis prompt color grading sendiri',
                'preset.teal-orange': 'Teal & Oranye Blockbuster',
                'preset.lotr-sunrise': 'Fajar Fantasi LOTR',
                'preset.film-noir': 'Film Noir',
                'preset.scifi-blue': 'Biru Dingin Sci-Fi',
                'preset.wes-anderson': 'Pastel Wes Anderson',
                'preset.epic-hdr': 'Drama Epik HDR',
                'preset.western-dusty': 'Koboi Berdebu',
                'preset.horror-desat': 'Horor Pudar',
                'preset.kodak-cinema': 'Sinema Kodak Vision3',
                'preset.fuji-cinema': 'Sinematik Fujifilm',
                'preset.dramatic-relight': 'Pencahayaan Dramatis',
                'preset.dense-fog': 'Kabut Tebal',
                'preset.dense-warm-fog': 'Kabut Tebal Hangat',
                'preset.foggy-forest': 'Hutan Berkabut',
                'preset.enchanted-emerald': 'Zamrud Ajaib',
                'preset.rainforest': 'Hutan Hujan Tropis',
                'preset.autumn-amber': 'Hutan Musim Gugur',
                'preset.misty-pine': 'Pagi Pinus Berkabut',
                'preset.jungle-moss': 'Lumut Rimba Dalam',
                'preset.warm-foggy-forest': 'Hutan Kabut Hangat',
                'preset.moody-rainforest': 'Hutan Hujan Dramatis',
                'preset.forest-river-green': 'Hijau Hutan Sungai',
                'preset.golden-sunrise': 'Fajar Keemasan',
                'preset.sunset-glow': 'Rona Senja',
                'preset.honey-tone': 'Nuansa Madu Hangat',
                'preset.amber-backlight': 'Cahaya Belakang Amber',
                'preset.desert-gold': 'Emas Gurun',
                'preset.beach-evening': 'Senja Pantai Hangat',
                'preset.sunset-dream-haze': 'Kabut Mimpi Senja',
                'preset.dreamy-golden': 'Golden Hour Dreamy',
                'preset.honey-gold-cinematic': 'Honey Gold Sinematik',
                'preset.nostalgic-film-warmth': 'Kehangatan Film Nostalgia',
                'preset.dark-matte': 'Matte Gelap Dramatis',
                'preset.midnight-blue': 'Biru Tengah Malam',
                'preset.rainy-blues': 'Sendu Hujan',
                'preset.smoky-shadow': 'Bayangan Berasap',
                'preset.charcoal-fade': 'Pudar Arang',
                'preset.forest-noir': 'Noir Hutan Kelam',
                'preset.emerald-noir': 'Noir Zamrud',
                'preset.twilight-spectrum': 'Senja Usai Hujan',
                'preset.moody-green-cinema': 'Sinema Hijau Dramatis',
                'preset.kodak-portra': 'Kodak Portra',
                'preset.fuji-velvia': 'Fuji Velvia',
                'preset.cinestill-night': 'CineStill Malam',
                'preset.vhs-retro': 'Retro VHS',
                'preset.polaroid-soft': 'Polaroid Lembut',
                'preset.faded-70s': 'Pudar 70-an',
                'preset.sepia-classic': 'Sepia Klasik',
                'preset.kodachrome-64': 'Kodachrome 64',
                'preset.cyberpunk-neon': 'Neon Cyberpunk',
                'preset.tokyo-night': 'Malam Jalanan Tokyo',
                'preset.neon-noir': 'Neon Noir',
                'preset.city-teal': 'Kilau Teal Kota',
                'preset.hongkong-haze': 'Kabut Hong Kong',
                'preset.sodium-street': 'Lampu Jalan Oranye',
                'preset.rainy-neon': 'Pantulan Neon Hujan',
                'preset.korean-soft': 'Nuansa Lembut Korea',
                'preset.ig-clean': 'Cerah Bersih IG',
                'preset.pastel-cream': 'Krem Pastel Lembut',
                'preset.airy-minimal': 'Putih Minimalis',
                'preset.natural-skin': 'Warna Kulit Natural',
                'preset.cafe-tone': 'Estetik Kafe',
                'preset.cream-beige': 'Editorial Krem Beige',
                'preset.dreamy-fantasy-airbrush': 'Airbrush Fantasi Dreamy',
                'preset.classic-mono': 'Monokrom Klasik',
                'preset.high-contrast-bw': 'Hitam Putih Kontras Tinggi',
                'preset.soft-gray': 'Film Abu Lembut',
                'preset.dramatic-portrait-bw': 'Potret Hitam Putih Dramatis',
                'preset.street-doc': 'Dokumenter Jalanan',
                'preset.misty-morning': 'Pagi Berkabut',
                'preset.rainy-mood': 'Suasana Hari Hujan',
                'preset.winter-snow': 'Salju Musim Dingin',
                'preset.spring-fresh': 'Mekar Musim Semi',
                'preset.stormy-drama': 'Drama Langit Badai',
                'preset.overcast-soft': 'Mendung Lembut',
                'preset.tropical-vibrant': 'Tropis Cerah',
                'preset.ocean-teal': 'Teal Samudra',
                'preset.nordic-cold': 'Dingin Nordik',
                'preset.bali-jungle': 'Rimba Bali',
                'preset.alpine-crisp': 'Segar Pegunungan Alpen',
                'preset.safari-warm': 'Safari Hangat',
                'preset.santorini': 'Biru Putih Santorini',
                'preset.warm-appetizing': 'Hangat Menggugah',
                'preset.bright-commercial': 'Komersial Cerah',
                'preset.dark-rustic': 'Rustic Gelap',
                'preset.fresh-vivid': 'Produk Segar Cerah',
                'preset.golden-crispy': 'Gurih Keemasan',
                'preset.cloud-inversion': 'Sunrise Sea of Clouds',
                'preset.golden-sunset-clouds': 'Golden Sunset',
                'preset.blue-hour-clouds': 'Blue Hour',
                'preset.misty-dawn-clouds': 'Misty Dawn',
                'preset.blue-hour-env': 'Blue Hour Senja',
                'preset.ultra-wide': 'Ultra-Wide 0.5x',
                'preset.dslr-portra': 'DSLR Portra 85mm',
                'preset.window-shadow': 'Bayangan Jendela',
                'preset.senja-dusk': 'Senja Dusk',
                'preset.feature-film-grade': 'Feature Film Grade',
                'preset.monsoon-cinematic': 'Monsoon Cinematic',
                'preset.rainy-cinematic': 'Rainy Cinematic',
                'preset.long-exposure': 'Long Exposure',
                'preset.cosmos-field': 'Cosmos Flower Field',
                'preset.misty-flower-field': 'Padang Bunga Berkabut',
                'preset.y2k-digicam': 'Y2K Digicam',
                'preset.paparazzi-flash': 'Paparazzi Flash',
                'preset.kodak-gold-flash': 'Kodak Gold Flash',
                'preset.night-flash': 'Night Flash',
                'preset.golden-sidelight': 'Golden Sidelight',
                'preset.disposable-cam': 'Disposable Camera',
                'preset.iphone-flash': 'iPhone Flash',
                'preset.polaroid-flash': 'Polaroid Flash',
                'preset.party-2000s': '2000s Party Flash',
                'preset.ny-fireworks': 'Kembang Api Malam',
                'preset.ny-countdown-party': 'Pesta Countdown',
                'preset.ny-gold-bokeh': 'Bokeh Emas Glamor',
                'preset.ny-sparkler': 'Kembang Api Tangan',
                'preset.ny-first-sunrise': 'Fajar Tahun Baru',
                'ratio.1:1': 'Kotak',
                'ratio.3:4': 'Potret',
                'ratio.4:3': 'Klasik',
                'ratio.4:5': 'Feed IG',
                'ratio.5:4': 'Besar',
                'ratio.2:3': 'Foto',
                'ratio.3:2': 'DSLR',
                'ratio.9:16': 'Story',
                'ratio.16:9': 'Lebar',
                'ratio.21:9': 'Sinema',
                'login.sub': 'Masuk dengan email pembelianmu',
                'login.email-placeholder': 'Email pembelian...',
                'login.btn': 'Masuk',
                'login.loading': 'Memeriksa akses...',
                'login.buy-title': 'Belum punya akses?',
                'login.buy-lynk': 'Beli di Lynk.id',
                'login.buy-mayar': 'Beli di Mayar',
                'login.err-format': 'Format email tidak valid.',
                'login.err-conn': 'Koneksi gagal. Periksa internet lalu coba lagi.',
                'login.session-ended': 'Sesi berakhir! Akun ini sedang dipakai di perangkat lain. Kamu akan dikembalikan ke halaman login.'
            },
            en: {
                'app.title': 'Canvla AI — AI Color Grading Studio',
                'app.tagline': 'AI Color Grading Studio',
                'a11y.logout': 'Log out',
                'a11y.toggle-menu': 'Toggle menu',
                'a11y.close-preview': 'Close preview',
                'nav.home': 'Home',
                'nav.section': 'Color Grading',
                'nav.section-editing': 'AI Editing',
                'nav.section-studio': 'Studio',
                'home.title': 'Welcome to Canvla AI',
                'home.sub': 'Turn your photos into cinematic works with AI color grading — pick a theme, generate, done.',
                'home.s1': 'Upload a photo',
                'home.s1d': 'JPG, PNG, WEBP, or iPhone HEIC — all supported.',
                'home.s2': 'Pick a color grading theme',
                'home.s2d': '{themes} themes across {cats} categories — from Foggy Forest to Premium Cinematic. Or write your own in Custom Studio.',
                'home.s3': 'Generate',
                'home.s3d': 'Set intensity, ratio (10 options), and count (1-10 photos) — then download the results.',
                'badge.new': 'New',
                'wiz.step1': 'Upload Photo',
                'wiz.step-mode': 'Edit Mode',
                'mode.grading': 'Color Grading',
                'mode.grading-desc': 'Photo stays 100% original — only colors & tones change',
                'mode.editor': 'AI Editor',
                'mode.editor-desc': 'AI dramatizes the environment & atmosphere — subject stays intact',
                'wiz.step2': 'Pick a Theme',
                'wiz.step3': 'Effect Intensity',
                'wiz.step4': 'Aspect Ratio',
                'wiz.step5': 'Generate Count',
                'wiz.upload-hint': 'Click or drop a photo here',
                'wiz.upload-formats': 'JPG · PNG · WEBP · HEIC',
                'wiz.paste-hint': 'You can also paste a photo: Ctrl+V (Mac: Cmd+V)',
                'wiz.change-photo': 'Change Photo',
                'wiz.custom-label': 'Custom Prompt (optional)',
                'wiz.remove-people': 'Remove Other People',
                'wiz.rp-off': 'No',
                'wiz.rp-on': 'Yes, remove',
                'wiz.remove-people-desc': 'When on, all other people in the photo are removed and only the main subject remains — background auto-filled.',
                'wiz.ios-save-title': 'Save to Photos',
                'wiz.ios-save-hint': 'Press & hold the image below, then choose "Add to Photos".',
                'wiz.ios-save-close': 'Close',
                'wiz.custom-placeholder': 'Add extra instructions...',
                'wiz.custom-required': 'Write your color grading prompt here...',
                'wiz.generate': 'Generate',
                'wiz.stop': 'Stop Generating',
                'wiz.results': 'Results',
                'wiz.download': 'Download',
                'wiz.download-all': 'Download All',
                'wiz.count-locked': 'You can change the number of photos once the current run finishes (or press Stop Generating first).',
                'wiz.settings-locked': 'Settings are locked while a run is in progress so the results match what you picked. Press Stop Generating first if you want to change them.',
                'wiz.preview': 'Preview',
                'wiz.preview-prev': 'Previous photo',
                'wiz.preview-next': 'Next photo',
                'wiz.photo-shared': 'This photo is automatically used in every other category too',
                'wiz.ratio-fit': 'Matches photo',
                'wiz.photo-loading': 'Preparing photo...',
                'cmp.compare': 'Compare',
                'cmp.before': 'Before',
                'cmp.after': 'After',
                'cmp.download': 'Download Before/After',
                'wiz.empty': 'Results will appear here',
                'wiz.empty-hint': 'Upload a photo and hit Generate',
                'wiz.err-upload': 'Please upload a photo first.',
                'wiz.err-file': 'Unsupported file. Use JPG, PNG, WEBP, or HEIC.',
                'wiz.err-custom': 'Write a prompt first in Custom Studio.',
                'wiz.err-quota': 'Generation failed. This Google account may have hit its limit — switch Google accounts and try again.',
                'wiz.stopped-msg': 'Processing stopped. Click Generate to try again.',
                'wiz.retrying': 'No photo came out yet, retrying automatically ({n}/{max})...',
                'wiz.partial': '{ok} of {total} photos succeeded. The rest failed — click Generate again if you want more.',
                'wiz.err-blocked': 'This photo was blocked by the Google safety filter (not an account limit). Try another photo and generate again.',
                'int.subtle': 'Subtle',
                'int.medium': 'Medium',
                'int.strong': 'Strong',
                'int.max': 'Very Strong',
                'cat.cinematic.name': 'Cinematic Film',
                'cat.cinematic.desc': 'Hollywood movie color grades',
                'cat.forest.name': 'Nature & Forest',
                'cat.forest.desc': 'Foggy woods and nature tones',
                'cat.golden.name': 'Golden Hour & Warm',
                'cat.golden.desc': 'Warm golden sunlight',
                'cat.moody.name': 'Moody & Dark',
                'cat.moody.desc': 'Dark, somber, atmospheric',
                'cat.vintage.name': 'Vintage & Film',
                'cat.vintage.desc': 'Classic analog film emulation',
                'cat.urban.name': 'Urban & Night',
                'cat.urban.desc': 'Night city and neon light',
                'cat.aesthetic.name': 'Clean & Aesthetic',
                'cat.aesthetic.desc': 'Clean, bright, modern',
                'cat.bw.name': 'Black & White',
                'cat.bw.desc': 'Classic and dramatic monochrome',
                'cat.weather.name': 'Weather & Season',
                'cat.weather.desc': 'Mist, rain, snow, seasons',
                'cat.travel.name': 'Travel & Landscape',
                'cat.travel.desc': 'Signature destination palettes',
                'cat.food.name': 'Food & Product',
                'cat.food.desc': 'Appetizing food and product shots',
                'cat.cloud-inversion.name': 'Sea of Clouds',
                'cat.cloud-inversion.desc': 'Mountaintop above a sea of clouds: sunrise, golden sunset, blue hour, misty dawn — face stays intact',
                'cat.blue-hour-env.name': 'Blue Hour',
                'cat.blue-hour-env.desc': 'Deep-blue twilight just after sunset — face stays intact',
                'cat.ultra-wide.name': 'Ultra-Wide 0.5x',
                'cat.ultra-wide.desc': '0.5x ultra-wide smartphone lens perspective — subject stays intact',
                'cat.dslr-portra.name': 'DSLR Portra 85mm',
                'cat.dslr-portra.desc': '85mm f/1.8 bokeh + Kodak Portra 400 grade — subject stays intact',
                'cat.window-shadow.name': 'Window Light Shadow',
                'cat.window-shadow.desc': 'Warm sunlight with window-lattice shadows — subject stays intact',
                'cat.cinematic-pro.name': 'Premium Cinematic',
                'cat.cinematic-pro.desc': 'Turn ordinary photos into premium cinematic scenes: monsoon, rain, long exposure, flower field — subject stays intact',
                'cat.flash-retro.name': 'Flash & Retro Cam',
                'cat.flash-retro.desc': 'Point-and-shoot & retro flash looks: Y2K, paparazzi, Polaroid, and more — subject stays intact',
                'cat.senja-dusk.name': 'Dusk Sky',
                'cat.senja-dusk.desc': 'Turn any photo sky into dusk — golden, pink, lavender, blue gradient; darker sky but subject stays lit',
                'cat.tahun-baru.name': 'New Year',
                'cat.tahun-baru.desc': 'Give any photo a New Year mood: fireworks, countdown party, gold bokeh, first sunrise — subject stays intact',
                'wiz.step-extra': 'Additional Prompt (Optional)',
                'cat.custom.name': 'Custom Studio',
                'cat.custom.desc': 'Write your own grading prompt',
                'preset.teal-orange': 'Teal & Orange Blockbuster',
                'preset.lotr-sunrise': 'LOTR Fantasy Sunrise',
                'preset.film-noir': 'Film Noir',
                'preset.scifi-blue': 'Sci-Fi Cool Blue',
                'preset.wes-anderson': 'Wes Anderson Pastel',
                'preset.epic-hdr': 'Epic Drama HDR',
                'preset.western-dusty': 'Western Dusty',
                'preset.horror-desat': 'Horror Desaturated',
                'preset.kodak-cinema': 'Kodak Vision3 Cinema',
                'preset.fuji-cinema': 'Fujifilm Cinematic',
                'preset.dramatic-relight': 'Dramatic Relight',
                'preset.dense-fog': 'Dense Fog',
                'preset.dense-warm-fog': 'Dense Warm Fog',
                'preset.foggy-forest': 'Foggy Forest',
                'preset.enchanted-emerald': 'Enchanted Emerald',
                'preset.rainforest': 'Tropical Rainforest',
                'preset.autumn-amber': 'Autumn Amber Woods',
                'preset.misty-pine': 'Misty Pine Morning',
                'preset.jungle-moss': 'Deep Jungle Moss',
                'preset.warm-foggy-forest': 'Warm Foggy Forest',
                'preset.moody-rainforest': 'Moody Rainforest',
                'preset.forest-river-green': 'Forest River Green',
                'preset.golden-sunrise': 'Golden Sunrise',
                'preset.sunset-glow': 'Sunset Glow',
                'preset.honey-tone': 'Honey Warm Tone',
                'preset.amber-backlight': 'Amber Backlight',
                'preset.desert-gold': 'Desert Gold',
                'preset.beach-evening': 'Warm Beach Evening',
                'preset.sunset-dream-haze': 'Sunset Dream Haze',
                'preset.dreamy-golden': 'Dreamy Golden Hour',
                'preset.honey-gold-cinematic': 'Honey Gold Cinematic',
                'preset.nostalgic-film-warmth': 'Nostalgic Film Warmth',
                'preset.dark-matte': 'Dark Moody Matte',
                'preset.midnight-blue': 'Midnight Blue',
                'preset.rainy-blues': 'Rainy Blues',
                'preset.smoky-shadow': 'Smoky Shadow',
                'preset.charcoal-fade': 'Charcoal Fade',
                'preset.forest-noir': 'Deep Forest Noir',
                'preset.emerald-noir': 'Emerald Noir',
                'preset.twilight-spectrum': 'After-Rain Twilight',
                'preset.moody-green-cinema': 'Moody Green Cinema',
                'preset.kodak-portra': 'Kodak Portra',
                'preset.fuji-velvia': 'Fuji Velvia',
                'preset.cinestill-night': 'Cinestill Night',
                'preset.vhs-retro': 'VHS Retro',
                'preset.polaroid-soft': 'Polaroid Soft',
                'preset.faded-70s': '70s Faded',
                'preset.sepia-classic': 'Sepia Classic',
                'preset.kodachrome-64': 'Kodachrome 64',
                'preset.cyberpunk-neon': 'Cyberpunk Neon',
                'preset.tokyo-night': 'Tokyo Street Night',
                'preset.neon-noir': 'Neon Noir',
                'preset.city-teal': 'City Teal Glow',
                'preset.hongkong-haze': 'Hong Kong Haze',
                'preset.sodium-street': 'Streetlight Sodium',
                'preset.rainy-neon': 'Rainy Neon Reflections',
                'preset.korean-soft': 'Korean Soft Tone',
                'preset.ig-clean': 'IG Clean Bright',
                'preset.pastel-cream': 'Soft Pastel Cream',
                'preset.airy-minimal': 'Airy White Minimal',
                'preset.natural-skin': 'Natural Skin Tone',
                'preset.cafe-tone': 'Cafe Aesthetic',
                'preset.cream-beige': 'Cream Beige Editorial',
                'preset.dreamy-fantasy-airbrush': 'Dreamy Fantasy Airbrush',
                'preset.classic-mono': 'Classic Monochrome',
                'preset.high-contrast-bw': 'High Contrast B&W',
                'preset.soft-gray': 'Soft Gray Film',
                'preset.dramatic-portrait-bw': 'Dramatic Portrait B&W',
                'preset.street-doc': 'Street Documentary',
                'preset.misty-morning': 'Misty Morning',
                'preset.rainy-mood': 'Rainy Day Mood',
                'preset.winter-snow': 'Winter Snow Cool',
                'preset.spring-fresh': 'Spring Fresh Bloom',
                'preset.stormy-drama': 'Stormy Sky Drama',
                'preset.overcast-soft': 'Overcast Soft',
                'preset.tropical-vibrant': 'Tropical Vibrant',
                'preset.ocean-teal': 'Ocean Teal',
                'preset.nordic-cold': 'Nordic Cold',
                'preset.bali-jungle': 'Bali Jungle',
                'preset.alpine-crisp': 'Alpine Crisp',
                'preset.safari-warm': 'Safari Warm',
                'preset.santorini': 'Santorini Blue White',
                'preset.warm-appetizing': 'Warm Appetizing',
                'preset.bright-commercial': 'Bright Commercial',
                'preset.dark-rustic': 'Dark Rustic Food',
                'preset.fresh-vivid': 'Fresh Vivid Product',
                'preset.golden-crispy': 'Golden Crispy Warm',
                'preset.cloud-inversion': 'Sunrise Sea of Clouds',
                'preset.golden-sunset-clouds': 'Golden Sunset',
                'preset.blue-hour-clouds': 'Blue Hour',
                'preset.misty-dawn-clouds': 'Misty Dawn',
                'preset.blue-hour-env': 'Blue Hour',
                'preset.ultra-wide': 'Ultra-Wide 0.5x',
                'preset.dslr-portra': 'DSLR Portra 85mm',
                'preset.window-shadow': 'Window Light Shadow',
                'preset.senja-dusk': 'Dusk Sky',
                'preset.feature-film-grade': 'Feature Film Grade',
                'preset.monsoon-cinematic': 'Monsoon Cinematic',
                'preset.rainy-cinematic': 'Rainy Cinematic',
                'preset.long-exposure': 'Long Exposure',
                'preset.cosmos-field': 'Cosmos Flower Field',
                'preset.misty-flower-field': 'Misty Flower Field',
                'preset.y2k-digicam': 'Y2K Digicam',
                'preset.paparazzi-flash': 'Paparazzi Flash',
                'preset.kodak-gold-flash': 'Kodak Gold Flash',
                'preset.night-flash': 'Night Flash',
                'preset.golden-sidelight': 'Golden Sidelight',
                'preset.disposable-cam': 'Disposable Camera',
                'preset.iphone-flash': 'iPhone Flash',
                'preset.polaroid-flash': 'Polaroid Flash',
                'preset.party-2000s': '2000s Party Flash',
                'preset.ny-fireworks': 'Midnight Fireworks',
                'preset.ny-countdown-party': 'Countdown Party',
                'preset.ny-gold-bokeh': 'Glamour Gold Bokeh',
                'preset.ny-sparkler': 'Sparkler Glow',
                'preset.ny-first-sunrise': 'First Sunrise',
                'ratio.1:1': 'Square',
                'ratio.3:4': 'Portrait',
                'ratio.4:3': 'Classic',
                'ratio.4:5': 'IG Feed',
                'ratio.5:4': 'Large',
                'ratio.2:3': 'Photo',
                'ratio.3:2': 'DSLR',
                'ratio.9:16': 'Story',
                'ratio.16:9': 'Wide',
                'ratio.21:9': 'Cinema',
                'login.sub': 'Log in with your purchase email',
                'login.email-placeholder': 'Purchase email...',
                'login.btn': 'Log In',
                'login.loading': 'Checking access...',
                'login.buy-title': "Don't have access yet?",
                'login.buy-lynk': 'Buy on Lynk.id',
                'login.buy-mayar': 'Buy on Mayar',
                'login.err-format': 'Invalid email format.',
                'login.err-conn': 'Connection failed. Check your internet and try again.',
                'login.session-ended': 'Session ended! This account is being used on another device. You will be returned to the login page.'
            }
        };
        function detectDefaultLang() {
            try {
                const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
                const ID_ZONES = ['Asia/Jakarta','Asia/Pontianak','Asia/Makassar','Asia/Jayapura'];
                if (ID_ZONES.includes(tz)) return 'id';
                if (tz) return 'en';
            } catch (e) {}
            return (navigator.language && navigator.language.toLowerCase().startsWith('id')) ? 'id' : 'en';
        }
        let LANG = localStorage.getItem('app_language') || detectDefaultLang();
        const t = (k) => (T[LANG] && T[LANG][k]) || T.id[k] || k;
        const BACKEND_MSG_EN = {
            'Akses tidak valid.': 'Invalid access.',
            'Akses tidak diizinkan.': 'Access not allowed.',
            'Terlalu banyak percobaan. Coba lagi 1 menit.': 'Too many attempts. Try again in 1 minute.',
            'Terjadi kesalahan server.': 'A server error occurred.',
            'Email tidak terdaftar. Gunakan email yang dipakai saat pembelian.': 'Email not registered. Use the email you used when purchasing.',
            'Masa aktif habis. Silakan perpanjang.': 'Your access period has expired. Please renew.',
            'Akun Anda tidak aktif. Silakan hubungi admin atau perpanjang.': 'Your account is inactive. Please contact the admin or renew.',
            'Akun login di perangkat lain!': 'This account is logged in on another device!',
            'Action tidak dikenal.': 'Unknown action.'
        };
        const tBackend = (msg) => (LANG === 'en' && msg && BACKEND_MSG_EN[msg]) || msg;
        function applyI18n() {
            document.documentElement.lang = LANG;
            document.title = t('app.title');
            document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n).replace('{themes}', THEME_COUNT).replace('{cats}', CAT_COUNT); });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
            document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
            document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
        }
        document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => {
            LANG = b.dataset.lang;
            localStorage.setItem('app_language', LANG);
            document.querySelectorAll('.lang-btn').forEach(x => x.classList.toggle('selected', x.dataset.lang === LANG));
            applyI18n();
        }));

        // === DATA ===
        const PRESERVE = "This is strictly a COLOR GRADING edit only. Do NOT add, remove, replace, move, or invent ANY object or element — no new trees, plants, fog banks, clouds, people, buildings, props, or scenery of any kind. Keep the original composition, subject, pose, clothing, facial features, expression, camera angle, perspective, framing, and every background element exactly identical to the source photo; only the colors, tones, contrast, and lighting mood may change. Increase overall image quality to ultra-high-definition 4K resolution with razor-sharp details, HDR enhancement, realistic textures, balanced contrast, and natural color harmony. The final result must look like the exact same photograph professionally color graded, fully photorealistic, not AI-generated artwork.";
        const INTENSITY = {
            subtle: "Apply the effect subtly and gently, a restrained and natural touch of the grade. ",
            medium: "",
            strong: "Apply the effect boldly and dramatically, deep, intense, unmistakably cinematic grading. ",
            max: "Apply the effect at MAXIMUM strength: extremely bold, heavy, deep and dramatic, push the grade and its atmosphere as far as it can go while remaining photorealistic. "
        };
        const EDITOR_TRANSFORM = "Fully transform this photo in the described style: dramatically enhance the environment, sky, vegetation, atmosphere, and lighting to match the style completely. Atmospheric elements such as fog, mist, clouds, and volumetric light rays may be added or intensified realistically, and existing background elements may be enriched, deepened, and beautified. ";
        const PRESERVE_EDITOR = "Preserve the main subject with absolute fidelity: the exact same person or people with identical faces, identity, expressions, poses, clothing, and body proportions — do not add, remove, or alter any person. Keep the same camera angle, perspective, and framing. The final result must be fully photorealistic like a premium DSLR photograph in ultra-high-definition 4K quality with razor-sharp details, HDR enhancement, realistic textures, and natural color harmony, not AI-generated artwork.";
        const PRESERVE_FOG = "Do NOT add, remove, replace, move, or invent ANY physical object — no new trees, plants, people, buildings, props, or scenery of any kind; ONLY fog, mist, atmosphere, light, and color may be changed or added. Keep the original composition, subject, pose, clothing, facial features, expression, camera angle, perspective, framing, and every background element exactly identical to the source photo. Increase overall image quality to ultra-high-definition 4K resolution with razor-sharp details, HDR enhancement, realistic textures, balanced contrast, and natural color harmony. The final result must look like the exact same photograph captured in dense fog, fully photorealistic, not AI-generated artwork.";
        const REMOVE_PEOPLE = "IMPORTANT OVERRIDE that takes priority over any earlier rule about preserving people: remove every other person from the scene except the single main subject (the most prominent person in the foreground). Keep the main subject completely identical — same face, identity, expression, pose, clothing, and position. Cleanly and photorealistically reconstruct the background, ground, and surroundings where the other people were removed, matching the existing lighting, perspective, textures, and colors, with no smears, ghosts, blurs, or leftover body parts. The final image must contain only the main subject and look like a natural, untouched photograph.";
        const CATEGORIES = [
            { id: 'cinematic', fa: 'fa-film', presets: [
                { id: 'teal-orange', name: 'Teal & Orange Blockbuster', prompt: `Transform this image with a Hollywood blockbuster teal and orange color grade. Push shadows and midtones toward rich cinematic teal, warm the skin tones and highlights toward golden orange, and add gentle film contrast with a soft anamorphic feel, ${PRESERVE}` },
                { id: 'lotr-sunrise', name: 'LOTR Fantasy Sunrise', prompt: `Edit this photo into a cinematic The Lord of the Rings style. Transform the lighting into a soft sunrise from the upper left with natural god rays, subtle volumetric lighting, gentle morning mist, and a soft cinematic lens flare. Apply a rich, natural color grade with deep greens, warm golden-hour highlights, a clean blue sky, accurate skin tones, and soft neutral shadows without an orange or yellow cast. Create an immersive fantasy atmosphere inspired by The Lord of the Rings that still looks like a genuine sunrise photograph, ${PRESERVE}` },
                { id: 'film-noir', name: 'Film Noir', prompt: `Transform this image into a classic film noir look. Apply very high contrast with crushed inky blacks, gleaming silver highlights, hard dramatic key light with deep sculpted shadows, and a cold near-monochrome palette with the faintest trace of color, ${PRESERVE}` },
                { id: 'scifi-blue', name: 'Sci-Fi Cool Blue', prompt: `Transform this image with a futuristic science-fiction color grade. Bathe the scene in cold steel blue and cyan tones, add crisp cyan rim lighting on edges, clean sterile highlights, and deep slate shadows for a high-tech cinematic atmosphere, ${PRESERVE}` },
                { id: 'wes-anderson', name: 'Wes Anderson Pastel', prompt: `Transform this image with a Wes Anderson inspired color grade. Apply flat, even lighting with a storybook pastel palette of warm butter yellows, dusty pinks, and mint accents, low contrast, and a meticulous symmetrical whimsical mood, ${PRESERVE}` },
                { id: 'epic-hdr', name: 'Epic Drama HDR', prompt: `Transform this image into an epic dramatic HDR cinematic still. Expand the dynamic range with luminous detailed highlights and deep readable shadows, add bold theatrical contrast, rich saturated yet natural colors, and a grand sweeping movie-poster atmosphere, ${PRESERVE}` },
                { id: 'western-dusty', name: 'Western Dusty', prompt: `Transform this image with a classic western film color grade. Wash the scene in dusty sunbaked amber and tan, fade the blues toward worn denim, add dry heat haze, gritty warm texture, and hard afternoon desert sunlight, ${PRESERVE}` },
                { id: 'horror-desat', name: 'Horror Desaturated', prompt: `Transform this image with an unsettling horror-movie color grade. Drain the saturation toward a sickly green-gray palette, add cold clammy shadows, a heavy dark vignette, and a tense oppressive atmosphere with dim uneasy light, ${PRESERVE}` },
                { id: 'kodak-cinema', name: 'Kodak Vision3 Cinema', prompt: `Apply a premium cinematic film-emulation color grade inspired by Kodak Vision3 25OD and Kodak 2383 print film with Leica-inspired color science. Grade toward deep emerald greens, muted earthy tones, and teal shadows with warm golden highlights, natural skin tones, gently desaturated blues, and rich color separation. Use low-contrast cinematic lighting with soft highlight roll-off, controlled dynamic range, warm highlights against cool shadows, natural light wrapping, and delicate bloom for a moody, dramatic, award-winning film look, ${PRESERVE}` },
                { id: 'fuji-cinema', name: 'Fujifilm Cinematic', prompt: `Apply a natural cinematic film-grade color transformation using color, light, and atmosphere adjustments only. Create a soft dreamy tonal haze with a subtle volumetric god-ray light quality, delicate bloom, warm golden highlights, and cool desaturated shadows. Emulate Fujifilm X-Series color science blending Classic Chrome and nostalgic negative film: soft warm highlights, slightly cool shadows, muted yet rich filmic colors, natural skin tones, gentle color separation, subtle cyan-blue tones in bright areas, and earthy tones with medium-low saturation and refined natural contrast, ${PRESERVE}` },
                { id: 'dramatic-relight', name: 'Dramatic Relight', prompt: `Apply a clearly noticeable cinematic relight color grade. Make the image visibly darker and moodier than the original with deep rich shadows, dramatic tonal depth, and a premium cinematic atmosphere. Create a sharp, luminous, concentrated glow that builds strong contrast between dark shadow regions and illuminated focal points, with bold rim-light tones, glossy highlight transitions, stronger tonal separation between blacks, midtones, and glowing whites, and selective radiant bloom on focal details only, ${PRESERVE}` },
                { id: 'feature-film-grade', name: 'Feature Film Grade', isNew: true, prompt: `Perform a premium cinematic color, lighting, and atmosphere grade while preserving the original photograph exactly. Preserve 100%: identity, face, expression, pose, skin texture, hairstyle, body proportions, clothing, accessories, objects, background, framing, camera angle, perspective, and composition. Do not add, remove, replace, or reposition anything. Create a natural high-end feature-film look with cinematic directional lighting and soft falloff, rich but controlled shadows and smooth highlights, subtle haze, realistic volumetric light, bloom, and halation, warm golden highlights with cooler neutral shadows, natural filmic contrast, medium saturation, deep clean blacks, ARRI Alexa Mini LF + Kodak Vision3 500T + Kodak 2383-inspired color science, and fine organic film grain with natural lens rendering. Maintain realistic skin texture and photographic detail. Avoid artificial HDR, oversharpening, oversaturation, plastic skin, crushed shadows, clipped highlights, or any AI-generated appearance. The final result is a luxurious, photorealistic cinematic still that looks like a frame from a high-budget feature film, with the original image completely unchanged except for professional color, lighting, atmosphere, and film rendering, ${PRESERVE}` }
            ]},
            { id: 'forest', fa: 'fa-tree', presets: [
                { id: 'dense-fog', name: 'Dense Fog', prompt: `Transform this image into a breathtaking ultra-realistic foggy masterpiece. Cover the entire environment in dense, thick, layered natural white fog with drifting mist and strong atmospheric depth, creating a mysterious and cinematic atmosphere — the fog may be added generously and realistically throughout the scene. Apply rich forest-inspired color grading with deep emerald green, dark teal, moss green, and earthy brown tones, and introduce soft volumetric light rays subtly penetrating through the fog, creating depth and realism, with a moody woodland aesthetic and professional cinematic photography grading, like a premium DSLR photograph captured during a cold heavily misty morning. ${PRESERVE_FOG}` },
                { id: 'dense-warm-fog', name: 'Dense Warm Fog', prompt: `Transform this image into a breathtaking ultra-realistic warm foggy masterpiece. Cover the entire environment in dense, thick, natural warm golden fog with layered dreamy mist and strong atmospheric depth — the fog may be added generously and realistically throughout the scene. Apply rich warm color grading with deep emerald-yellow greens, dark teal, mossy grey, and earthy brown tones, and introduce soft golden volumetric light rays glowing through the fog, like a premium DSLR photograph captured during a warm heavily misty sunrise. ${PRESERVE_FOG}` },
                { id: 'foggy-forest', name: 'Foggy Forest', prompt: `Apply a breathtaking ultra-realistic foggy forest color grade to this image. Grade the whole scene with the atmosphere of a cold misty morning: a soft white hazy tonal quality, muted low-contrast distance, and rich forest-inspired color grading with deep emerald green, dark teal, moss green, and earthy brown tones. Give the existing light a soft, diffused, gently volumetric quality, with a moody woodland aesthetic, atmospheric perspective, and professional cinematic photography grading, like a premium DSLR photograph captured on a cold misty morning, ${PRESERVE}` },
                { id: 'enchanted-emerald', name: 'Enchanted Emerald', prompt: `Apply a glowing enchanted emerald color grade to this image. Saturate the existing greens toward luminous emerald and jade, give the existing light a soft fairy-tale glow, and deepen the shadows into rich mossy tones, ${PRESERVE}` },
                { id: 'rainforest', name: 'Tropical Rainforest', prompt: `Apply a lush tropical rainforest color grade. Deepen the existing greens to saturated jungle tones, give surfaces a wet rain-soaked tonal sheen, a humid soft diffused light quality, and rich dark earth tones full of life, ${PRESERVE}` },
                { id: 'autumn-amber', name: 'Autumn Amber Woods', prompt: `Apply a warm autumn woodland color grade. Shift the existing tones toward amber, rust, copper, and gold, with the warm low-light feel of an October afternoon and cozy earthy shadows, ${PRESERVE}` },
                { id: 'misty-pine', name: 'Misty Pine Morning', prompt: `Apply a cool misty pine forest color grade. Cool the palette toward blue-green conifer tones with a soft hazy morning tonal softness, muted cold light, and a quiet Nordic wilderness stillness, ${PRESERVE}` },
                { id: 'jungle-moss', name: 'Deep Jungle Moss', prompt: `Apply a deep jungle moss color grade. Sink the palette into dark verdant greens with a soft canopy-shade light quality, moss-rich texture tones, and shadowed emerald depths, ${PRESERVE}` },
                { id: 'warm-foggy-forest', name: 'Warm Foggy Forest', prompt: `Apply a warm foggy forest color grade. Give the scene a soft warm hazy tonal atmosphere with deep emerald-yellow greens, dark teal, mossy grey-green, and earthy brown tones, a gentle golden glow in the light, and a soft volumetric warmth, like a premium DSLR photograph on a warm misty morning, ${PRESERVE}` },
                { id: 'moody-rainforest', name: 'Moody Rainforest', prompt: `Apply a cinematic dark forest color grade with cool emerald green and deep teal tones. Deepen the foggy misty tonal atmosphere, lower the overall exposure slightly, reduce the highlights, and deepen the blacks while preserving shadow detail. Desaturate warm colors except for natural skin tones. Add soft matte contrast, a subtle blue-gray haze, rich forest greens, and muted earthy browns, with soft tonal diffusion, gentle vignetting, and a moody premium rainforest ambiance, ${PRESERVE}` },
                { id: 'forest-river-green', name: 'Forest River Green', isNew: true, prompt: `Apply a deep natural forest green color grade. Enrich the existing greens into deep verdant tones with a soft yellow-green misty tonal glow, gently darken the lower area with a smooth cinematic tonal mask while keeping any existing water or river bright and natural, add soft low contrast, realistic camera colors, and a subtle film-grain finish, avoiding any HDR look or oversaturation, ${PRESERVE}` }
            ]},
            { id: 'golden', fa: 'fa-sun', presets: [
                { id: 'golden-sunrise', name: 'Golden Sunrise', prompt: `Apply a soft golden sunrise color grade. Wash the existing light in gentle pink-gold dawn tones with a delicate warm tonal haze and a fresh hopeful early-morning glow, ${PRESERVE}` },
                { id: 'sunset-glow', name: 'Sunset Glow', prompt: `Apply a rich sunset glow color grade. Saturate the existing sky and light toward deep orange, coral, and magenta dusk tones, give the subject a warm glowing edge tone, and a serene end-of-day radiance, ${PRESERVE}` },
                { id: 'honey-tone', name: 'Honey Warm Tone', prompt: `Transform this image with an all-over warm honey amber grade. Coat highlights and midtones in golden honey warmth, keep the shadows soft and brown-sugar toned, and create an inviting sun-kissed atmosphere, ${PRESERVE}` },
                { id: 'amber-backlight', name: 'Amber Backlight', prompt: `Grade this image as if warmly backlit: glowing golden edge tones on the subject, a soft luminous amber warmth across the highlights, and a radiant warm tonal haze, ${PRESERVE}` },
                { id: 'desert-gold', name: 'Desert Gold', prompt: `Transform this image with a harsh golden desert grade. Apply hot sand-gold tones across the scene, strong dry sunlight with crisp shadows, shimmering heat atmosphere, and mineral warm texture, ${PRESERVE}` },
                { id: 'beach-evening', name: 'Warm Beach Evening', prompt: `Transform this image with a warm beach evening grade. Blend soft golden sand tones with gentle turquoise water hues, low warm sun glow, salt-air haze, and a relaxed tropical dusk mood, ${PRESERVE}` },
                { id: 'sunset-dream-haze', name: 'Sunset Dream Haze', prompt: `Apply a dreamy sunset color grade with a soft cinematic dream-haze diffusion. Warm the light with soft yellow, orange, and pink sunset tones, add vibrant pastel color tints, a gentle hopeful dreamlike glow, and a Fujifilm analog film tonal finish, ${PRESERVE}` },
                { id: 'dreamy-golden', name: 'Dreamy Golden Hour', isNew: true, prompt: `Apply a soft ethereal dreamy cinematic color grade inspired by warm golden-hour sunlight filtering through leaves. Create a strong dreamy glow, creamy highlights, soft bloom around bright areas, gentle atmospheric haze, low contrast with lifted blacks, and a warm ivory, beige and muted olive palette. Use soft pastel shadows, smooth skin tones, Kodak Portra 400 inspired tones, a matte film finish, subtle film grain, a Black Pro Mist softness, and a peaceful nostalgic airy mood. Avoid oversaturation, harsh contrast, sharp clinical edges, and any HDR or artificial look, ${PRESERVE}` },
                { id: 'honey-gold-cinematic', name: 'Honey Gold Cinematic', isNew: true, prompt: `Apply a warm honey-gold cinematic color grade. Coat the highlights and midtones in soft amber sunlight and glowing golden tones, keep creamy neutral whites, add gentle orange-gold undertones, a glowing warm edge tone on the subject, a delicate luminous haze, soft diffused shadow transitions, and a slightly faded analog-film finish while preserving realistic textures and natural skin tones, ${PRESERVE}` },
                { id: 'nostalgic-film-warmth', name: 'Nostalgic Film Warmth', isNew: true, prompt: `Apply a warm nostalgic film color grade. Give the image a fine film-grain texture and a soft nostalgic quality, an intentionally soft dreamy overall focus, and subtle warm golden-hour sunlight casting a gentle diffused glow across the scene. Grade toward an earthy warm palette dominated by rich colors, soft creamy whites, and deep organic shadowing, with low contrast and a tender vintage warmth, ${PRESERVE}` }
            ]},
            { id: 'moody', fa: 'fa-moon', presets: [
                { id: 'dark-matte', name: 'Dark Moody Matte', prompt: `Transform this image with a dark moody matte grade. Lift the blacks into soft matte charcoal, mute the colors toward deep muted earth tones, lower the highlights, and create a quiet brooding editorial atmosphere, ${PRESERVE}` },
                { id: 'midnight-blue', name: 'Midnight Blue', prompt: `Transform this image with a midnight blue color grade. Push the shadows into deep navy and indigo, keep highlights cool and moonlit, and wrap the scene in a still, nocturnal blue darkness, ${PRESERVE}` },
                { id: 'rainy-blues', name: 'Rainy Blues', prompt: `Transform this image with a melancholic rainy-day grade. Apply cool desaturated blues and grays, soft overcast light, wet reflective surfaces, and a quiet introspective drizzle mood, ${PRESERVE}` },
                { id: 'smoky-shadow', name: 'Smoky Shadow', prompt: `Apply a smoky low-key color grade. Deep soft shadows with a hazy smoky tonal quality, a dim directional light feel, muted shadowy neutrals, and a mysterious dusky atmosphere, ${PRESERVE}` },
                { id: 'charcoal-fade', name: 'Charcoal Fade', prompt: `Transform this image with a near-monochrome charcoal grade. Fade the colors until only faint traces remain over deep charcoal grays, soft muted contrast, and a somber cinematic stillness, ${PRESERVE}` },
                { id: 'forest-noir', name: 'Deep Forest Noir', prompt: `Transform this image with a dark woodland noir grade. Sink the greens into black-green shadow tones, add cold dim light filtering through darkness, and create an ominous deep-forest night atmosphere, ${PRESERVE}` },
                { id: 'emerald-noir', name: 'Emerald Noir', prompt: `Transform this image with a luxurious emerald noir grade. Blend deep teal-emerald shadows with soft golden accent highlights, rich dark elegance, and a moody upscale cinematic feel, ${PRESERVE}` },
                { id: 'twilight-spectrum', name: 'After-Rain Twilight', prompt: `Apply a rare after-rain twilight color grade. Blend deep cobalt blue, rich sapphire, soft periwinkle, and muted violet tones with a cool lavender haze and moonlit cyan shadows, and let a subtle champagne-peach glow warm the lowest highlights near the horizon. Keep the transitions seamless and scientifically believable with ultra-soft optical bloom only around existing bright areas, gentle atmospheric tonal diffusion, premium shadow separation, and smooth highlight roll-off, ${PRESERVE}` },
                { id: 'moody-green-cinema', name: 'Moody Green Cinema', prompt: `Apply a moody green cinematic color grade inspired by Wong Kar-wai cinematography and subtle Kodak Portra 400 film tones. Grade toward muted melancholic greens with gentle contrast and realistic film colors, and add a soft golden sunset backlight tonal warmth blending into the cool green environment without overpowering it. Keep a poetic, serene, editorial mood with natural skin tones and soft cinematic bloom, ${PRESERVE}` }
            ]},
            { id: 'vintage', fa: 'fa-camera-retro', presets: [
                { id: 'kodak-portra', name: 'Kodak Portra', prompt: `Transform this image to emulate Kodak Portra film. Apply creamy natural skin tones, soft warm neutrals, gentle pastel saturation, fine subtle grain, and the timeless flattering warmth of professional portrait film, ${PRESERVE}` },
                { id: 'fuji-velvia', name: 'Fuji Velvia', prompt: `Transform this image to emulate Fuji Velvia slide film. Punch up the saturation with vivid deep greens, bold blues, and rich reds, crisp contrast, and the dramatic landscape-film look photographers love, ${PRESERVE}` },
                { id: 'cinestill-night', name: 'Cinestill Night', prompt: `Transform this image to emulate CineStill 800T at night. Add glowing red-orange halation around bright lights, tungsten warm-cool balance, soft film grain, and a dreamy nocturnal analog cinema feel, ${PRESERVE}` },
                { id: 'vhs-retro', name: 'VHS Retro', prompt: `Transform this image with a nostalgic VHS retro grade. Soften the focus slightly, add gentle chroma bleed and muted analog color, faint scanline texture feel, and a warm fuzzy 90s home-video atmosphere, ${PRESERVE}` },
                { id: 'polaroid-soft', name: 'Polaroid Soft', prompt: `Transform this image with a soft Polaroid instant-film grade. Wash the whites into a dreamy pale glow, mute the colors gently, lower the contrast, and add the tender faded charm of an instant photo, ${PRESERVE}` },
                { id: 'faded-70s', name: '70s Faded', prompt: `Transform this image with a faded 1970s film grade. Yellow the highlights softly, fade the blacks, mute the palette toward warm nostalgic ochres and olive tones, and add a sun-bleached vintage softness, ${PRESERVE}` },
                { id: 'sepia-classic', name: 'Sepia Classic', prompt: `Transform this image into a rich classic sepia photograph. Convert the palette to warm brown monotone with deep chocolate shadows and cream highlights, gentle aged softness, and a timeless heritage feel, ${PRESERVE}` },
                { id: 'kodachrome-64', name: 'Kodachrome 64', prompt: `Transform this image to emulate Kodachrome 64. Apply honest mid-century color with deep confident reds, warm accurate skin, restrained blues, crisp micro-contrast, and the documentary richness of classic slide film, ${PRESERVE}` }
            ]},
            { id: 'urban', fa: 'fa-city', presets: [
                { id: 'cyberpunk-neon', name: 'Cyberpunk Neon', prompt: `Apply a cyberpunk neon color grade. Electric magenta and cyan tones over deep black-blue shadows, glowing highlight accents, and a futuristic night-city mood, ${PRESERVE}` },
                { id: 'tokyo-night', name: 'Tokyo Street Night', prompt: `Apply a Tokyo night street color grade. Warm neon-sign glow tones mixed with teal-pink highlight tints, a soft night-haze tonal quality, and an electric metropolitan energy, ${PRESERVE}` },
                { id: 'neon-noir', name: 'Neon Noir', prompt: `Transform this image with a neon noir grade. Keep the scene in deep cinematic darkness pierced by a single vivid neon accent color, hard shadows, moody rim light, and a stylish crime-thriller atmosphere, ${PRESERVE}` },
                { id: 'city-teal', name: 'City Teal Glow', prompt: `Transform this image with a clean modern city grade. Cool the glass and concrete toward polished teal, balance warm interior lights against blue-hour sky, and create a sleek contemporary urban look, ${PRESERVE}` },
                { id: 'hongkong-haze', name: 'Hong Kong Haze', prompt: `Apply a humid Hong Kong haze color grade. Blend warm green-yellow glow tones with a dense atmospheric tonal softness, layered cinematic depth, and a nostalgic Asian metropolis mood, ${PRESERVE}` },
                { id: 'sodium-street', name: 'Streetlight Sodium', prompt: `Transform this image with an orange sodium streetlight grade. Bathe the night scene in monochromatic amber lamplight, deep brown shadows, soft pooled light, and a lonely late-night street atmosphere, ${PRESERVE}` },
                { id: 'rainy-neon', name: 'Rainy Neon Reflections', prompt: `Apply a rainy neon color grade. Cool blue night base tones with vivid neon color accents and a wet, glossy reflective tonal feel across dark surfaces, ${PRESERVE}` }
            ]},
            { id: 'aesthetic', fa: 'fa-wand-magic-sparkles', presets: [
                { id: 'korean-soft', name: 'Korean Soft Tone', prompt: `Transform this image with a bright Korean soft tone grade. Lift the exposure into airy brightness, apply soft pastel skin tones, gentle low contrast, creamy whites, and a fresh dreamy K-aesthetic cleanliness, ${PRESERVE}` },
                { id: 'ig-clean', name: 'IG Clean Bright', prompt: `Transform this image with a clean bright social-media grade. Brighten the whites crisply, add a gentle saturation boost, balanced fresh tones, subtle clarity, and an effortlessly polished feed-ready look, ${PRESERVE}` },
                { id: 'pastel-cream', name: 'Soft Pastel Cream', prompt: `Transform this image with a soft pastel cream grade. Wash the palette in cream, blush, and pale butter tones, soften the light into a gentle glow, and create a tender airy pastel atmosphere, ${PRESERVE}` },
                { id: 'airy-minimal', name: 'Airy White Minimal', prompt: `Transform this image with a high-key airy minimal grade. Push the scene toward luminous clean whites, feather-soft shadows, restrained neutral tones, and a calm gallery-like minimalist brightness, ${PRESERVE}` },
                { id: 'natural-skin', name: 'Natural Skin Tone', prompt: `Transform this image with a true-to-life natural grade. Perfect the skin tones to accurate healthy warmth, balance the whites cleanly, keep colors honest and flattering, with soft professional portrait light, ${PRESERVE}` },
                { id: 'cafe-tone', name: 'Cafe Aesthetic', prompt: `Transform this image with a cozy cafe aesthetic grade. Warm the palette toward latte browns and caramel light, soft window-light glow, muted comfortable tones, and an intimate coffee-shop warmth, ${PRESERVE}` },
                { id: 'cream-beige', name: 'Cream Beige Editorial', prompt: `Transform this image with a muted beige editorial grade. Desaturate gently toward warm greige and sand tones, soft diffused light, quiet elegant contrast, and a high-fashion magazine calmness, ${PRESERVE}` },
                { id: 'dreamy-fantasy-airbrush', name: 'Dreamy Fantasy Airbrush', isNew: true, prompt: `Apply a dreamy soft-focus fantasy color grade. Wash the scene in smoky blue-gray tones with diffused glowing highlights, soft ethereal bloom, delicate starburst glints on existing bright points, and hazy softly diffused edges. Lower the contrast into an airy misty softness with a nostalgic ethereal early-2000s fantasy-photography mood, keeping skin tones natural, ${PRESERVE}` }
            ]},
            { id: 'bw', fa: 'fa-circle-half-stroke', presets: [
                { id: 'classic-mono', name: 'Classic Monochrome', prompt: `Transform this image into a balanced classic black and white photograph. Apply rich silver-gelatin tonality with detailed midtones, deep but open shadows, luminous highlights, and timeless monochrome elegance, ${PRESERVE}` },
                { id: 'high-contrast-bw', name: 'High Contrast B&W', prompt: `Transform this image into a punchy high-contrast black and white. Drive the blacks deep and the whites bright, carve out bold graphic shapes with hard tonal separation and striking dramatic impact, ${PRESERVE}` },
                { id: 'soft-gray', name: 'Soft Gray Film', prompt: `Transform this image into a low-contrast gray film black and white. Compress the tones into gentle silvery grays, soft delicate light, fine grain, and a quiet contemplative analog softness, ${PRESERVE}` },
                { id: 'dramatic-portrait-bw', name: 'Dramatic Portrait B&W', prompt: `Transform this image into a chiaroscuro black and white portrait style. Sculpt the subject with strong directional light against deep darkness, rich skin texture detail, and intense classical drama, ${PRESERVE}` },
                { id: 'street-doc', name: 'Street Documentary', prompt: `Transform this image into a gritty documentary street black and white. Add pronounced film grain, raw honest contrast, textured urban tonality, and the candid energy of classic reportage photography, ${PRESERVE}` }
            ]},
            { id: 'weather', fa: 'fa-cloud-rain', presets: [
                { id: 'misty-morning', name: 'Misty Morning', prompt: `Apply a soft misty morning color grade. Cool fresh tones with a gentle white hazy tonal softness, diffused pale light, a dew-soft atmosphere, and tranquil early-morning quietness, ${PRESERVE}` },
                { id: 'rainy-mood', name: 'Rainy Day Mood', prompt: `Apply an overcast rainy-day color grade. Muted cool gray-blue palette, soft diffused cloud light, a gentle glistening tonal sheen on existing surfaces, and a cozy melancholic rain mood, ${PRESERVE}` },
                { id: 'winter-snow', name: 'Winter Snow Cool', prompt: `Apply a cool winter color grade. Shift the light toward crisp white-blue snow tones with frosty clarity, soft cold shadows, a gentle wintry tonal haze, and serene stillness, ${PRESERVE}` },
                { id: 'spring-fresh', name: 'Spring Fresh Bloom', prompt: `Apply a fresh spring bloom color grade. Brighten toward tender greens and soft pink accent tints, clear gentle sunlight tones, dewy freshness, and an optimistic new-season vitality, ${PRESERVE}` },
                { id: 'stormy-drama', name: 'Stormy Sky Drama', prompt: `Apply a dramatic stormy color grade. Push the existing sky and light toward deep slate and steel tones with brooding pre-storm contrast and powerful atmospheric tension, ${PRESERVE}` },
                { id: 'overcast-soft', name: 'Overcast Soft', prompt: `Transform this image with an even overcast grade. Wrap the scene in soft shadowless cloud light, calm neutral tones with gentle depth, low quiet contrast, and a peaceful muted-day softness, ${PRESERVE}` }
            ]},
            { id: 'travel', fa: 'fa-earth-asia', presets: [
                { id: 'tropical-vibrant', name: 'Tropical Vibrant', prompt: `Transform this image with a vibrant tropical grade. Saturate toward turquoise water, lime palms, and sun-bright color, crisp holiday light, and an energetic paradise-postcard vividness, ${PRESERVE}` },
                { id: 'ocean-teal', name: 'Ocean Teal', prompt: `Transform this image with a deep ocean teal grade. Push the waters and shadows toward rich marine teal, keep foam and highlights clean white, add sea-air clarity and a refreshing coastal depth, ${PRESERVE}` },
                { id: 'nordic-cold', name: 'Nordic Cold', prompt: `Transform this image with an icy Nordic grade. Cool the palette to pale glacial blues and clean grays, minimal muted tones, thin crisp northern light, and a stark beautiful Scandinavian calm, ${PRESERVE}` },
                { id: 'bali-jungle', name: 'Bali Jungle', prompt: `Transform this image with a lush Bali jungle grade. Warm the greens into tropical richness, add golden humid light filtering through palms, earthy volcanic tones, and an exotic island-retreat serenity, ${PRESERVE}` },
                { id: 'alpine-crisp', name: 'Alpine Crisp', prompt: `Transform this image with a crisp alpine grade. Apply thin-air mountain clarity, cool clean blues and stone grays with bright snow accents, sharp fresh light, and an invigorating high-altitude purity, ${PRESERVE}` },
                { id: 'safari-warm', name: 'Safari Warm', prompt: `Transform this image with a dry savanna safari grade. Wash the scene in golden grass tones, dusty warm earth, low amber sun, soft heat haze, and a wild expansive African-plain atmosphere, ${PRESERVE}` },
                { id: 'santorini', name: 'Santorini Blue White', prompt: `Transform this image with a Mediterranean Santorini grade. Brighten the whites to sunlit purity against vivid Aegean blue accents, clear coastal light, warm stone touches, and a breezy island freshness, ${PRESERVE}` }
            ]},
            { id: 'food', fa: 'fa-utensils', presets: [
                { id: 'warm-appetizing', name: 'Warm Appetizing', prompt: `Transform this image with a warm appetizing food grade. Enrich the reds, oranges, and golden browns, add a soft delicious glow, gentle steam-warm atmosphere, and mouth-watering inviting tones, ${PRESERVE}` },
                { id: 'bright-commercial', name: 'Bright Commercial', prompt: `Transform this image with a clean bright commercial product grade. Apply crisp studio-white light, accurate vivid product color, polished clean shadows, and a professional advertising freshness, ${PRESERVE}` },
                { id: 'dark-rustic', name: 'Dark Rustic Food', prompt: `Transform this image with a dark rustic food grade. Set the scene in moody low-key light over dark wood tones, rich deep shadows, warm candle-like highlights on textures, and an artisanal restaurant drama, ${PRESERVE}` },
                { id: 'fresh-vivid', name: 'Fresh Vivid Product', prompt: `Transform this image with a fresh vivid grade. Boost crisp natural saturation, cool clean brightness, dewy fresh texture detail, and an energetic healthy market-fresh appeal, ${PRESERVE}` },
                { id: 'golden-crispy', name: 'Golden Crispy Warm', prompt: `Transform this image with a golden crispy food grade. Deepen the fried golden-brown tones, add sizzling warm light, crunchy texture emphasis, and an irresistible comfort-food warmth, ${PRESERVE}` }
            ]},
            { id: 'cloud-inversion', fa: 'fa-mountain-sun', editorNative: true, isNew: true, presets: [
                { id: 'cloud-inversion', name: 'Sunrise Sea of Clouds', prompt: `Use the uploaded image strictly as the identity reference only. Treat the uploaded image exclusively as an identity reference, never as a pose, lighting, composition, or facial orientation reference unless explicitly instructed. Preserve the person's unique biological identity with absolute consistency, including facial structure, hairstyle, hairline, forehead, eyebrows, eyes, nose, lips, ears, beard, skin tone, facial proportions, body proportions, height, natural physique, clothing, accessories, pose, framing, perspective, camera angle and composition. Do NOT regenerate, redraw, beautify, age, de-age, reshape, replace or modify any part of the subject. Only transform the atmosphere, weather, lighting and environment. Maintain ultra-photorealism with physically accurate lighting, natural colors and realistic environmental interaction. Replace the environment with a mountain-top cloud inversion: an endless sea of clouds below, warm sunrise light, crisp mountain air, layered cloud formations, soft volumetric light rays, physically accurate perspective and natural color grading.` },
                { id: 'golden-sunset-clouds', name: 'Golden Sunset', isNew: true, prompt: `Use the uploaded image strictly as the identity reference only. Treat the uploaded image exclusively as an identity reference, never as a pose, lighting, composition, or facial orientation reference unless explicitly instructed. Preserve the person's unique biological identity with absolute consistency, including facial structure, hairstyle, hairline, forehead, eyebrows, eyes, nose, lips, ears, beard, skin tone, facial proportions, body proportions, height, natural physique, clothing, accessories, pose, framing, perspective, camera angle and composition. Do NOT regenerate, redraw, beautify, age, de-age, reshape, replace or modify any part of the subject. Only transform the atmosphere, weather, lighting and environment. Maintain ultra-photorealism with physically accurate lighting, natural colors and realistic environmental interaction. Transform the weather into a natural golden sunset with a dramatic but realistic sea of clouds filling the valleys below, warm golden sunlight illuminating the landscape, the mountain clearly visible above the clouds, soft volumetric light rays, realistic atmospheric haze, high dynamic range, natural colors, cinematic lighting, ultra-realistic, iPhone Smart HDR look without oversaturation or excessive orange tones.` },
                { id: 'blue-hour-clouds', name: 'Blue Hour', isNew: true, prompt: `Use the uploaded image strictly as the identity reference only. Treat the uploaded image exclusively as an identity reference, never as a pose, lighting, composition, or facial orientation reference unless explicitly instructed. Preserve the person's unique biological identity with absolute consistency, including facial structure, hairstyle, hairline, forehead, eyebrows, eyes, nose, lips, ears, beard, skin tone, facial proportions, body proportions, height, natural physique, clothing, accessories, pose, framing, perspective, camera angle and composition. Do NOT regenerate, redraw, beautify, age, de-age, reshape, replace or modify any part of the subject. Only transform the atmosphere, weather, lighting and environment. Maintain ultra-photorealism with physically accurate lighting, natural colors and realistic environmental interaction. Replace the environment with a mountain-top sea of clouds at blue hour just after sunset: an endless ocean of clouds below in cool blue and indigo twilight, a soft ambient glow near the horizon, gentle volumetric light, deep-blue sky gradients, crisp cool mountain air, layered cloud formations, realistic atmospheric haze, high dynamic range, physically accurate perspective and natural color grading.` },
                { id: 'misty-dawn-clouds', name: 'Misty Dawn', isNew: true, prompt: `Use the uploaded image strictly as the identity reference only. Treat the uploaded image exclusively as an identity reference, never as a pose, lighting, composition, or facial orientation reference unless explicitly instructed. Preserve the person's unique biological identity with absolute consistency, including facial structure, hairstyle, hairline, forehead, eyebrows, eyes, nose, lips, ears, beard, skin tone, facial proportions, body proportions, height, natural physique, clothing, accessories, pose, framing, perspective, camera angle and composition. Do NOT regenerate, redraw, beautify, age, de-age, reshape, replace or modify any part of the subject. Only transform the atmosphere, weather, lighting and environment. Maintain ultra-photorealism with physically accurate lighting, natural colors and realistic environmental interaction. Replace the environment with a mountain-top sea of clouds at a soft misty dawn: a calm endless ocean of clouds below wrapped in gentle low mist, pale pastel morning light, delicate soft volumetric rays, muted low-contrast tones, crisp cool air, layered cloud formations, a serene and dreamy atmosphere, physically accurate perspective and natural photorealistic color grading.` }
            ]},
            { id: 'blue-hour-env', fa: 'fa-cloud-moon', editorNative: true, presets: [
                { id: 'blue-hour-env', name: 'Blue Hour', isNew: true, prompt: `Use the uploaded image strictly as the identity reference only. Treat the uploaded image exclusively as an identity reference, never as a pose, lighting, composition, or facial orientation reference unless explicitly instructed. Preserve the person's unique biological identity with absolute consistency, including facial structure, hairstyle, hairline, forehead, eyebrows, eyes, nose, lips, ears, beard, skin tone, facial proportions, body proportions, height, natural physique, clothing, accessories, pose, framing, perspective, camera angle and composition. Do NOT regenerate, redraw, beautify, age, de-age, reshape, replace or modify any part of the subject. Only transform the atmosphere, weather, lighting and environment. Maintain ultra-photorealism with physically accurate lighting, natural colors and realistic environmental interaction. Transform the environment into blue hour just after sunset: deep blue sky gradients, cool ambient illumination, soft contrast, realistic twilight colors, and subtle artificial light reflections where appropriate.` }
            ]},
            { id: 'ultra-wide', fa: 'fa-expand', editorNative: true, presets: [
                { id: 'ultra-wide', name: 'Ultra-Wide 0.5x', isNew: true, prompt: `Preserve the person, their identity, pose, clothing, facial details, and the overall composition exactly. Transform the image into a 0.5x ultra-wide smartphone camera perspective by naturally expanding the field of view without changing the camera angle. Make the subject appear slightly smaller while revealing more of the surrounding environment. Preserve the realistic perspective distortion typical of a 13mm ultra-wide smartphone lens, with slightly stretched edges but without unnatural distortion on people. Keep the image highly photorealistic with natural lighting, realistic shadows, sharp textures, HDR details, balanced exposure, and true-to-life colors. Maintain a peaceful atmosphere and make it look like a real 0.5x ultra-wide photo taken directly from a modern smartphone, not an AI-generated one. Add subtle lens correction, natural depth, realistic optical characteristics, and high-resolution details while keeping every element authentic and untouched except for the expanded ultra-wide field of view.` }
            ]},
            { id: 'dslr-portra', fa: 'fa-camera', editorNative: true, isNew: true, presets: [
                { id: 'dslr-portra', name: 'DSLR Portra 85mm', isNew: true, prompt: `Preserve the original person, face, identity, pose, clothing, body proportions, camera angle, framing, lighting, and background exactly. Do not add, remove, or replace any objects. Keep the subject razor-sharp while applying an authentic Sony A7 IV + FE 85mm f/1.8 full-frame depth of field with creamy optical bokeh, smooth focus falloff, natural lens compression, subtle foreground blur, and progressive background blur based on distance. Avoid portrait-mode cutout edges or Gaussian blur. Preserve natural textures, lighting, perspective, and shadows. Apply cinematic Kodak Portra 400 color grading with soft HDR, gentle bloom, rich contrast, darker olive greens, warm golden highlights, faded blacks, a subtle vignette, and realistic DSLR lens rendering, 8K HDR, photorealistic, no artifacts, oversharpening, excessive saturation, text, or watermark.` }
            ]},
            { id: 'window-shadow', fa: 'fa-border-all', editorNative: true, isNew: true, presets: [
                { id: 'window-shadow', name: 'Window Light Shadow', isNew: true, prompt: `Use the uploaded image strictly as the content reference. Keep every person, face, object, product, pose, clothing, composition, camera angle, perspective, and framing exactly identical to the source photo — do NOT add, remove, move, or replace any physical object. Only transform the lighting: relight the scene with strong warm directional golden sunlight streaming in from one side, casting crisp realistic window-pane and lattice gobo shadow patterns across the subject, surfaces, and background. The shadow pattern must bend and wrap naturally over the three-dimensional shapes it falls on, with physically accurate perspective, soft penumbra edges, and believable light falloff. Deepen the ambient areas outside the sunbeams into moody warm shadow, add gentle golden contrast and sun-kissed highlights where the light strikes, and keep the result fully photorealistic like a real photograph taken beside a sunlit window, in ultra-high-definition detail, not AI-generated artwork.` }
            ]},
            { id: 'cinematic-pro', fa: 'fa-clapperboard', editorNative: true, isNew: true, presets: [
                { id: 'monsoon-cinematic', name: 'Monsoon Cinematic', isNew: true, prompt: `Use the uploaded photo as the exact base. Preserve the subject, pose, clothes, composition, and framing exactly — do NOT add, remove, replace, or invent any person or object. Create a premium cinematic monsoon look: dramatic layered storm clouds, soft warm sunlight breaking through, subtle natural mist, deep rich greens where vegetation exists, subtle warm earthy tones, and cinematic contrast. Keep everything photorealistic and natural — no fake fog, no oversaturation, no major changes. Moody, atmospheric, slightly bright, high-end travel photography feel.` },
                { id: 'rainy-cinematic', name: 'Rainy Cinematic', isNew: true, prompt: `Transform this image into a premium ultra-realistic cinematic photograph while strictly preserving the original subject, identity, facial features, clothing, pose, composition, camera angle, framing, background structure, and all existing objects exactly as they are. Do not replace, remove, reposition, or redesign any element of the original image. Only enhance the existing scene with realistic weather, lighting, and cinematic color grading. Add heavy natural rainfall throughout the scene with dense, highly visible rain streaks of varying sizes, distances, and motion blur, making the rainfall look continuous, realistic, and naturally affected by wind, falling at a slight angle without hiding the subject. Introduce dense natural white fog and mist across the environment while ensuring the original background remains clearly recognizable, adding multiple layers of atmospheric fog to create depth without altering the original location or scenery. Apply premium forest-inspired cinematic color grading with deep emerald green, dark teal, moss green, muted earthy brown, and cool rainy tones while maintaining realistic skin tones and the natural appearance of the original image. Enhance existing trees, plants, grass, or natural surroundings only if present — do not generate or replace the background with a different forest. Create subtle volumetric light rays softly penetrating through the fog and rainfall, producing realistic atmospheric depth. Improve HDR, dynamic range, exposure, contrast, shadows, highlights, reflections, and realistic wet lighting. Add realistic wet surfaces, soft water reflections, rain droplets, moisture, damp textures, and atmospheric haze wherever naturally appropriate, maintaining physically accurate lighting and reflections. Increase image quality to ultra-high-definition 4K with DSLR-level sharpness, photorealistic textures, balanced colors, crystal-clear details, natural depth of field, immersive atmospheric perspective, and premium cinematic photography grading. The final image should resemble a professional DSLR photograph captured during a cold, misty, heavy rainy morning while keeping the original photo completely intact except for the added weather and cinematic enhancement.` },
                { id: 'long-exposure', name: 'Long Exposure', isNew: true, prompt: `Ultra-realistic long exposure photography, cinematic composition, captured with a professional full-frame camera and wide-angle lens. Preserve the original subject, identity, face, pose, clothing, and composition exactly — do not change the person. Create smooth motion blur on all moving elements while keeping the main subject perfectly sharp and in focus: flowing light trails, silky water effect, soft cloud streaks, and natural motion blur from surrounding people or vehicles. Golden hour or blue hour lighting with rich dynamic range, volumetric light, realistic reflections, subtle lens bloom, premium color grading, high detail, crisp textures, HDR quality, natural depth of field, atmospheric mood, ultra-sharp subject, 8K resolution, Fujifilm analog film look, realistic shadows, balanced contrast, masterpiece photography.` },
                { id: 'cosmos-field', name: 'Cosmos Flower Field', isNew: true, prompt: `Using the uploaded photo as the main reference, create a dreamy, ethereal portrait in a cosmos flower field while preserving the subject's identity, face, pose, clothing, and body proportions exactly — do not change the person. Soft-focused flowers in the foreground partially cover the subject, creating depth. The subject remains gently blurred with a natural expression. Shallow depth of field, heavy bokeh, soft daylight, pastel pink and white tones, vintage film look, subtle grain, romantic and nostalgic mood.` },
                { id: 'misty-flower-field', name: 'Misty Flower Field', isNew: true, prompt: `Using the uploaded photo as the base, transform it into a dreamy misty flower-field environment with a cinematic colour grade while preserving the subject's identity, face, body proportions, clothing, and natural details exactly — do not change, distort, or replace the person. Replace and blend the background with a dense field of purple, lavender and soft pink wildflowers, rich natural green foliage, rolling misty hills, and a soft hazy sky, matching a natural depth, perspective, and atmospheric feel. Apply warm golden-hour light with subtle cool mist, deep natural greens, muted purple and pink flower tones, soft highlights, gentle contrast, and cinematic film-like tones. Keep skin tones completely natural and separate from the environmental grading. Photorealistic, seamless integration, natural shadows and light interaction, realistic depth, premium cinematic photography. No AI look, plastic skin, HDR, oversaturation, fake bokeh, distorted flowers, or altered identity.` }
            ]},
            { id: 'flash-retro', fa: 'fa-bolt', editorNative: true, isNew: true, presets: [
                { id: 'y2k-digicam', name: 'Y2K Digicam', isNew: true, prompt: `Apply a Canon PowerShot ELPH (IXUS) early-2010s point-and-shoot JPEG look to the uploaded photo while preserving the original subject, pose, facial structure, outfit, and background exactly. Simulate the ELPH built-in direct on-camera flash: strong frontal pop with fast falloff, bright specular highlights on skin, fabric, and metal, slight warm glowing highlight clipping typical of small-sensor JPEGs, while keeping skin tones realistic and defined shadows under facial contours and cast behind the subject. Keep the background one stop darker with a warm ambient glow. Match ELPH rendering: deep depth of field, crisp in-camera sharpening, mild noise-reduction smudge in midtones, compact-sensor micro-contrast, warm tungsten-leaning white balance mixed with flash neutrality, rich blacks, high contrast, and mild saturation. Add faint digital noise and a subtle edge vignette / flash falloff — candid editorial, not cinematic. Enhance stray hair strands lit by the flash. Upscale the photo with detail enhancement. Do not change the face, hair, expression, pose, composition, or background.` },
                { id: 'paparazzi-flash', name: 'Paparazzi Flash', isNew: true, prompt: `Apply a harsh, direct paparazzi-style on-camera flash to the uploaded photo while preserving the original subject's face, hair, expression, pose, outfit, and background exactly. Simulate a professional DSLR-mounted spotlight fired at full power from close range: intense frontal burst with bright specular highlights on skin, hair, and any reflective surfaces, hard-edged shadows cast directly behind and beneath the subject, and rapid light falloff making the background go noticeably darker. Blow out subtle highlight areas on the forehead, nose tip, and cheekbones to mimic real paparazzi overexposure while keeping facial features fully readable. Add a slight red-eye glow in the pupils if the eyes are visible. Maintain a cool-neutral white balance typical of undiffused flash in nighttime or indoor settings. Keep skin texture raw and untouched — no smoothing, no beauty filter. Add faint motion blur to the edges only to simulate a fast-captured candid moment. Upscale with enhanced sharpness and detail. Hard rule: do not change the face, hair, expression, pose, composition, or background.` },
                { id: 'kodak-gold-flash', name: 'Kodak Gold Flash', isNew: true, prompt: `Apply an editorial Kodak Gold film aesthetic to the uploaded photo while preserving the original subject, pose, and background structure. Render as if shot on a Kodak Gold film camera with natural film grain, soft texture, and slightly muted yet warm color tones. For indoor or nighttime settings, use direct on-camera flash: bright, frontal illumination hitting the subject's skin and surfaces, creating crisp highlights, gentle specular shine, and subtle but visible shadow falloff behind them. For daytime outdoor scenes, use strong natural sunlight: directional sun striking the subject with warm highlights, soft glow on skin, and controlled contrast. In both cases, keep the subject brighter and more prominent while the background falls slightly darker and less saturated, adding depth and editorial focus. Maintain realistic skin tones, soft shadow edges, mild vignetting, and authentic film color response. Upscale to 2K resolution with enhanced detail, sharpness on the subject, and organic grain. Hard rule: do not change the face, hair, expression, posture, composition, or background.` },
                { id: 'night-flash', name: 'Night Flash', isNew: true, prompt: `Apply a bold night-flash aesthetic to the photo and remove iPhone light glares, starburst patterns, light scattering, and diffraction spikes from night lights, while fully preserving the original detail of the photo unchanged except for lighting, glow, and color mood. Do not brighten the background. Render direct on-camera flash on the skin with strong light-shadow contrast and natural texture. Add a strong glowing highlight on the cheekbones, nose bridge, lips, and hair strands. Maintain clear separation between bright areas and soft, deep shadows to create a cinematic high-contrast mood. Inject a subtle neon bloom, tight haze, and a thin layer of atmospheric glow around the subject. Render skin with luminous translucency and a gentle peachy tone. Enhance stray hair strands backlit by the flash. Blow out subtle highlight areas on the forehead, nose tip, and cheekbones while keeping the pupils readable if the eyes are visible. Maintain a cool-neutral white balance typical of undiffused flash in nighttime or indoor settings. Keep skin texture raw and untouched — no smoothing, no beauty filter. Upscale the image with enhanced sharpness and detail if blurred. Hard rule: do not change the face, hair, expression, pose, composition, or background.` },
                { id: 'golden-sidelight', name: 'Golden Sidelight', isNew: true, prompt: `Apply warm frontal side sunlight to the uploaded photo while fully preserving every original detail unchanged except for lighting, glow, and color mood. Strike the subject with soft directional golden side light, gentle warm highlights, and a natural sun-kissed glow, while keeping realistic contrast and shadow falloff. Enhance stray hair strands backlit by the light. Strengthen facial definition with high-detail upscaling without altering features. Hard rule: do not change the face, hair, pose, background structure, or composition.` },
                { id: 'disposable-cam', name: 'Disposable Camera', isNew: true, prompt: `Apply a Fujifilm QuickSnap disposable camera aesthetic to the uploaded photo while preserving the original subject, pose, facial structure, and background. Simulate the fixed plastic lens with slight soft focus, mild barrel distortion at the edges, and a subtle warm-green color cast typical of Fuji 400 film. Add a direct built-in flash: a small, harsh frontal pop that creates bright but slightly uneven illumination across the subject with visible falloff at the edges of the frame. Include realistic film grain, slight overexposure on skin highlights, muted but warm shadows, and a faint light leak or subtle orange haze creeping in from one corner. Keep the background underexposed and slightly out of focus. Render with authentic analog texture — no digital sharpness, no clean lines. Add faint orange timestamp text in the bottom-right corner with a date in MM/DD/YYYY format. Upscale while preserving the lo-fi film texture. Hard rule: do not change the face, hair, expression, pose, composition, or background.` },
                { id: 'iphone-flash', name: 'iPhone Flash', isNew: true, prompt: `Apply a realistic smartphone flash lighting effect to the uploaded photo while strictly preserving the original subject's face, identity, pose, framing, and background exactly as captured. The original image was taken without flash — simulate a phone flash firing from a small LED source near the phone camera, not a large camera strobe. Add a compact, controlled flash light that illuminates the skin evenly with soft but defined highlights on the cheekbones, nose bridge, lips, shoulders, and arms, with a natural falloff into shadow. The flash must NOT obscure, wash out, or block the face. Avoid large white flare circles or exaggerated hotspots crossing the eyes, nose, or mouth. If visible, flash reflections should appear slightly off-axis, subtle and realistic, never centered over facial features. Keep the background lighting unchanged and dark; the flash should primarily affect the subject and nearby reflective areas only. Hard rule: do not change the face, hair, expression, pose, composition, or background.` },
                { id: 'polaroid-flash', name: 'Polaroid Flash', isNew: true, prompt: `Apply a vintage Polaroid 600 instant camera flash aesthetic to the uploaded photo while preserving the original subject's face, hair, expression, pose, outfit, and background exactly. Simulate the Polaroid built-in flash bar: a slightly warm, diffused frontal pop with soft highlight rolloff on skin, gentle specular highlights, and a creamy shadow falloff behind the subject. Render with authentic Polaroid film color science: slightly faded highlights, rich but muted midtones, creamy warm whites, soft cyan-blue shadows, and a subtle overall warmth. Add gentle film grain, slight softness across the entire image as if shot through a plastic lens, mild vignetting darkening the corners, and a faint dusty texture overlay. Keep the background slightly underexposed with warm ambient tones bleeding through. Render skin with a soft, luminous quality — glowy but not retouched. Upscale while maintaining the dreamy analog softness. Hard rule: do not change the face, hair, expression, pose, composition, or background.` },
                { id: 'party-2000s', name: '2000s Party Flash', isNew: true, prompt: `Apply an early-2000s house party digital camera flash aesthetic to the uploaded photo while preserving the original subject's face, hair, expression, pose, outfit, and background exactly. Simulate a cheap compact digital camera from 2003-2008 with direct on-camera flash: harsh, overblown frontal light with hot white highlights on the forehead, nose, and cheekbones, deep unflattering shadows under the chin and behind the subject, and complete background darkness beyond the flash range. Add a visible red-eye effect in the pupils, slight motion blur on the edges if the subject was caught mid-movement, oversaturated warm skin tones, and a faint yellowish color cast from mixed tungsten ambient. Include slight lens flare and blown-out reflections on any jewelry, glasses, or glossy surfaces. Render with that unmistakable low-megapixel early digital look — grainy but sharp in the center, soft at the edges. Upscale while preserving the lo-fi digital texture. Hard rule: do not change the face, hair, expression, pose, composition, or background.` }
            ]},
            { id: 'senja-dusk', fa: 'fa-cloud-sun', editorNative: true, isNew: true, presets: [
                { id: 'senja-dusk', name: 'Senja Dusk', isNew: true, prompt: `Use the uploaded photo as the exact base and content reference. Keep every person, face, identity, pose, clothing, object, composition, camera angle, perspective, and framing exactly identical to the source photo — do NOT add, remove, move, replace, or invent any physical object or person. Only transform the sky, atmosphere, and lighting. Turn the sky into ultra-realistic clouds at dusk with no visible sun, just a natural sky gradient from golden yellow and soft orange on the horizon to pink, lavender, and deep blue overhead. Keep the sky about 20% darker while keeping the people and foreground well-lit with natural lighting and realistic detail. Add soft atmospheric haze, cinematic HDR, smooth tonal transitions, rich natural green tones where vegetation exists, subtle light blooms, DSLR quality, premium landscape photography, 8K, fully photorealistic and natural without any AI-generated look.` }
            ]},
            { id: 'tahun-baru', fa: 'fa-champagne-glasses', editorNative: true, isNew: true, presets: [
                { id: 'ny-fireworks', name: 'Midnight Fireworks', isNew: true, prompt: `Use the uploaded photo as the exact base. Preserve every person's identity, face, expression, hair, pose, body proportions, and clothing exactly, and keep the composition, camera angle, and framing unchanged. Do not add or remove people in the foreground. Turn the scene into New Year's midnight: change the sky to a deep clear night sky filled with several large realistic fireworks bursting at different distances and heights in gold, white, soft red, and blue, with fine spark trails and thin drifting smoke lit from within. If no sky is visible, show the fireworks softly out of focus through existing windows or openings, or as colored light glow on the background. Relight the whole scene to match the night, keeping the subject clearly visible with gentle warm and colored firework light on the face, hair edges, and shoulders, and add matching reflections on water, glass, or wet ground only where such surfaces already exist. Keep skin tones natural and the result fully photorealistic, like a real photograph taken on New Year's Eve with a full-frame camera. No text, numbers, logos, or watermarks anywhere. No plastic skin, no oversaturation, no AI-generated look.` },
                { id: 'ny-countdown-party', name: 'Countdown Party', isNew: true, prompt: `Use the uploaded photo as the exact base. Preserve every person's identity, face, expression, hair, pose, body proportions, and clothing exactly, and keep the composition, camera angle, and framing unchanged. Do not add or remove people in the foreground. Turn the setting into a lively New Year countdown party at night: gold and silver confetti and thin streamers falling through the air at varied depths, some sharp and some blurred by motion, warm string lights and a softly blurred celebrating crowd far in the background. Keep confetti away from the eyes, nose, and mouth. Relight the subject with warm party light from the front and subtle magenta and blue rim light from behind, with believable shadows and a joyful candid event-photography mood. Keep skin tones natural and the result fully photorealistic, like a real photograph taken on New Year's Eve with a full-frame camera. No text, numbers, logos, or watermarks anywhere. No plastic skin, no oversaturation, no AI-generated look.` },
                { id: 'ny-gold-bokeh', name: 'Glamour Gold Bokeh', isNew: true, prompt: `Use the uploaded photo as the exact base. Preserve every person's identity, face, expression, hair, pose, body proportions, and clothing exactly, and keep the composition, camera angle, and framing unchanged. Do not add or remove people in the foreground. Transform the background into an elegant black and gold New Year gala atmosphere: deep dark tones filled with large creamy round golden bokeh lights and a few fine floating gold glitter particles, while keeping the basic shape of the original setting. Light the subject with soft flattering warm key light and a delicate golden rim light on hair and shoulders. Use shallow 85mm depth of field, rich blacks, champagne highlights, and a luxurious editorial portrait mood. Keep skin tones natural and the result fully photorealistic, like a real photograph taken on New Year's Eve with a full-frame camera. No text, numbers, logos, or watermarks anywhere. No plastic skin, no oversaturation, no AI-generated look.` },
                { id: 'ny-sparkler', name: 'Sparkler Glow', isNew: true, prompt: `Use the uploaded photo as the exact base. Preserve every person's identity, face, expression, hair, pose, body proportions, and clothing exactly, and keep the composition, camera angle, and framing unchanged. Do not add or remove people in the foreground. Turn the scene into an intimate New Year's Eve night lit by handheld sparklers. If a hand in the photo is already visible and free, place one realistic burning sparkler in it without changing the hand pose or the fingers. Otherwise show burning sparklers softly blurred in the near foreground at the edge of the frame, without adding any new hands. Render bright white-gold cores with crisp branching sparks, short natural light trails, and a little smoke. Let the warm sparkler light fall naturally on the face and clothing with soft shadows, against a dark blue night background with small blurred lights. Keep sparks away from the face. Keep skin tones natural and the result fully photorealistic, like a real photograph taken on New Year's Eve with a full-frame camera. No text, numbers, logos, or watermarks anywhere. No plastic skin, no oversaturation, no AI-generated look.` },
                { id: 'ny-first-sunrise', name: 'First Sunrise', isNew: true, prompt: `Use the uploaded photo as the exact base. Preserve every person's identity, face, expression, hair, pose, body proportions, and clothing exactly, and keep the composition, camera angle, and framing unchanged. Do not add or remove people in the foreground. Turn the scene into the first sunrise of the new year: a clear dawn sky with the sun just above the horizon, a smooth gradient from glowing gold and peach to soft pink and pale blue, thin luminous clouds, and light morning mist in the distance. If no sky is visible, let the sunrise light enter through existing windows or openings. Relight the subject with gentle warm low sunlight and a soft golden rim, keep the face clearly lit, and create a calm, hopeful, fresh-start mood with clean colors and natural contrast. Keep skin tones natural and the result fully photorealistic, like a real photograph taken at dawn with a full-frame camera. No text, numbers, logos, or watermarks anywhere. No plastic skin, no oversaturation, no AI-generated look.` }
            ]},
            { id: 'custom', fa: 'fa-pen-ruler', presets: [] }
        ];
        const THEME_COUNT = CATEGORIES.reduce((n, c) => n + c.presets.length, 0);
        const CAT_COUNT = CATEGORIES.filter(c => c.id !== 'custom').length;

        // === HELPERS ===
        const toastEl = document.getElementById('toast');
        let toastTimer = null;
        function showToast(msg) {
            toastEl.textContent = msg;
            toastEl.classList.add('show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toastEl.classList.remove('show'), 4000);
        }

        let photoFitRatio = '3:4';
        async function fileToBase64Compressed(file) {
            const isHeif = /^image\/hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
            if (isHeif) {
                file = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 });
                if (Array.isArray(file)) file = file[0];
            }
            if (!(file instanceof Blob) || (file.type && !/^image\//.test(file.type))) throw new Error('not-image');
            const dataUrl = await new Promise((res, rej) => {
                const r = new FileReader();
                r.onload = e => res(e.target.result);
                r.onerror = () => rej(new Error('not-image'));
                r.readAsDataURL(file);
            });
            const img = await new Promise((res, rej) => {
                const i = new Image();
                i.onload = () => res(i);
                i.onerror = () => rej(new Error('not-image'));
                i.src = dataUrl;
            });
            const MAX = 1024;
            let w = img.width, h = img.height;
            if (w > MAX || h > MAX) {
                if (w > h) { h = Math.round(h * MAX / w); w = MAX; }
                else { w = Math.round(w * MAX / h); h = MAX; }
            }
            photoFitRatio = nearestRatio(w, h);
            const canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            return canvas.toDataURL('image/jpeg', 0.85).split(',')[1];
        }

        window.__isIOS = function () {
            var ua = navigator.userAgent || '';
            if (/iPad|iPhone|iPod/.test(ua)) return true;
            if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) return true;
            return false;
        };
        window.__iosShareOrSaveImage = async function (blob, filename) {
            let file = null;
            try { file = new File([blob], filename, { type: blob.type || 'image/png' }); } catch (e) { file = null; }
            if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
                try { await navigator.share({ files: [file], title: filename }); return; }
                catch (err) { if (err && err.name === 'AbortError') return; }
            }
            const url = URL.createObjectURL(blob);
            const overlay = document.createElement('div');
            overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:1rem;';
            const card = document.createElement('div');
            card.style.cssText = 'background:#1e293b;border:1px solid #334155;border-radius:1rem;max-width:420px;width:100%;padding:1.25rem;text-align:center;';
            card.innerHTML = `<p style="font-weight:700;font-size:1.05rem;color:#e2e8f0;margin-bottom:.25rem">${t('wiz.ios-save-title')}</p>`
                + `<p style="font-size:.85rem;color:#94a3b8;margin-bottom:.75rem">${t('wiz.ios-save-hint')}</p>`
                + `<img src="${url}" alt="" style="width:100%;border-radius:.6rem;-webkit-touch-callout:default;pointer-events:auto">`
                + `<button type="button" style="margin-top:1rem;width:100%;padding:.6rem;border-radius:.6rem;background:#f59e0b;color:#111;font-weight:700;border:none">${t('wiz.ios-save-close')}</button>`;
            overlay.appendChild(card);
            document.body.appendChild(overlay);
            const close = () => { overlay.remove(); URL.revokeObjectURL(url); };
            overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.tagName === 'BUTTON') close(); });
        };
        window.downloadDataURI = async function(dataUri, filename) {
            const blob = await (await fetch(dataUri)).blob();
            if (window.__isIOS && window.__isIOS()) { await window.__iosShareOrSaveImage(blob, filename); return; }
            saveAs(blob, filename);
        };
        document.addEventListener('click', async (e) => {
            const btn = e.target.closest('[data-action="download"]');
            if (!btn) return;
            e.preventDefault();
            await window.downloadDataURI(`data:image/png;base64,${btn.dataset.base64}`, btn.dataset.filename);
        }, true);

        const previewModal = document.getElementById('preview-modal');
        const previewImg = document.getElementById('preview-img');
        const previewDownload = document.getElementById('preview-download');
        const previewCompare = document.getElementById('preview-compare');
        const previewBefore = document.getElementById('preview-before');
        const compareLine = document.getElementById('compare-line');
        const compareRange = document.getElementById('compare-range');
        const compareToggle = document.getElementById('preview-compare-toggle');
        const baDownload = document.getElementById('preview-ba-download');
        const RUN_SOURCE = {};
        let previewSource = null;
        let previewReturnFocus = null;
        let previewItems = [], previewPos = 0;
        const previewNav = document.getElementById('preview-nav');
        const previewCounter = document.getElementById('preview-counter');
        function showPreviewAt(i) {
            const n = previewItems.length;
            previewNav.classList.toggle('hidden', n < 2);
            if (!n) return;
            previewPos = (i + n) % n;
            const it = previewItems[previewPos];
            previewCounter.textContent = `${previewPos + 1} / ${n}`;
            previewImg.src = `data:image/png;base64,${it.dataset.base64}`;
            previewDownload.dataset.base64 = it.dataset.base64;
            previewDownload.dataset.filename = it.dataset.filename;
        }
        function setComparePos(v) {
            const pos = Math.max(0, Math.min(100, Number(v)));
            previewBefore.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
            compareLine.style.left = `${pos}%`;
            compareRange.value = pos;
        }
        function setCompare(on) {
            previewCompare.classList.toggle('compare-off', !on);
            compareRange.classList.toggle('hidden', !on);
            compareToggle.classList.toggle('active', on);
        }
        function openPreview(b64, filename, catId, compare, items, pos) {
            previewImg.src = `data:image/png;base64,${b64}`;
            previewDownload.dataset.base64 = b64;
            previewDownload.dataset.filename = filename;
            previewSource = (catId && RUN_SOURCE[catId]) || null;
            previewBefore.src = previewSource ? `data:image/jpeg;base64,${previewSource}` : '';
            compareToggle.classList.toggle('hidden', !previewSource);
            baDownload.classList.toggle('hidden', !previewSource);
            setComparePos(50);
            setCompare(!!(compare && previewSource));
            previewItems = items || [];
            showPreviewAt(pos || 0);
            previewReturnFocus = document.activeElement;
            previewModal.classList.remove('hidden');
            document.getElementById('preview-close').focus();
        }
        function closePreview() {
            if (previewModal.classList.contains('hidden')) return;
            previewModal.classList.add('hidden');
            previewImg.src = '';
            previewBefore.src = '';
            previewItems = [];
            if (previewReturnFocus && previewReturnFocus.isConnected) previewReturnFocus.focus();
            previewReturnFocus = null;
        }
        async function downloadBeforeAfter() {
            if (!previewSource) return;
            const load = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
            const [before, after] = await Promise.all([load(`data:image/jpeg;base64,${previewSource}`), load(previewImg.src)]);
            const w = after.naturalWidth, h = after.naturalHeight;
            const stacked = w > h;
            const gap = Math.round(Math.max(w, h) * 0.008);
            const canvas = document.createElement('canvas');
            canvas.width = stacked ? w : w * 2 + gap;
            canvas.height = stacked ? h * 2 + gap : h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            const s = Math.max(w / before.naturalWidth, h / before.naturalHeight);
            const sw = w / s, sh = h / s;
            ctx.drawImage(before, (before.naturalWidth - sw) / 2, (before.naturalHeight - sh) / 2, sw, sh, 0, 0, w, h);
            const ax = stacked ? 0 : w + gap, ay = stacked ? h + gap : 0;
            ctx.drawImage(after, ax, ay, w, h);
            const fs = Math.round(Math.min(w, h) * 0.04);
            const label = (text, x, y) => {
                ctx.font = `700 ${fs}px Inter, sans-serif`;
                const pad = Math.round(fs * 0.6), bw = ctx.measureText(text).width + pad * 2, bh = Math.round(fs * 1.8);
                ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, bh / 2); else ctx.rect(x, y, bw, bh);
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.textBaseline = 'middle';
                ctx.fillText(text, x + pad, y + bh / 2);
            };
            const m = Math.round(fs * 0.8);
            label(t('cmp.before').toUpperCase(), m, m);
            label(t('cmp.after').toUpperCase(), ax + m, ay + m);
            const name = (previewDownload.dataset.filename || 'canvla.png').replace(/\.png$/, '-before-after.jpg');
            await window.downloadDataURI(canvas.toDataURL('image/jpeg', 0.92), name);
        }
        compareRange.addEventListener('input', () => setComparePos(compareRange.value));
        compareToggle.addEventListener('click', () => setCompare(previewCompare.classList.contains('compare-off')));
        baDownload.addEventListener('click', () => downloadBeforeAfter().catch(() => showToast(t('wiz.err-file'))));
        const dragCompare = (e) => {
            const r = previewCompare.getBoundingClientRect();
            setComparePos(((e.clientX - r.left) / r.width) * 100);
        };
        previewCompare.addEventListener('pointerdown', (e) => {
            if (previewCompare.classList.contains('compare-off')) return;
            previewCompare.setPointerCapture(e.pointerId);
            dragCompare(e);
        });
        previewCompare.addEventListener('pointermove', (e) => {
            if (previewCompare.hasPointerCapture(e.pointerId)) dragCompare(e);
        });
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-action="preview"], [data-action="compare"]');
            if (!btn) return;
            e.preventDefault();
            const src = btn.dataset.base64 ? btn : btn.parentElement.querySelector('[data-base64]');
            const grid = btn.closest('[id$="-results-grid"]');
            const items = grid ? [...grid.querySelectorAll('img[data-action="preview"]')] : [];
            const card = btn.closest('[id*="-card-"]');
            const pos = Math.max(0, items.findIndex(img => img.closest('[id*="-card-"]') === card));
            openPreview(src.dataset.base64, src.dataset.filename, btn.dataset.cat, btn.dataset.action === 'compare', items, pos);
        }, true);
        document.getElementById('preview-close').addEventListener('click', closePreview);
        previewModal.addEventListener('click', (e) => { if (e.target === previewModal) closePreview(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePreview(); });
        document.getElementById('preview-prev').addEventListener('click', () => showPreviewAt(previewPos - 1));
        document.getElementById('preview-next').addEventListener('click', () => showPreviewAt(previewPos + 1));
        document.addEventListener('keydown', (e) => {
            if (previewModal.classList.contains('hidden') || previewItems.length < 2 || e.target === compareRange) return;
            if (e.key === 'ArrowLeft') { e.preventDefault(); showPreviewAt(previewPos - 1); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); showPreviewAt(previewPos + 1); }
        });

        // === BUILDERS ===
        const RATIOS = ['1:1', '3:4', '4:3', '4:5', '5:4', '2:3', '3:2', '9:16', '16:9', '21:9'];
        function nearestRatio(w, h) {
            const target = Math.log(w / h);
            let best = '3:4', bestDiff = Infinity;
            RATIOS.forEach(r => {
                const [a, b] = r.split(':').map(Number);
                const diff = Math.abs(Math.log(a / b) - target);
                if (diff < bestDiff) { best = r; bestDiff = diff; }
            });
            return best;
        }

        function buildSidebar() {
            const nav = document.getElementById('sidebar-nav');
            const SECTION_BEFORE = { 'cloud-inversion': 'nav.section-editing', custom: 'nav.section-studio' };
            CATEGORIES.forEach(cat => {
                if (SECTION_BEFORE[cat.id]) {
                    const label = document.createElement('p');
                    label.className = 'text-[0.7rem] font-bold uppercase tracking-wider px-3 mt-4 mb-1';
                    label.style.color = 'var(--muted)';
                    label.dataset.i18n = SECTION_BEFORE[cat.id];
                    nav.appendChild(label);
                }
                const btn = document.createElement('button');
                btn.dataset.tab = cat.id;
                btn.className = 'main-tab-btn';
                btn.innerHTML = `<i class="fas ${cat.fa}"></i><span data-i18n="cat.${cat.id}.name"></span>${cat.isNew ? '<span class="badge-new" data-i18n="badge.new"></span>' : ''}`;
                nav.appendChild(btn);
            });
        }

        function buildPanels() {
            const main = document.getElementById('main-panels');
            CATEGORIES.forEach(cat => {
                const isCustom = cat.id === 'custom';
                const hasMode = !cat.editorNative;
                const nPreset = hasMode ? 3 : 2, nIntensity = hasMode ? 4 : 3, nRatio = isCustom ? nIntensity : nIntensity + 1, nCount = nRatio + 1;
                const stepHead = (num, key) => `<div class="flex items-center gap-2 mb-4"><div class="step-num">${num}</div><h2 class="text-lg font-bold" data-i18n="${key}"></h2></div>`;
                const modeSection = !hasMode ? '' : `
                    <div class="card p-5">
                        ${stepHead(2, 'wiz.step-mode')}
                        <div id="${cat.id}-mode-grid" class="space-y-2">
                            <button type="button" class="preset-btn selected" data-mode="grading">
                                <span class="font-bold block"><i class="fas fa-palette mr-2"></i><span data-i18n="mode.grading"></span></span>
                                <span class="text-xs opacity-80" data-i18n="mode.grading-desc"></span>
                            </button>
                            <button type="button" class="preset-btn" data-mode="editor">
                                <span class="font-bold block"><i class="fas fa-wand-magic-sparkles mr-2"></i><span data-i18n="mode.editor"></span></span>
                                <span class="text-xs opacity-80" data-i18n="mode.editor-desc"></span>
                            </button>
                        </div>
                    </div>`;
                const single = cat.presets.length === 1;
                const presetSection = isCustom ? '' : `
                    <div class="card p-5">
                        ${stepHead(nPreset, single ? 'wiz.step-extra' : 'wiz.step2')}
                        <div id="${cat.id}-preset-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-2${single ? ' hidden' : ''}">
                            ${cat.presets.map((p, i) => `<button type="button" class="preset-btn${i === 0 ? ' selected' : ''}" data-preset="${p.id}"><span data-i18n="preset.${p.id}">${p.name}</span>${p.isNew ? '<span class="badge-new" data-i18n="badge.new"></span>' : ''}</button>`).join('')}
                        </div>
                        <div class="${single ? '' : 'mt-4'}">
                            ${single ? '' : '<p class="text-sm font-semibold mb-2" style="color:var(--muted)" data-i18n="wiz.custom-label"></p>'}
                            <textarea id="${cat.id}-custom-input" rows="2" data-i18n-placeholder="wiz.custom-placeholder"></textarea>
                        </div>
                    </div>`;
                const customSection = !isCustom ? '' : `
                    <div class="card p-5">
                        ${stepHead(3, 'wiz.step2')}
                        <textarea id="${cat.id}-custom-input" rows="5" data-i18n-placeholder="wiz.custom-required"></textarea>
                    </div>`;
                const intensitySection = isCustom ? '' : `
                    <div class="card p-5">
                        ${stepHead(nIntensity, 'wiz.step3')}
                        <div id="${cat.id}-intensity-grid" class="grid grid-cols-2 gap-2">
                            <button type="button" class="opt-btn" data-intensity="subtle" data-i18n="int.subtle"></button>
                            <button type="button" class="opt-btn selected" data-intensity="medium" data-i18n="int.medium"></button>
                            <button type="button" class="opt-btn" data-intensity="strong" data-i18n="int.strong"></button>
                            <button type="button" class="opt-btn" data-intensity="max" data-i18n="int.max"></button>
                        </div>
                    </div>`;
                const panel = document.createElement('div');
                panel.id = `content-${cat.id}`;
                panel.className = 'main-content-panel hidden';
                panel.innerHTML = `
                <div class="mb-5">
                    <h2 class="text-xl sm:text-2xl font-extrabold"><i class="fas ${cat.fa} accent-text mr-2"></i><span data-i18n="cat.${cat.id}.name"></span></h2>
                    <p class="text-sm mt-1" style="color:var(--muted)" data-i18n="cat.${cat.id}.desc"></p>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <div class="space-y-5">
                        <div class="card p-5">
                            ${stepHead(1, 'wiz.step1')}
                            <div id="${cat.id}-dropzone" class="dropzone" role="button" tabindex="0" data-i18n-aria="wiz.upload-hint" aria-label="${t('wiz.upload-hint')}" data-relay-drop>
                                <div id="${cat.id}-upload-empty">
                                    <i class="fas fa-cloud-arrow-up text-3xl mb-2 accent-text"></i>
                                    <p class="text-sm font-medium" data-i18n="wiz.upload-hint"></p>
                                    <p class="text-xs mt-1" style="color:var(--muted)" data-i18n="wiz.upload-formats"></p>
                                    <p class="text-xs mt-1 hidden lg:block" style="color:var(--muted)" data-i18n="wiz.paste-hint"></p>
                                </div>
                                <div id="${cat.id}-upload-loading" class="hidden py-3">
                                    <i class="fas fa-circle-notch spin text-2xl accent-text mb-2"></i>
                                    <p class="text-sm font-medium" data-i18n="wiz.photo-loading"></p>
                                </div>
                                <div id="${cat.id}-upload-preview" class="hidden">
                                    <img id="${cat.id}-preview-img" class="rounded-lg max-h-48 mx-auto" alt="">
                                    <p class="text-xs mt-2 accent-text font-semibold" data-i18n="wiz.change-photo"></p>
                                    <p class="text-xs mt-1" style="color:var(--muted)" data-i18n="wiz.photo-shared"></p>
                                </div>
                            </div>
                            <input type="file" id="${cat.id}-upload-input" accept="image/*,.heic" class="hidden">
                        </div>
                        ${modeSection}${presetSection}${customSection}${intensitySection}
                        <div class="card p-5">
                            ${stepHead(nRatio, 'wiz.step4')}
                            <div id="${cat.id}-ratio-grid" class="grid grid-cols-2 gap-2">
                                ${RATIOS.map(r => `<button type="button" class="opt-btn${r === '3:4' ? ' selected' : ''}" data-ratio="${r}"><span class="ratio-icon" style="aspect-ratio:${r.replace(':', '/')}"></span>${r} <span data-i18n="ratio.${r}"></span><span class="ratio-fit" data-i18n="wiz.ratio-fit"></span></button>`).join('')}
                            </div>
                        </div>
                        <div class="card p-5">
                            ${stepHead(nCount, 'wiz.step5')}
                            <div id="${cat.id}-count-grid" class="count-btn-grid">
                                ${Array.from({ length: 10 }, (_, i) => `<button type="button"${i === 3 ? ' class="selected"' : ''} data-count="${i + 1}">${i + 1}</button>`).join('')}
                            </div>
                        </div>
                        <div class="card p-5">
                            <h2 class="text-lg font-bold mb-3"><i class="fas fa-user-slash accent-text mr-2"></i><span data-i18n="wiz.remove-people"></span></h2>
                            <div id="${cat.id}-removepeople-grid" class="grid grid-cols-2 gap-2">
                                <button type="button" class="opt-btn selected" data-removepeople="off" data-i18n="wiz.rp-off"></button>
                                <button type="button" class="opt-btn" data-removepeople="on" data-i18n="wiz.rp-on"></button>
                            </div>
                            <p class="text-xs mt-2" style="color:var(--muted)" data-i18n="wiz.remove-people-desc"></p>
                        </div>
                        <button type="button" id="${cat.id}-generate-btn" class="btn-generate" disabled><i class="fas fa-bolt"></i><span data-i18n="wiz.generate"></span></button>
                        <button type="button" id="${cat.id}-stop-btn" class="btn-stop hidden"><i class="fas fa-stop-circle"></i><span data-i18n="wiz.stop"></span></button>
                    </div>
                    <div class="lg:col-span-2 results-col">
                        <div class="card p-5">
                            <div class="flex items-center justify-between mb-4 gap-2">
                                <h3 class="text-lg font-bold"><i class="fas fa-images accent-text mr-2"></i><span data-i18n="wiz.results"></span></h3>
                                <button id="${cat.id}-download-all-btn" class="download-btn hidden"><i class="fas fa-download"></i><span data-i18n="wiz.download-all"></span></button>
                            </div>
                            <div id="${cat.id}-results-grid" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                <div class="col-span-2 sm:col-span-3 text-center py-14" style="color:var(--muted)">
                                    <i class="fas fa-wand-magic-sparkles text-5xl mb-3 opacity-40"></i>
                                    <p data-i18n="wiz.empty"></p>
                                    <p class="text-xs mt-1" data-i18n="wiz.empty-hint"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
                main.appendChild(panel);
            });
        }

        // === ENGINE ===
        const apiKey = "";
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${apiKey}`;
        const SAFETY = [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
            { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
            { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
        ];

        function buildPrompt(cat, state) {
            const custom = document.getElementById(`${cat.id}-custom-input`).value.trim();
            const isEditor = state.mode === 'editor';
            const rp = state.removePeople ? ` ${REMOVE_PEOPLE}` : '';
            if (cat.id === 'custom') {
                if (!custom) return null;
                return (isEditor ? `${custom}. ${PRESERVE_EDITOR}` : `${custom}, ${PRESERVE}`) + rp;
            }
            const preset = cat.presets.find(p => p.id === state.presetId);
            let p = INTENSITY[state.intensity] + preset.prompt;
            if (cat.editorNative) {
                if (custom) p += ` Additional instruction: ${custom}.`;
                return p + rp;
            }
            if (isEditor) {
                p = EDITOR_TRANSFORM + p.split(PRESERVE).join(PRESERVE_EDITOR).split(PRESERVE_FOG).join(PRESERVE_EDITOR);
            }
            if (custom) p += ` Additional instruction: ${custom}.`;
            return p + rp;
        }

        const BLOCKED_REASON = /SAFETY|PROHIBITED|BLOCKLIST|SPII/;

        async function generateSingle(cat, state, run, index, prompt) {
            const card = document.getElementById(`${cat.id}-card-${index}`);
            try {
                const payload = {
                    contents: [{ parts: [{ text: prompt }, { inlineData: { mimeType: "image/jpeg", data: run.base64 } }] }],
                    safetySettings: SAFETY,
                    generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: run.ratio } }
                };
                const response = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: state.controller.signal });
                const result = await response.json();
                const b64 = result?.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
                if (!b64) {
                    const reason = result?.promptFeedback?.blockReason || result?.candidates?.[0]?.finishReason;
                    if (reason && BLOCKED_REASON.test(reason)) state.blocked++;
                    throw new Error(`No image data${reason ? ` (${reason})` : ''}`);
                }
                state.results[index - 1] = { base64: b64, filename: `canvla-${cat.id}-${run.presetId || 'custom'}-${index}.png` };
                if (card) {
                    const fname = state.results[index - 1].filename;
                    card.innerHTML = `<img src="data:image/png;base64,${b64}" data-action="preview" data-cat="${cat.id}" data-base64="${b64}" data-filename="${fname}" class="result-img rounded-lg w-full h-auto object-cover" style="aspect-ratio:${run.ratio.replace(':', '/')}" alt="">` +
                        `<div class="flex items-center justify-center gap-2 mt-2">` +
                        `<button data-action="preview" data-cat="${cat.id}" data-base64="${b64}" data-filename="${fname}" class="preview-btn" data-i18n-title="wiz.preview" data-i18n-aria="wiz.preview" title="${t('wiz.preview')}" aria-label="${t('wiz.preview')}"><i class="fas fa-eye"></i></button>` +
                        `<button data-action="compare" data-cat="${cat.id}" class="preview-btn" data-i18n-title="cmp.compare" data-i18n-aria="cmp.compare" title="${t('cmp.compare')}" aria-label="${t('cmp.compare')}"><i class="fas fa-table-columns"></i></button>` +
                        `<button data-action="download" data-base64="${b64}" data-filename="${fname}" class="download-btn" data-i18n-title="wiz.download" data-i18n-aria="wiz.download" title="${t('wiz.download')}" aria-label="${t('wiz.download')}"><i class="fas fa-download"></i></button>` +
                        `</div>`;
                }
            } catch (err) {
                if (!err || err.name !== 'AbortError') console.error(`${cat.id} #${index}:`, err);
                if (card) card.innerHTML = '';
            }
        }

        function noteRetry(n) { showToast(t('wiz.retrying').replace('{n}', n).replace('{max}', 3)); }
        async function runGeneration(cat, state, $) {
            if (!state.base64) { showToast(t('wiz.err-upload')); return; }
            const prompt = buildPrompt(cat, state);
            if (!prompt) { showToast(t('wiz.err-custom')); return; }
            state.stopped = false;
            state.controller = new AbortController();
            state.results = [];
            const run = { base64: state.base64, ratio: state.ratio, presetId: state.presetId };
            RUN_SOURCE[cat.id] = state.base64;
            const customInput = $('custom-input');
            customInput.readOnly = true;
            state.running = true;
            const genBtn = $('generate-btn'), stopBtn = $('stop-btn'), grid = $('results-grid');
            genBtn.classList.add('hidden');
            stopBtn.classList.remove('hidden');
            if (isMobile()) stopBtn.scrollIntoView({ behavior: 'smooth', block: 'start' });
            $('download-all-btn').classList.add('hidden');
            let attempts = 0, success = 0;
            while (attempts < 3 && success === 0 && !state.stopped) {
                attempts++;
                if (attempts > 1) noteRetry(attempts);
                state.blocked = 0;
                grid.innerHTML = '';
                for (let i = 1; i <= state.count; i++) {
                    const card = document.createElement('div');
                    card.id = `${cat.id}-card-${i}`;
                    card.innerHTML = `<div class="w-full rounded-lg flex items-center justify-center" style="aspect-ratio:${run.ratio.replace(':', '/')};background:var(--panel-2)"><i class="fas fa-circle-notch spin text-2xl accent-text"></i></div>`;
                    grid.appendChild(card);
                }
                await Promise.allSettled(
                    Array.from({ length: state.count }, (_, i) => generateSingle(cat, state, run, i + 1, prompt))
                );
                grid.querySelectorAll(`[id^="${cat.id}-card-"]`).forEach(c => { if (!c.querySelector('img')) c.remove(); });
                success = state.results.filter(Boolean).length;
            }
            state.running = false;
            customInput.readOnly = false;
            genBtn.classList.remove('hidden');
            stopBtn.classList.add('hidden');
            if (success === 0 && state.stopped) {
                grid.innerHTML = `<div class="col-span-2 sm:col-span-3 text-center py-14" style="color:var(--muted)"><i class="fas fa-circle-stop text-4xl mb-3 opacity-40"></i><p data-i18n="wiz.stopped-msg">${t('wiz.stopped-msg')}</p></div>`;
            } else if (success === 0 && state.blocked === state.count) {
                showToast(t('wiz.err-blocked'));
                grid.innerHTML = `<div class="col-span-2 sm:col-span-3 text-center py-14" style="color:var(--muted)"><i class="fas fa-shield-halved text-4xl mb-3 opacity-40"></i><p data-i18n="wiz.err-blocked">${t('wiz.err-blocked')}</p></div>`;
            } else if (success === 0) {
                showToast(t('wiz.err-quota'));
                grid.innerHTML = `<div class="col-span-2 sm:col-span-3 text-center py-14" style="color:var(--muted)"><i class="fas fa-triangle-exclamation text-4xl mb-3 opacity-40"></i><p data-i18n="wiz.err-quota">${t('wiz.err-quota')}</p></div>`;
            } else {
                $('download-all-btn').classList.remove('hidden');
                if (success < state.count && !state.stopped) {
                    showToast(t('wiz.partial').replace('{ok}', success).replace('{total}', state.count));
                }
            }
        }

        const PHOTO_SETTERS = [];
        function initCategory(cat) {
            const $ = (suffix) => document.getElementById(`${cat.id}-${suffix}`);
            const state = { base64: null, presetId: cat.presets[0] ? cat.presets[0].id : null, mode: 'grading', intensity: 'medium', ratio: '3:4', count: 4, removePeople: false, results: [], stopped: false, running: false, ratioPicked: false };
            const syncPressed = (el) => el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.classList.contains('selected'))));
            const selectRatio = (r) => {
                state.ratio = r;
                $('ratio-grid').querySelectorAll('[data-ratio]').forEach(x => x.classList.toggle('selected', x.dataset.ratio === r));
                syncPressed($('ratio-grid'));
            };

            const dropzone = $('dropzone'), input = $('upload-input');
            dropzone.addEventListener('click', () => input.click());
            dropzone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
            dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
            dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
            dropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
                if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
            });
            input.addEventListener('click', (e) => { if (state.running) { e.preventDefault(); showToast(t('wiz.settings-locked')); } });
            input.addEventListener('change', (e) => { const file = e.target.files[0]; e.target.value = ''; if (file) handleFile(file); });
            PHOTO_SETTERS.push((b64) => {
                if (state.running) return;
                state.base64 = b64;
                $('preview-img').src = `data:image/jpeg;base64,${b64}`;
                $('upload-empty').classList.add('hidden');
                $('upload-preview').classList.remove('hidden');
                $('generate-btn').disabled = false;
                $('ratio-grid').querySelectorAll('[data-ratio]').forEach(x => x.classList.toggle('fit', x.dataset.ratio === photoFitRatio));
                if (!state.ratioPicked) selectRatio(photoFitRatio);
            });
            async function handleFile(file) {
                if (state.running) { showToast(t('wiz.settings-locked')); return; }
                $('upload-empty').classList.add('hidden');
                $('upload-preview').classList.add('hidden');
                $('upload-loading').classList.remove('hidden');
                try {
                    const b64 = await fileToBase64Compressed(file);
                    PHOTO_SETTERS.forEach(fn => fn(b64));
                } catch {
                    showToast(t('wiz.err-file'));
                } finally {
                    $('upload-loading').classList.add('hidden');
                    $(state.base64 ? 'upload-preview' : 'upload-empty').classList.remove('hidden');
                }
            }

            const bindGroup = (gridId, attr, apply, lockWhileRunning) => {
                const el = $(gridId);
                if (!el) return;
                el.addEventListener('click', (e) => {
                    const b = e.target.closest(`[data-${attr}]`);
                    if (!b) return;
                    if (lockWhileRunning && state.running) { showToast(t('wiz.count-locked')); return; }
                    if (state.running) { showToast(t('wiz.settings-locked')); return; }
                    apply(b.dataset[attr]);
                    el.querySelectorAll(`[data-${attr}]`).forEach(x => x.classList.toggle('selected', x === b));
                    syncPressed(el);
                });
            };
            bindGroup('mode-grid', 'mode', v => { state.mode = v; });
            bindGroup('preset-grid', 'preset', v => { state.presetId = v; });
            bindGroup('intensity-grid', 'intensity', v => { state.intensity = v; });
            bindGroup('ratio-grid', 'ratio', v => { state.ratio = v; state.ratioPicked = true; });
            bindGroup('count-grid', 'count', v => { state.count = Number(v); }, true);
            bindGroup('removepeople-grid', 'removepeople', v => { state.removePeople = v === 'on'; });
            ['mode-grid', 'preset-grid', 'intensity-grid', 'ratio-grid', 'count-grid', 'removepeople-grid'].forEach(id => { const g = $(id); if (g) syncPressed(g); });
            const customInput = $('custom-input');
            customInput.addEventListener('click', () => { if (state.running) showToast(t('wiz.settings-locked')); });

            $('generate-btn').addEventListener('click', () => runGeneration(cat, state, $));
            $('stop-btn').addEventListener('click', () => { state.stopped = true; if (state.controller) state.controller.abort(); });
            $('download-all-btn').addEventListener('click', async (e) => {
                const dlBtn = e.currentTarget;
                if (dlBtn.disabled) return;
                dlBtn.disabled = true;
                try {
                    const items = state.results.filter(Boolean);
                    if (window.__isIOS && window.__isIOS()) {
                        const files = [];
                        for (const item of items) {
                            const blob = await (await fetch(`data:image/png;base64,${item.base64}`)).blob();
                            try { files.push(new File([blob], item.filename, { type: blob.type || 'image/png' })); } catch (e) {}
                        }
                        if (files.length && navigator.canShare && navigator.canShare({ files })) {
                            try { await navigator.share({ files, title: 'Canvla AI' }); return; }
                            catch (err) { if (err && err.name === 'AbortError') return; }
                        }
                        for (const item of items) await window.downloadDataURI(`data:image/png;base64,${item.base64}`, item.filename);
                        return;
                    }
                    for (const item of items) {
                        await window.downloadDataURI(`data:image/png;base64,${item.base64}`, item.filename);
                        await new Promise(r => setTimeout(r, 300));
                    }
                } finally {
                    dlBtn.disabled = false;
                }
            });
        }

        document.addEventListener('paste', (e) => {
            const item = [...(e.clipboardData ? e.clipboardData.items : [])].find(it => it.kind === 'file' && /^image\//.test(it.type));
            const panel = document.querySelector('.main-content-panel:not(.hidden)');
            if (!item || !panel) return;
            const file = item.getAsFile();
            const input = document.getElementById(`${panel.id.replace('content-', '')}-upload-input`);
            if (!file || !input) return;
            e.preventDefault();
            const dt = new DataTransfer();
            dt.items.add(file);
            input.files = dt.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });

        // === TABS ===
        const sidebar = document.getElementById('sidebar');
        const toggleBtn = document.getElementById('toggle-sidebar');
        const topbarTitle = document.getElementById('topbar-title');
        const backdrop = document.getElementById('sidebar-backdrop');
        const isMobile = () => window.innerWidth < 1024;
        function closeMobileSidebar() {
            sidebar.classList.remove('open');
            toggleBtn.classList.remove('sidebar-open');
            backdrop.classList.add('hidden');
            toggleBtn.setAttribute('aria-expanded', 'false');
        }
        function switchTab(tab) {
            document.querySelectorAll('.main-content-panel').forEach(p => p.classList.add('hidden'));
            const panel = document.getElementById(`content-${tab}`);
            if (panel) panel.classList.remove('hidden');
            document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
            topbarTitle.dataset.i18n = tab === 'beranda' ? 'nav.home' : `cat.${tab}.name`;
            applyI18n();
            if (isMobile()) closeMobileSidebar();
            window.scrollTo({ top: 0 });
        }
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-tab]');
            if (btn) switchTab(btn.dataset.tab);
        });
        backdrop.addEventListener('click', closeMobileSidebar);
        toggleBtn.addEventListener('click', () => {
            if (isMobile()) {
                sidebar.classList.toggle('open');
                toggleBtn.classList.toggle('sidebar-open', sidebar.classList.contains('open'));
                backdrop.classList.toggle('hidden', !sidebar.classList.contains('open'));
                toggleBtn.setAttribute('aria-expanded', String(sidebar.classList.contains('open')));
            } else {
                sidebar.classList.toggle('collapsed');
                document.getElementById('main-panels').classList.toggle('expanded', sidebar.classList.contains('collapsed'));
                toggleBtn.classList.toggle('collapsed', sidebar.classList.contains('collapsed'));
                toggleBtn.setAttribute('aria-expanded', String(!sidebar.classList.contains('collapsed')));
            }
        });
        toggleBtn.setAttribute('aria-expanded', String(!isMobile()));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isMobile() && sidebar.classList.contains('open') && previewModal.classList.contains('hidden')) {
                closeMobileSidebar();
                toggleBtn.focus();
            }
        });

        // === LOGIN SYSTEM ===
        const LOGIN_CFG = {
            SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzgOFqBMpZXzBjn-fuiViFAetcMy7Ez_68VGIGlNRa9AauPQ5NF9CxlStfiAvn75qwm/exec",
            APP_SECRET: "u4i29FqSI1XhepLQngYvETKl0bzD",
            PRODUCT_ID: "canvla-ai",
            BUY_LYNK_URL: "https://lynk.id/arullagi/65dnr5oqwdok",
            BUY_MAYAR_URL: "YOUR-MAYAR-URL"
        };
        (function() {
            const overlay = document.getElementById('login-overlay');
            const emailInput = document.getElementById('login-email');
            const loginBtn = document.getElementById('login-btn');
            const errEl = document.getElementById('login-error');
            const loadingEl = document.getElementById('login-loading');
            const badge = document.getElementById('user-badge');
            let sesInterval = null;

            let deviceToken = localStorage.getItem('canvla_device');
            if (!deviceToken) {
                deviceToken = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
                localStorage.setItem('canvla_device', deviceToken);
            }

            const api = (action, email) => fetch(
                `${LOGIN_CFG.SCRIPT_URL}?action=${action}&email=${encodeURIComponent(email)}&token=${encodeURIComponent(deviceToken)}&app_secret=${encodeURIComponent(LOGIN_CFG.APP_SECRET)}&product=${LOGIN_CFG.PRODUCT_ID}`
            ).then(r => r.json());

            function showError(msg) {
                errEl.textContent = msg;
                errEl.classList.remove('hidden');
            }
            function setLoading(on) {
                loadingEl.classList.toggle('hidden', !on);
                loginBtn.disabled = on;
            }
            function clearSession() {
                localStorage.removeItem('canvla_email');
                localStorage.removeItem('canvla_name');
            }
            function openApp(nama) {
                overlay.classList.add('hidden');
                badge.classList.add('active');
                document.getElementById('user-name').textContent = nama;
                if (!sesInterval) sesInterval = setInterval(jagaSesi, 10000);
            }
            async function jagaSesi() {
                const email = localStorage.getItem('canvla_email');
                if (!email) return;
                try {
                    const d = await api('cek', email);
                    if (d.status === 'INVALID') {
                        clearInterval(sesInterval);
                        alert(t('login.session-ended'));
                        clearSession();
                        location.reload();
                    }
                } catch (e) {}
            }

            loginBtn.addEventListener('click', async () => {
                errEl.classList.add('hidden');
                const email = emailInput.value.trim().toLowerCase();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError(t('login.err-format')); return; }
                setLoading(true);
                try {
                    const d = await api('login', email);
                    if (d.status === 'SUKSES') {
                        localStorage.setItem('canvla_email', email);
                        localStorage.setItem('canvla_name', d.nama || email);
                        openApp(d.nama || email);
                    } else {
                        showError(tBackend(d.message) || t('login.err-conn'));
                    }
                } catch (e) {
                    showError(t('login.err-conn'));
                }
                setLoading(false);
            });
            emailInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') loginBtn.click(); });

            document.getElementById('logout-btn').addEventListener('click', async () => {
                const email = localStorage.getItem('canvla_email');
                clearInterval(sesInterval);
                if (email) { try { await api('logout', email); } catch (e) {} }
                clearSession();
                location.reload();
            });

            const lynkBtn = document.getElementById('buy-lynk-btn');
            const mayarBtn = document.getElementById('buy-mayar-btn');
            if (LOGIN_CFG.BUY_LYNK_URL.indexOf('YOUR-') === -1) {
                lynkBtn.classList.remove('hidden');
                lynkBtn.addEventListener('click', () => { try { window.open(LOGIN_CFG.BUY_LYNK_URL, '_blank', 'noopener'); } catch (e) {} });
            }
            if (LOGIN_CFG.BUY_MAYAR_URL.indexOf('YOUR-') === -1) {
                mayarBtn.classList.remove('hidden');
                mayarBtn.addEventListener('click', () => { try { window.open(LOGIN_CFG.BUY_MAYAR_URL, '_blank', 'noopener'); } catch (e) {} });
            }

            const savedEmail = localStorage.getItem('canvla_email');
            const savedName = localStorage.getItem('canvla_name');
            if (savedEmail && savedName) {
                setLoading(true);
                api('cek', savedEmail)
                    .then(d => {
                        setLoading(false);
                        if (d.status === 'VALID') openApp(savedName);
                        else { clearSession(); }
                    })
                    .catch(() => { setLoading(false); openApp(savedName); });
            }
        })();

        // === BOOT ===
        buildSidebar();
        buildPanels();
        CATEGORIES.forEach(initCategory);
        document.querySelectorAll('.lang-btn').forEach(x => x.classList.toggle('selected', x.dataset.lang === LANG));
        applyI18n();
        switchTab('beranda');
        // === RELAY UNGGAH (pribadi Arul — Ctrl+Alt+Shift+U) ===
        (function () {
            const APP_ID = 'canvla-ai';
            const KUNCI = 'relay_unggah_' + APP_ID;
            const JEDA = 2000;
            const ZONA = '[data-relay-drop]';
            const PEMBUNGKUS = 'label, .upload-box, .ref-slot, button, [data-relay-drop]';

            function cfg() {
                try {
                    const c = JSON.parse(localStorage.getItem(KUNCI) || 'null');
                    return (c && c.url && c.token) ? c : null;
                } catch (e) { return null; }
            }

            function kabar(pesan) {
                let el = document.getElementById('relay-kabar');
                if (!el) {
                    el = document.createElement('div');
                    el.id = 'relay-kabar';
                    el.setAttribute('role', 'status');
                    el.style.cssText = 'position:fixed;left:1rem;bottom:3.5rem;z-index:10003;max-width:min(22rem,80vw);'
                        + 'padding:.5rem .75rem;border-radius:.5rem;background:#111827;color:#f9fafb;'
                        + 'font:500 .8rem/1.35 system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.35);transition:opacity .3s';
                    document.body.appendChild(el);
                }
                el.textContent = pesan;
                el.style.opacity = '1';
                clearTimeout(el._t);
                el._t = setTimeout(() => { el.style.opacity = '0'; }, 4000);
            }

            let sasaran = null;
            document.addEventListener('click', (e) => {
                const el = e.target;
                if (!el || !el.closest) return;
                if (el.matches('input[type="file"]')) { sasaran = el; return; }
                const kotak = el.closest(PEMBUNGKUS);
                if (!kotak) return;
                const inp = kotak.querySelector('input[type="file"]');
                if (inp) sasaran = inp;
                else if (kotak.matches(ZONA)) sasaran = kotak;
            }, true);

            function terlihat(el) {
                if (!el || !el.isConnected) return false;
                if (el.offsetParent) return true;
                const r = el.getBoundingClientRect();
                return !!(r.width || r.height);
            }

            function cariSasaran() {
                if (sasaran && sasaran.isConnected) return sasaran;
                sasaran = null;
                const calon = [].slice.call(document.querySelectorAll('input[type="file"], ' + ZONA)).filter(terlihat);
                return calon.length === 1 ? calon[0] : null;
            }

            function suntik(tujuan, berkas) {
                const dt = new DataTransfer();
                for (const f of berkas) dt.items.add(f);
                if (tujuan.matches('input[type="file"]')) {
                    try { tujuan.files = dt.files; } catch (e) { return false; }
                    tujuan.dispatchEvent(new Event('input', { bubbles: true }));
                    tujuan.dispatchEvent(new Event('change', { bubbles: true }));
                    return true;
                }
                try {
                    tujuan.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
                    tujuan.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
                    return true;
                } catch (e) { return false; }
            }

            async function ambilBerkas(c, it) {
                const r = await fetch(c.url + '/unduh?key=' + encodeURIComponent(it.key), { headers: { 'X-Relay-Token': c.token } });
                if (!r.ok) throw new Error('unduh');
                const blob = await r.blob();
                return new File([blob], it.nama || ('relay-' + Date.now()), { type: it.tipe || blob.type || 'application/octet-stream' });
            }

            function buang(c, keys) {
                for (const k of keys) {
                    fetch(c.url + '/hapus?key=' + encodeURIComponent(k), { method: 'DELETE', headers: { 'X-Relay-Token': c.token } }).catch(() => {});
                }
            }

            let sibuk = false, diamkan = 0;
            async function putar() {
                const c = cfg();
                if (!c || sibuk || document.visibilityState !== 'visible') return;
                sibuk = true;
                try {
                    const r = await fetch(c.url + '/kotak?app=' + encodeURIComponent(c.app || APP_ID), { headers: { 'X-Relay-Token': c.token } });
                    if (!r.ok) return;
                    const daftar = (await r.json()).items || [];
                    if (!daftar.length) { diamkan = 0; return; }
                    const tujuan = cariSasaran();
                    if (!tujuan) {
                        if (Date.now() > diamkan) {
                            kabar(daftar.length + ' file menunggu — klik kotak upload tujuannya dulu.');
                            diamkan = Date.now() + 15000;
                        }
                        return;
                    }
                    const banyak = tujuan.matches('input[type="file"]') ? tujuan.multiple : true;
                    const antre = banyak ? daftar : daftar.slice(0, 1);
                    const berkas = [];
                    const keys = [];
                    for (const it of antre) {
                        try { berkas.push(await ambilBerkas(c, it)); keys.push(it.key); } catch (e) { /* putaran berikut */ }
                    }
                    if (!berkas.length) return;
                    if (!suntik(tujuan, berkas)) { kabar('Gagal memasukkan file ke kotak upload.'); return; }
                    buang(c, keys);
                    kabar('Masuk: ' + berkas.map((f) => f.name).join(', '));
                } catch (e) {
                    /* jaringan sesaat: diam, coba lagi putaran berikut */
                } finally { sibuk = false; }
            }

            let jam = 0;
            function hidupkan() {
                if (jam || !cfg()) return;
                jam = setInterval(putar, JEDA);
            }
            function matikan() {
                if (jam) { clearInterval(jam); jam = 0; }
            }

            let chip = null;
            function segarkanChip() {
                const c = cfg();
                if (!c) {
                    if (chip) { chip.remove(); chip = null; }
                    matikan();
                    return;
                }
                if (!chip) {
                    chip = document.createElement('button');
                    chip.id = 'relay-chip';
                    chip.type = 'button';
                    chip.style.cssText = 'position:fixed;left:1rem;bottom:1rem;z-index:10002;padding:.35rem .7rem;'
                        + 'border:0;border-radius:999px;background:#1f2937;color:#e5e7eb;cursor:pointer;'
                        + 'font:600 .75rem/1 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.3)';
                    chip.addEventListener('click', buka);
                    document.body.appendChild(chip);
                }
                chip.textContent = '⇩ Relay';
                chip.title = 'Relay unggah aktif (' + (c.app || APP_ID) + ')';
                hidupkan();
            }

            function buka() {
                if (document.getElementById('relay-panel')) return;
                const c = cfg() || {};
                const gayaField = 'width:100%;padding:.4rem;border-radius:.35rem;border:1px solid #374151;background:#1f2937;color:#f9fafb';
                const gayaChip = 'padding:.35rem .7rem;border:0;border-radius:.35rem;background:#374151;color:#e5e7eb;cursor:pointer';
                const ov = document.createElement('div');
                ov.id = 'relay-panel';
                ov.style.cssText = 'position:fixed;inset:0;z-index:10004;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:1rem';
                ov.innerHTML = '<div style="background:#111827;color:#f9fafb;border-radius:.75rem;padding:1rem;width:min(26rem,100%);font:400 .85rem/1.4 system-ui,sans-serif">'
                    + '<h3 style="margin:0 0 .6rem;font-size:.95rem">Relay unggah (pribadi)</h3>'
                    + '<label style="display:block;margin:.4rem 0 .15rem">URL relay</label>'
                    + '<input id="relay-url" autocomplete="off" spellcheck="false" style="' + gayaField + '">'
                    + '<label style="display:block;margin:.5rem 0 .15rem">Token</label>'
                    + '<input id="relay-token" type="password" autocomplete="off" style="' + gayaField + '">'
                    + '<p id="relay-msg" style="min-height:1.4em;margin:.5rem 0;color:#fbbf24;word-break:break-word"></p>'
                    + '<div style="display:flex;gap:.4rem;justify-content:flex-end;flex-wrap:wrap">'
                    + '<button id="relay-off" type="button" style="' + gayaChip + '">Matikan</button>'
                    + '<button id="relay-cancel" type="button" style="' + gayaChip + '">Tutup</button>'
                    + '<button id="relay-pair" type="button" style="' + gayaChip + '">Pasangkan</button>'
                    + '<button id="relay-save" type="button" style="padding:.35rem .7rem;border:0;border-radius:.35rem;background:#2563eb;color:#fff;cursor:pointer">Simpan &amp; uji</button>'
                    + '</div></div>';
                const url = ov.querySelector('#relay-url'), tok = ov.querySelector('#relay-token'), msg = ov.querySelector('#relay-msg');
                url.value = c.url || '';
                tok.value = c.token || '';
                let pasangId = 0;
                const tutup = () => { pasangId++; ov.remove(); segarkanChip(); };
                const alamat = () => url.value.trim().replace(/\/+$/, '');
                async function simpan() {
                    const baru = { url: alamat(), token: tok.value.trim(), app: APP_ID };
                    msg.textContent = 'menguji...';
                    try {
                        const r = await fetch(baru.url + '/ping', { headers: { 'X-Relay-Token': baru.token } });
                        const j = await r.json();
                        if (r.ok && j.ok) {
                            localStorage.setItem(KUNCI, JSON.stringify(baru));
                            tutup();
                            kabar('⇩ Relay unggah AKTIF (' + APP_ID + ')');
                            return;
                        }
                    } catch (e) { /* ditangani di bawah */ }
                    msg.textContent = 'Relay tidak terjangkau atau token salah.';
                }
                ov.querySelector('#relay-cancel').addEventListener('click', tutup);
                ov.querySelector('#relay-off').addEventListener('click', () => {
                    localStorage.removeItem(KUNCI);
                    tutup();
                    kabar('Relay unggah dimatikan.');
                });
                ov.querySelector('#relay-save').addEventListener('click', simpan);
                ov.querySelector('#relay-pair').addEventListener('click', async () => {
                    const punyaku = ++pasangId;
                    msg.textContent = 'meminta kode...';
                    try {
                        const r = await fetch(alamat() + '/pasang/mulai', { method: 'POST' });
                        const j = await r.json();
                        if (!(r.ok && j.ok)) throw new Error('mulai');
                        msg.textContent = 'Kode: ' + j.code + ' — di PC jalankan: node scripts/penarik-relay.mjs --pasang ' + j.code;
                        for (let i = 0; i < 150 && punyaku === pasangId; i++) {
                            await new Promise((res) => setTimeout(res, 2000));
                            if (punyaku !== pasangId) return;
                            const k = await fetch(alamat() + '/pasang/cek?id=' + encodeURIComponent(j.id)).then((x) => x.json()).catch(() => ({}));
                            if (k.siap && k.token) { tok.value = k.token; await simpan(); return; }
                        }
                        if (punyaku === pasangId) msg.textContent = 'Pemasangan kedaluwarsa, minta kode baru.';
                    } catch (e) {
                        if (punyaku === pasangId) msg.textContent = 'Relay tidak terjangkau.';
                    }
                });
                ov.addEventListener('click', (e) => { if (e.target === ov) tutup(); });
                document.body.appendChild(ov);
                url.focus();
            }

            document.addEventListener('keydown', (e) => {
                if (e.ctrlKey && e.altKey && e.shiftKey && e.code === 'KeyU') { e.preventDefault(); buka(); }
            });
            document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') putar(); });
            segarkanChip();
        })();
        // === END RELAY UNGGAH ===
    });
    