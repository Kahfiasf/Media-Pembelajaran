"use strict";

/* =============================================================
   KONFIGURASI
============================================================= */
const MODS = ["m1", "m2", "m3", "m4"];

// Nilai minimal (%) agar sebuah jenis soal dianggap "selesai".
// 0   = cukup mengerjakan & mengirim jawaban (default)
// 60  = harus mencapai nilai minimal 60% untuk membuka modul berikutnya
const MIN_SCORE_PCT = 0;

const STORE_KEY = "jarkom_fase_e_progress_v2";

const KIND_LABEL = { pg: "Soal Pilihan Ganda", it: "Soal Interaktif" };

/* =============================================================
   DATA — SOAL PILIHAN GANDA (20 soal / modul)
   mc(pertanyaan, jawabanBenar, salah1, salah2, salah3)
   Urutan opsi diacak otomatis setiap soal ditampilkan.
============================================================= */
const mc = (q, right, ...wrong) => ({ q, opts: [right, ...wrong], ans: 0 });

const QUIZ_DATA = {
  m1: [
    mc(
      "Apa yang dimaksud dengan jaringan komputer?",
      "Dua atau lebih perangkat komputasi yang saling terhubung untuk berbagi data dan sumber daya",
      "Satu komputer yang berdiri sendiri tanpa koneksi apa pun",
      "Komputer yang terputus dari internet",
      "Komputer yang hanya menggunakan koneksi WiFi saja",
    ),
    mc(
      "Protokol yang paling umum digunakan dalam jaringan komputer modern dan menjadi fondasi internet adalah?",
      "TCP/IP",
      "HTTP",
      "FTP",
      "SMTP",
    ),
    mc(
      "Jaringan komputer pertama yang dikembangkan oleh Departemen Pertahanan AS pada akhir 1960-an bernama?",
      "ARPANET",
      "Internet",
      "Ethernet",
      "WiFi",
    ),
    mc(
      "Salah satu manfaat utama jaringan komputer adalah?",
      "Berbagi sumber daya seperti printer dan koneksi internet",
      "Membuat komputer bekerja lebih lambat dari biasanya",
      "Mengurangi tingkat keamanan data secara keseluruhan",
      "Memperbanyak kebutuhan perangkat keras di setiap komputer",
    ),
    mc(
      "Aturan yang disepakati semua perangkat agar komunikasi dalam jaringan berjalan lancar disebut?",
      "Protokol",
      "Topologi",
      "Router",
      "Switch",
    ),
    mc(
      "ARPANET pertama kali berhasil menghubungkan empat universitas di Amerika pada tahun?",
      "1969",
      "1959",
      "1983",
      "1995",
    ),
    mc(
      "Siapakah yang memperkenalkan World Wide Web (WWW) pada era 1990-an?",
      "Tim Berners-Lee",
      "Bill Gates",
      "Alan Turing",
      "Linus Torvalds",
    ),
    mc(
      "Komputer yang bekerja sendiri tanpa terhubung ke jaringan disebut?",
      "Standalone",
      "Server",
      "Host",
      "Gateway",
    ),
    mc(
      "TCP/IP merupakan singkatan dari?",
      "Transmission Control Protocol / Internet Protocol",
      "Transfer Control Process / Internet Process",
      "Technical Communication Protocol / Internal Protocol",
      "Transmission Connection Port / Internet Port",
    ),
    mc(
      "Berikut ini yang BUKAN komponen dasar jaringan komputer adalah?",
      "Kipas pendingin pada casing komputer",
      "Media transmisi",
      "Protokol",
      "Perangkat (host)",
    ),
    mc(
      "Jaringan nirkabel (wireless) menggunakan apa sebagai media transmisinya?",
      "Gelombang radio",
      "Kabel UTP",
      "Kabel koaksial",
      "Kabel serat optik",
    ),
    mc(
      "Sebuah lab sekolah memakai satu printer yang dapat digunakan oleh seluruh komputer. Hal ini merupakan contoh manfaat?",
      "Berbagi sumber daya",
      "Skalabilitas",
      "Komunikasi efisien",
      "Backup terpusat",
    ),
    mc(
      "Windows Server dan Linux dalam konteks jaringan berperan sebagai?",
      "Sistem operasi jaringan",
      "Media transmisi",
      "Protokol komunikasi",
      "Perangkat host",
    ),
    mc(
      "Internet dapat digambarkan sebagai?",
      "Jaringan dari jaringan-jaringan kecil yang saling terhubung secara global",
      "Satu komputer raksasa milik satu perusahaan",
      "Satu kabel tunggal yang mengelilingi dunia",
      "Jaringan tertutup khusus milik pemerintah AS",
    ),
    mc(
      "TCP/IP mulai distandarisasi pada tahun?",
      "1983",
      "1969",
      "1990",
      "2000",
    ),
    mc(
      "Kemampuan jaringan untuk diperluas dengan mudah sesuai pertumbuhan kebutuhan disebut?",
      "Skalabilitas",
      "Redundansi",
      "Latensi",
      "Enkripsi",
    ),
    mc(
      "Email, pesan instan, dan video conference merupakan contoh manfaat jaringan berupa?",
      "Komunikasi yang efisien",
      "Efisiensi perangkat keras",
      "Backup terpusat",
      "Skalabilitas",
    ),
    mc(
      "Administrator melindungi dan mem-backup data seluruh pengguna dari satu server. Hal ini termasuk manfaat?",
      "Keamanan dan backup terpusat",
      "Berbagi printer",
      "Komunikasi efisien",
      "Mengurangi jumlah pengguna",
    ),
    mc(
      "Router, switch, hub, dan access point termasuk komponen jaringan yang bertugas untuk?",
      "Mengatur lalu lintas data dalam jaringan",
      "Menyimpan seluruh data pengguna",
      "Menjalankan aplikasi perkantoran",
      "Mencetak dokumen",
    ),
    mc(
      "Mengapa protokol sangat penting dalam jaringan komputer?",
      "Agar semua perangkat memiliki aturan yang sama sehingga saling memahami",
      "Agar jaringan hanya dapat digunakan oleh satu perangkat",
      "Agar kabel tidak diperlukan lagi",
      "Agar kecepatan internet menjadi tak terbatas",
    ),
  ],

  m2: [
    mc(
      "Perangkat yang menghubungkan beberapa jaringan berbeda dan menentukan rute terbaik pengiriman data adalah?",
      "Router",
      "Hub",
      "Switch",
      "NIC",
    ),
    mc(
      "Perangkat yang menyediakan koneksi nirkabel (WiFi) bagi laptop dan smartphone adalah?",
      "Access Point",
      "Modem",
      "Hub",
      "Konektor RJ-45",
    ),
    mc(
      "NIC adalah singkatan dari?",
      "Network Interface Card",
      "Network Internet Connection",
      "Node Interface Card",
      "Network Input Controller",
    ),
    mc(
      "Perbedaan utama antara Switch dan Hub adalah?",
      "Switch meneruskan data hanya ke perangkat tujuan berdasarkan MAC address, sedangkan hub ke semua port",
      "Hub lebih cepat dari switch dalam mengirim data",
      "Switch tidak dapat digunakan pada jaringan LAN",
      "Hub mengenal MAC address sedangkan switch tidak",
    ),
    mc(
      "Fungsi utama modem dalam jaringan adalah?",
      "Mengubah sinyal digital menjadi analog untuk ditransmisikan, dan sebaliknya",
      "Menghubungkan perangkat secara nirkabel",
      "Membagi jaringan menjadi beberapa segmen",
      "Menyimpan data jaringan secara permanen",
    ),
    mc(
      "Kata \"modem\" berasal dari singkatan?",
      "Modulator-Demodulator",
      "Model-Demand",
      "Module-Memory",
      "Mobile-Demodulation",
    ),
    mc(
      "Hub meneruskan data yang diterimanya ke?",
      "Semua port (broadcast)",
      "Hanya port perangkat tujuan",
      "Hanya ke router",
      "Hanya ke port pertama",
    ),
    mc(
      "Jarak maksimal kabel UTP sebelum sinyal melemah adalah sekitar?",
      "100 meter",
      "10 meter",
      "1 kilometer",
      "50 kilometer",
    ),
    mc(
      "Kabel fiber optik mentransmisikan data menggunakan?",
      "Cahaya (laser/LED)",
      "Sinyal listrik",
      "Gelombang radio",
      "Gelombang suara",
    ),
    mc(
      "Keunggulan fiber optik dibandingkan kabel UTP adalah?",
      "Kebal terhadap interferensi elektromagnetik",
      "Harganya jauh lebih murah",
      "Jarak jangkauannya hanya 100 meter",
      "Menggunakan sinyal listrik sebagai media",
    ),
    mc(
      "Konektor standar untuk kabel UTP yang dipasang ke switch, router, dan NIC adalah?",
      "RJ-45",
      "RJ-11",
      "BNC",
      "HDMI",
    ),
    mc(
      "Kabel UTP Cat5e, Cat6, dan Cat6A berbeda dalam hal?",
      "Kecepatan yang didukung",
      "Jenis konektor yang dipakai",
      "Warna selubung kabel",
      "Jenis sinyal yang dikirim (cahaya)",
    ),
    mc(
      "Media transmisi yang umum dipakai untuk backbone ISP dan koneksi antar-gedung adalah?",
      "Fiber optik",
      "Kabel UTP Cat5",
      "Hub",
      "Bluetooth",
    ),
    mc(
      "Mengapa hub kini jarang digunakan?",
      "Tidak efisien karena banyak terjadi tabrakan data",
      "Harganya terlalu mahal",
      "Kecepatannya terlalu tinggi",
      "Tidak dapat dihubungkan dengan kabel",
    ),
    mc(
      "Router berperan sebagai gateway utama antara?",
      "Jaringan lokal dan internet",
      "Monitor dan keyboard",
      "Printer dan scanner",
      "RAM dan prosesor",
    ),
    mc(
      "UTP merupakan singkatan dari?",
      "Unshielded Twisted Pair",
      "Universal Transfer Protocol",
      "Unified Transmission Port",
      "Unshielded Transfer Panel",
    ),
    mc(
      "Kabel bawah laut yang menghubungkan antar benua pada umumnya menggunakan teknologi?",
      "Fiber optik",
      "Kabel UTP",
      "Bluetooth",
      "Infrared",
    ),
    mc(
      "Untuk menghubungkan 30 komputer dalam satu LAN laboratorium, perangkat penghubung yang paling tepat adalah?",
      "Switch",
      "Modem",
      "Kartu grafis",
      "Webcam",
    ),
    mc(
      "Network Interface Card (NIC) dapat berupa?",
      "Kartu fisik terpisah atau terintegrasi pada motherboard",
      "Hanya kartu fisik terpisah",
      "Hanya perangkat lunak",
      "Hanya berupa kabel",
    ),
    mc(
      "Dibandingkan fiber optik, harga kabel UTP pada umumnya?",
      "Lebih terjangkau",
      "Jauh lebih mahal",
      "Persis sama",
      "Selalu gratis",
    ),
  ],

  m3: [
    mc(
      "Topologi jaringan adalah?",
      "Pola penataan yang menggambarkan bagaimana perangkat-perangkat dalam jaringan saling terhubung",
      "Jenis kabel yang paling mahal",
      "Aturan komunikasi antar perangkat",
      "Nama merek perangkat jaringan",
    ),
    mc(
      "Topologi yang menggambarkan bagaimana data mengalir dalam jaringan disebut?",
      "Topologi logis",
      "Topologi fisik",
      "Topologi kabel",
      "Topologi perangkat",
    ),
    mc(
      "Topologi yang paling umum digunakan pada jaringan LAN saat ini adalah?",
      "Star",
      "Bus",
      "Ring",
      "Mesh",
    ),
    mc(
      "Pada topologi Bus, apa yang terjadi jika kabel utama (backbone) rusak?",
      "Seluruh jaringan terganggu dan tidak dapat berkomunikasi",
      "Hanya satu komputer yang terganggu",
      "Jaringan tetap berjalan normal",
      "Hanya dua komputer terdekat yang terganggu",
    ),
    mc(
      "Topologi yang paling mahal dalam hal kabel karena setiap perangkat terhubung langsung ke semua perangkat lain adalah?",
      "Mesh",
      "Star",
      "Bus",
      "Ring",
    ),
    mc(
      "Pada topologi Ring, data mengalir secara?",
      "Satu arah secara berurutan dari node ke node berikutnya",
      "Dua arah ke semua node sekaligus",
      "Acak ke segala arah",
      "Langsung ke semua port bersamaan",
    ),
    mc(
      "Topologi yang merupakan gabungan dua atau lebih jenis topologi disebut?",
      "Hybrid",
      "Bus",
      "Ring",
      "Star",
    ),
    mc(
      "Topologi Tree tersusun dari?",
      "Kombinasi topologi star yang tersusun secara hierarkis",
      "Satu kabel tunggal sebagai backbone",
      "Lingkaran tertutup antar perangkat",
      "Hubungan penuh antara semua perangkat",
    ),
    mc(
      "Pada topologi Star, apa yang terjadi jika switch pusat mati?",
      "Seluruh jaringan terganggu",
      "Hanya satu komputer yang terganggu",
      "Tidak ada pengaruh sama sekali",
      "Jaringan menjadi lebih cepat",
    ),
    mc(
      "Kelebihan utama topologi Bus adalah?",
      "Biaya instalasi rendah dan mudah dipasang",
      "Redundansi paling tinggi",
      "Tidak terpengaruh jika backbone putus",
      "Cocok untuk jaringan berskala sangat besar",
    ),
    mc(
      "Kelebihan topologi Star adalah?",
      "Kerusakan satu kabel tidak memengaruhi perangkat lain",
      "Hanya memerlukan satu kabel utama",
      "Tidak memerlukan perangkat pusat",
      "Biaya kabel paling mahal namun paling andal",
    ),
    mc(
      "Kelebihan utama topologi Mesh adalah?",
      "Keandalan dan redundansi yang sangat tinggi",
      "Biaya instalasi paling murah",
      "Instalasi kabel paling sederhana",
      "Hanya memakai satu jalur data",
    ),
    mc(
      "Kelebihan topologi Ring adalah?",
      "Performa konsisten dan tidak ada tabrakan data",
      "Tetap berjalan meski satu node rusak",
      "Data dikirim ke semua arah sekaligus",
      "Biaya paling tinggi namun paling cepat",
    ),
    mc(
      "Untuk jaringan kritis yang membutuhkan keandalan sangat tinggi, topologi yang paling tepat adalah?",
      "Mesh",
      "Bus",
      "Ring",
      "Star",
    ),
    mc(
      "Pada topologi Tree, apa yang terjadi jika node induk gagal?",
      "Seluruh cabang di bawahnya terputus",
      "Seluruh jaringan otomatis pulih",
      "Hanya node tetangga yang terganggu",
      "Tidak ada pengaruh",
    ),
    mc(
      "Kekurangan topologi Hybrid adalah?",
      "Desain dan pengelolaannya lebih kompleks",
      "Tidak dapat disesuaikan dengan kebutuhan",
      "Hanya mendukung dua perangkat",
      "Tidak dapat dikembangkan",
    ),
    mc(
      "Pada topologi Mesh penuh (full mesh) dengan 4 perangkat, jumlah koneksi kabel yang dibutuhkan adalah?",
      "6",
      "4",
      "8",
      "12",
    ),
    mc(
      "Pemilihan topologi memengaruhi hal-hal berikut, KECUALI?",
      "Warna casing komputer",
      "Performa jaringan",
      "Biaya instalasi",
      "Keandalan jaringan",
    ),
    mc(
      "Jaringan Token Ring pada era lama menggunakan topologi?",
      "Ring",
      "Bus",
      "Star",
      "Mesh",
    ),
    mc(
      "Pada topologi Bus data dikirim ke seluruh jaringan, tetapi yang memprosesnya adalah?",
      "Hanya perangkat tujuan",
      "Semua perangkat",
      "Hanya perangkat pertama",
      "Hanya server",
    ),
  ],

  m4: [
    mc(
      "LAN adalah singkatan dari?",
      "Local Area Network",
      "Large Area Network",
      "Linked Area Network",
      "Local Access Network",
    ),
    mc(
      "Jaringan yang mencakup area satu kota atau kawasan metropolitan disebut?",
      "MAN",
      "LAN",
      "WAN",
      "PAN",
    ),
    mc("Internet termasuk dalam jenis jaringan?", "WAN", "LAN", "MAN", "PAN"),
    mc(
      "Koneksi Bluetooth antara smartphone dan headset termasuk jenis jaringan?",
      "PAN",
      "LAN",
      "MAN",
      "WAN",
    ),
    mc(
      "Jaringan di laboratorium sekolah yang menghubungkan 30 komputer dalam satu ruangan termasuk jenis?",
      "LAN",
      "WAN",
      "MAN",
      "PAN",
    ),
    mc(
      "Jangkauan jaringan PAN adalah sekitar?",
      "1–10 meter",
      "100 meter – 1 km",
      "5 – 50 km",
      "Ribuan kilometer",
    ),
    mc(
      "Jangkauan jaringan MAN adalah sekitar?",
      "5 – 50 km",
      "1–10 meter",
      "100 meter – 1 km",
      "Ribuan kilometer",
    ),
    mc(
      "Teknologi Wi-Fi mengikuti standar?",
      "IEEE 802.11",
      "IEEE 802.3",
      "IEEE 1394",
      "ISO 9001",
    ),
    mc(
      "WLAN adalah singkatan dari?",
      "Wireless Local Area Network",
      "Wide Local Area Network",
      "Wired Local Area Network",
      "World Link Area Network",
    ),
    mc(
      "Internet mobile pada smartphone (3G, 4G LTE, 5G) termasuk jenis jaringan?",
      "WWAN",
      "WLAN",
      "PAN",
      "LAN",
    ),
    mc(
      "Teknologi WiMAX untuk akses internet area perkotaan termasuk jenis jaringan?",
      "WMAN",
      "WLAN",
      "PAN",
      "WWAN",
    ),
    mc(
      "Hotspot Wi-Fi di kafe atau pusat perbelanjaan merupakan contoh jaringan?",
      "WLAN",
      "WWAN",
      "WMAN",
      "PAN",
    ),
    mc(
      "Sekitar berapa persen data internet internasional yang dibawa oleh kabel bawah laut?",
      "Sekitar 99%",
      "Sekitar 50%",
      "Sekitar 25%",
      "Sekitar 10%",
    ),
    mc(
      "Jaringan yang menghubungkan kantor-kantor cabang sebuah bank dalam satu kota termasuk?",
      "MAN",
      "LAN",
      "PAN",
      "WLAN",
    ),
    mc(
      "Klasifikasi jaringan menjadi PAN, LAN, MAN, dan WAN didasarkan pada?",
      "Jangkauan area",
      "Warna kabel",
      "Merek perangkat",
      "Ukuran layar komputer",
    ),
    mc(
      "Jaringan nirkabel menggunakan apa sebagai media transmisi?",
      "Gelombang radio",
      "Kabel UTP",
      "Kabel koaksial",
      "Kabel listrik",
    ),
    mc(
      "Kecepatan transfer data jaringan LAN umumnya berkisar antara?",
      "100 Mbps – 10 Gbps",
      "Sekitar 3 Mbps",
      "Hanya beberapa kbps",
      "Lebih dari 100 Tbps",
    ),
    mc(
      "Transfer data antar dua perangkat pribadi melalui kabel USB termasuk jenis jaringan?",
      "PAN",
      "LAN",
      "MAN",
      "WAN",
    ),
    mc(
      "Jaringan TV kabel yang mencakup satu kota merupakan contoh jaringan?",
      "MAN",
      "LAN",
      "PAN",
      "WLAN",
    ),
    mc(
      "Infrastruktur yang mendukung WAN global antara lain kabel bawah laut dan?",
      "Satelit",
      "Kabel HDMI",
      "Hub",
      "Printer jaringan",
    ),
  ],
};

/* =============================================================
   DATA — SOAL INTERAKTIF (10 soal / modul)
   Tipe: match | order | classify | fill | multi | tf
============================================================= */
const GAME_DATA = {
  m1: [
    {
      type: "match",
      prompt: "Pasangkan istilah berikut dengan pengertian yang tepat!",
      pairs: [
        ["Host", "Komputer, server, atau smartphone yang terhubung ke jaringan"],
        ["Media Transmisi", "Jalur pengiriman data, berupa kabel atau nirkabel"],
        ["Protokol", "Aturan komunikasi yang disepakati semua perangkat"],
        ["Sistem Operasi Jaringan", "Perangkat lunak pengelola jaringan, misalnya Windows Server atau Linux"],
        ["Standalone", "Komputer yang bekerja sendiri tanpa terhubung ke jaringan"],
      ],
    },
    {
      type: "match",
      prompt: "Pasangkan manfaat jaringan dengan contoh penerapannya!",
      pairs: [
        ["Berbagi data", "Beberapa siswa mengedit file proyek yang sama pada folder bersama"],
        ["Komunikasi efisien", "Rapat guru secara online melalui video conference"],
        ["Keamanan & backup terpusat", "Administrator menyalin data semua pengguna dari satu server setiap malam"],
        ["Skalabilitas", "Sekolah menambah 20 komputer baru ke jaringan lab tanpa membangun ulang"],
      ],
    },
    {
      type: "order",
      prompt: "Urutkan perkembangan sejarah jaringan komputer dari yang paling awal!",
      items: [
        "ARPANET dikembangkan oleh Departemen Pertahanan Amerika Serikat",
        "ARPANET berhasil menghubungkan empat universitas (1969)",
        "TCP/IP mulai distandarisasi (1983)",
        "World Wide Web diperkenalkan oleh Tim Berners-Lee (era 1990-an)",
        "Internet menjadi infrastruktur komunikasi global",
      ],
    },
    {
      type: "order",
      prompt: "Urutkan langkah membangun jaringan sederhana berikut dengan benar!",
      items: [
        "Menyiapkan perangkat (host) yang akan dihubungkan",
        "Menghubungkan perangkat dengan media transmisi",
        "Memasang perangkat jaringan seperti switch atau router",
        "Mengatur protokol dan alamat IP pada tiap perangkat",
        "Menguji komunikasi antar perangkat",
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan setiap item ke dalam komponen jaringan yang tepat!",
      buckets: ["Host (Perangkat)", "Media Transmisi", "Protokol"],
      items: [
        ["Server", 0],
        ["Smartphone", 0],
        ["Kabel UTP", 1],
        ["Gelombang radio (WiFi)", 1],
        ["Kabel fiber optik", 1],
        ["TCP/IP", 2],
        ["HTTP", 2],
        ["FTP", 2],
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan kondisi berikut: termasuk keadaan dengan jaringan atau komputer standalone?",
      buckets: ["Dengan Jaringan", "Komputer Standalone"],
      items: [
        ["Satu printer dipakai bersama seluruh komputer", 0],
        ["Setiap komputer harus punya printer sendiri", 1],
        ["Berkas diakses bersama dari banyak perangkat", 0],
        ["Memindahkan data hanya dengan flashdisk", 1],
        ["Berkirim email antar pengguna", 0],
        ["Data tersebar dan sulit di-backup secara terpusat", 1],
      ],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Protokol yang menjadi fondasi komunikasi internet modern adalah {{0}}. Jaringan komputer pertama dikembangkan melalui proyek bernama {{1}} dan berhasil menghubungkan empat universitas pada tahun {{2}}.",
      answers: [["TCP/IP"], ["ARPANET"], ["1969"]],
      bank: ["TCP/IP", "ARPANET", "1969", "1983", "Ethernet", "HTTP"],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Komputer yang bekerja sendiri tanpa jaringan disebut {{0}}. World Wide Web diperkenalkan oleh {{1}} pada era {{2}}-an.",
      answers: [["standalone"], ["Tim Berners-Lee", "Berners-Lee"], ["1990"]],
      bank: ["standalone", "Tim Berners-Lee", "1990", "1960", "server", "Vint Cerf"],
    },
    {
      type: "multi",
      prompt: "Pilih SEMUA yang termasuk manfaat jaringan komputer!",
      opts: [
        "Berbagi data antar pengguna",
        "Berbagi printer dan koneksi internet",
        "Menambah kebutuhan perangkat keras duplikat di setiap komputer",
        "Komunikasi melalui email dan video conference",
        "Backup data secara terpusat",
        "Membuat setiap komputer bekerja sendiri-sendiri",
      ],
      correct: [0, 1, 3, 4],
    },
    {
      type: "tf",
      prompt: "Tentukan setiap pernyataan berikut Benar atau Salah!",
      statements: [
        ["ARPANET dikembangkan oleh Departemen Pertahanan Amerika Serikat.", true],
        ["Protokol adalah perangkat keras yang menghubungkan komputer.", false],
        ["Internet adalah jaringan dari jaringan-jaringan kecil yang saling terhubung.", true],
        ["Jaringan komputer hanya dapat dibangun menggunakan kabel.", false],
        ["Komputer standalone tidak dapat digunakan sama sekali.", false],
      ],
    },
  ],

  m2: [
    {
      type: "match",
      prompt: "Pasangkan perangkat jaringan dengan fungsinya!",
      pairs: [
        ["Router", "Menghubungkan jaringan berbeda dan menentukan rute data"],
        ["Switch", "Meneruskan data hanya ke perangkat tujuan berdasarkan MAC address"],
        ["Hub", "Meneruskan data ke semua port"],
        ["Access Point", "Menyediakan koneksi nirkabel (Wi-Fi)"],
        ["Modem", "Mengubah sinyal digital menjadi analog dan sebaliknya"],
        ["NIC", "Kartu antarmuka komputer ke jaringan"],
      ],
    },
    {
      type: "match",
      prompt: "Pasangkan singkatan berikut dengan kepanjangannya!",
      pairs: [
        ["NIC", "Network Interface Card"],
        ["UTP", "Unshielded Twisted Pair"],
        ["Modem", "Modulator-Demodulator"],
        ["EMI", "Electromagnetic Interference"],
        ["AP", "Access Point"],
      ],
    },
    {
      type: "order",
      prompt: "Urutkan jalur data dari penyedia internet (ISP) hingga laptop pengguna yang tersambung WiFi!",
      items: [
        "Kabel fiber optik dari ISP",
        "Modem",
        "Router",
        "Switch",
        "Access Point",
        "Laptop pengguna",
      ],
    },
    {
      type: "order",
      prompt: "Urutkan langkah membangun jaringan lab komputer berikut dengan benar!",
      items: [
        "Memasang NIC pada setiap komputer",
        "Memasang konektor RJ-45 pada kabel UTP",
        "Menghubungkan kabel dari komputer ke port switch",
        "Menghubungkan switch ke router",
        "Menghubungkan router ke modem/ISP",
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan item berikut ke dalam kategori yang tepat!",
      buckets: ["Perangkat Aktif Jaringan", "Antarmuka & Media Transmisi"],
      items: [
        ["Router", 0],
        ["Switch", 0],
        ["Access Point", 0],
        ["Modem", 0],
        ["NIC", 1],
        ["Kabel UTP", 1],
        ["Kabel fiber optik", 1],
        ["Konektor RJ-45", 1],
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan karakteristik berikut: milik Switch atau Hub?",
      buckets: ["Switch", "Hub"],
      items: [
        ["Meneruskan data hanya ke perangkat tujuan", 0],
        ["Mengirim data ke semua port (broadcast)", 1],
        ["Mengenal MAC address", 0],
        ["Banyak terjadi tabrakan data", 1],
        ["Efisiensi bandwidth tinggi", 0],
        ["Kini sudah jarang digunakan", 1],
      ],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Router berfungsi sebagai {{0}} antara jaringan lokal dan internet, sedangkan switch meneruskan data berdasarkan {{1}} address.",
      answers: [["gateway"], ["MAC"]],
      bank: ["gateway", "MAC", "IP", "repeater"],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Kabel UTP memiliki jarak maksimal sekitar {{0}} meter, sedangkan kabel {{1}} menggunakan cahaya untuk mengirim data dan kebal terhadap interferensi elektromagnetik.",
      answers: [["100"], ["fiber optik", "fiber", "serat optik"]],
      bank: ["100", "fiber optik", "1000", "koaksial"],
    },
    {
      type: "multi",
      prompt: "Pilih SEMUA kelebihan kabel fiber optik dibandingkan kabel UTP!",
      opts: [
        "Kecepatan transfer data sangat tinggi",
        "Kebal terhadap interferensi elektromagnetik",
        "Jangkauan hingga puluhan kilometer",
        "Harga lebih murah",
        "Cocok untuk backbone dan jaringan ISP",
        "Menggunakan sinyal listrik sebagai media",
      ],
      correct: [0, 1, 2, 4],
    },
    {
      type: "tf",
      prompt: "Tentukan setiap pernyataan berikut Benar atau Salah!",
      statements: [
        ["Hub meneruskan data hanya ke perangkat tujuan.", false],
        ["Modem mengubah sinyal digital menjadi analog dan sebaliknya.", true],
        ["Access Point menyediakan konektivitas Wi-Fi bagi perangkat nirkabel.", true],
        ["NIC hanya dapat berupa kartu terpisah, tidak pernah terintegrasi di motherboard.", false],
        ["Kabel UTP lebih mahal daripada kabel fiber optik.", false],
      ],
    },
  ],

  m3: [
    {
      type: "match",
      prompt: "Pasangkan topologi dengan ciri khasnya!",
      pairs: [
        ["Bus", "Semua perangkat terhubung ke satu kabel utama (backbone)"],
        ["Star", "Setiap perangkat terhubung ke satu titik pusat (switch/hub)"],
        ["Ring", "Perangkat membentuk lingkaran, data mengalir satu arah"],
        ["Mesh", "Setiap perangkat terhubung langsung ke semua perangkat lain"],
        ["Tree", "Susunan star yang bertingkat secara hierarkis"],
        ["Hybrid", "Gabungan dua atau lebih jenis topologi"],
      ],
    },
    {
      type: "match",
      prompt: "Pasangkan topologi dengan kelemahan utamanya!",
      pairs: [
        ["Bus", "Backbone putus, seluruh jaringan mati"],
        ["Star", "Switch pusat mati, jaringan terganggu"],
        ["Ring", "Kerusakan satu node mengganggu seluruh jaringan"],
        ["Mesh", "Biaya kabel sangat mahal untuk jaringan besar"],
        ["Tree", "Node induk gagal, seluruh cabang terputus"],
        ["Hybrid", "Desain dan pengelolaan lebih kompleks"],
      ],
    },
    {
      type: "order",
      prompt: "Urutkan topologi berikut dari biaya instalasi TERENDAH ke TERTINGGI!",
      items: [
        "Bus (biaya rendah)",
        "Star (biaya sedang)",
        "Tree (biaya sedang–tinggi)",
        "Mesh (biaya sangat tinggi)",
      ],
    },
    {
      type: "order",
      prompt: "Urutkan hierarki topologi Tree dari tingkat tertinggi ke terendah!",
      items: [
        "Switch inti (root)",
        "Switch distribusi",
        "Switch akses",
        "Komputer pengguna",
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan pernyataan berikut: topologi fisik atau topologi logis?",
      buckets: ["Topologi Fisik", "Topologi Logis"],
      items: [
        ["Susunan kabel dan perangkat secara nyata", 0],
        ["Letak perangkat dan jalur kabel di ruangan", 0],
        ["Jenis kabel yang digunakan", 0],
        ["Cara data mengalir dalam jaringan", 1],
        ["Jalur pengiriman data dari node ke node", 1],
        ["Alur komunikasi antar perangkat", 1],
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan pernyataan berikut: kelebihan atau kekurangan?",
      buckets: ["Kelebihan", "Kekurangan"],
      items: [
        ["Bus: biaya instalasi rendah", 0],
        ["Star: kerusakan satu kabel tidak memengaruhi yang lain", 0],
        ["Mesh: redundansi sangat tinggi", 0],
        ["Tree: mudah diperluas (scalable)", 0],
        ["Bus: backbone putus, jaringan mati", 1],
        ["Mesh: biaya kabel sangat mahal", 1],
        ["Hybrid: pengelolaan kompleks", 1],
        ["Ring: satu node rusak mengganggu jaringan", 1],
      ],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Topologi {{0}} paling umum digunakan pada LAN modern karena setiap perangkat terhubung ke satu titik pusat berupa {{1}}.",
      answers: [["star"], ["switch", "hub", "switch/hub"]],
      bank: ["star", "switch", "bus", "backbone"],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Pada topologi {{0}}, setiap perangkat terhubung langsung ke semua perangkat lain sehingga memiliki {{1}} (jalur cadangan) yang sangat tinggi.",
      answers: [["mesh"], ["redundansi", "keandalan"]],
      bank: ["mesh", "redundansi", "ring", "latensi"],
    },
    {
      type: "multi",
      prompt: "Pilih SEMUA pernyataan yang benar tentang topologi Star!",
      opts: [
        "Mudah dikelola",
        "Kerusakan satu kabel tidak memengaruhi perangkat lain",
        "Jika switch pusat mati, jaringan terganggu",
        "Semua perangkat terhubung pada satu kabel backbone",
        "Data mengalir satu arah secara melingkar",
        "Mudah dikembangkan",
      ],
      correct: [0, 1, 2, 5],
    },
    {
      type: "tf",
      prompt: "Tentukan setiap pernyataan berikut Benar atau Salah!",
      statements: [
        ["Topologi Mesh cocok untuk jaringan kritis seperti militer.", true],
        ["Pada topologi Bus, jaringan tetap normal meski backbone putus.", false],
        ["Topologi Tree adalah kombinasi topologi star yang tersusun hierarkis.", true],
        ["Topologi logis menggambarkan susunan kabel secara fisik.", false],
        ["Full mesh dengan 4 perangkat membutuhkan 6 koneksi kabel.", true],
      ],
    },
  ],

  m4: [
    {
      type: "match",
      prompt: "Pasangkan singkatan jenis jaringan dengan kepanjangannya!",
      pairs: [
        ["PAN", "Personal Area Network"],
        ["LAN", "Local Area Network"],
        ["MAN", "Metropolitan Area Network"],
        ["WAN", "Wide Area Network"],
        ["WLAN", "Wireless Local Area Network"],
        ["WWAN", "Wireless Wide Area Network"],
      ],
    },
    {
      type: "match",
      prompt: "Pasangkan jenis jaringan dengan contoh penerapannya!",
      pairs: [
        ["PAN", "Bluetooth antara smartphone dan headset"],
        ["LAN", "Jaringan laboratorium komputer sekolah"],
        ["MAN", "Jaringan antar kantor cabang bank dalam satu kota"],
        ["WAN", "Internet"],
        ["WLAN", "Hotspot Wi-Fi di kafe"],
        ["WWAN", "Internet mobile 4G/5G pada smartphone"],
      ],
    },
    {
      type: "order",
      prompt: "Urutkan jenis jaringan berikut dari jangkauan TERKECIL ke TERBESAR!",
      items: ["PAN", "LAN", "MAN", "WAN"],
    },
    {
      type: "order",
      prompt: "Urutkan contoh jaringan berikut dari jangkauan area terkecil ke terbesar!",
      items: [
        "Transfer data via USB ke smartphone",
        "Jaringan Wi-Fi di dalam rumah",
        "Jaringan TV kabel satu kota",
        "Kabel bawah laut antar benua",
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan teknologi berikut: berkabel atau nirkabel?",
      buckets: ["Berkabel", "Nirkabel"],
      items: [
        ["Kabel UTP", 0],
        ["Kabel fiber optik", 0],
        ["Kabel bawah laut", 0],
        ["Koneksi USB", 0],
        ["Wi-Fi", 1],
        ["Bluetooth", 1],
        ["WiMAX", 1],
        ["4G LTE", 1],
      ],
    },
    {
      type: "classify",
      prompt: "Kelompokkan contoh berikut ke jenis jaringan yang tepat!",
      buckets: ["LAN", "MAN", "WAN"],
      items: [
        ["Jaringan lab komputer SMK", 0],
        ["Jaringan Wi-Fi dalam satu rumah", 0],
        ["Jaringan antar kampus dalam satu kota", 1],
        ["Jaringan TV kabel kota", 1],
        ["Internet", 2],
        ["Jaringan perusahaan multinasional antar negara", 2],
      ],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Koneksi Bluetooth termasuk jaringan {{0}} dengan jangkauan sekitar 1–{{1}} meter.",
      answers: [["PAN"], ["10"]],
      bank: ["PAN", "10", "LAN", "100"],
    },
    {
      type: "fill",
      prompt: "Lengkapi kalimat berikut dengan mengetik istilah yang tepat!",
      text: "Teknologi Wi-Fi mengikuti standar IEEE {{0}}, sedangkan WWAN memanfaatkan jaringan {{1}} seperti 4G LTE dan 5G.",
      answers: [["802.11"], ["seluler", "selular"]],
      bank: ["802.11", "seluler", "802.3", "satelit"],
    },
    {
      type: "multi",
      prompt: "Pilih SEMUA yang termasuk jaringan nirkabel!",
      opts: [
        "WLAN",
        "WMAN",
        "WWAN",
        "Jaringan lab dengan kabel UTP",
        "Internet mobile 5G",
        "Kabel fiber optik bawah laut",
      ],
      correct: [0, 1, 2, 4],
    },
    {
      type: "tf",
      prompt: "Tentukan setiap pernyataan berikut Benar atau Salah!",
      statements: [
        ["Internet adalah WAN terbesar di dunia.", true],
        ["MAN mencakup jangkauan satu kota atau kawasan metropolitan.", true],
        ["LAN memiliki jangkauan lebih luas daripada WAN.", false],
        ["Sekitar 99% data internet internasional dibawa oleh kabel bawah laut.", true],
        ["WLAN menggunakan kabel UTP sebagai media utamanya.", false],
      ],
    },
  ],
};

const TYPE_LABEL = {
  match: "Menjodohkan",
  order: "Mengurutkan",
  classify: "Mengelompokkan",
  fill: "Isian Singkat",
  multi: "Pilih Semua yang Benar",
  tf: "Benar / Salah",
};

/* =============================================================
   UTIL
============================================================= */
const LOCK_SVG =
  '<svg class="nav-lock" width="12" height="12" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>';

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const range = (n) => Array.from({ length: n }, (_, i) => i);

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Acak, tapi pastikan hasilnya tidak sama dengan urutan awal
function shuffleNotSame(arr) {
  let a;
  let tries = 0;
  do {
    a = shuffle(arr);
    tries++;
  } while (tries < 30 && a.every((v, i) => v === arr[i]));
  return a;
}

// Normalisasi jawaban isian: huruf kecil, buang spasi & tanda baca
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");

const modLabel = (mod) => "Modul 0" + mod.slice(1);

/* =============================================================
   PROGRESS & KUNCI MODUL
============================================================= */
function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function saveProgress() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(progress));
  } catch (e) {
    /* penyimpanan tidak tersedia */
  }
}

let progress = loadProgress();

const isTaskDone = (mod, kind) => !!(progress[mod] && progress[mod][kind]);
const isModuleDone = (mod) => isTaskDone(mod, "pg") && isTaskDone(mod, "it");

function isUnlocked(mod) {
  const i = MODS.indexOf(mod);
  if (i <= 0) return true;
  return isModuleDone(MODS[i - 1]);
}

function recordResult(mod, kind, score, total) {
  const pct = Math.round((score / total) * 100);
  const wasDone = isModuleDone(mod);

  if (pct >= MIN_SCORE_PCT) {
    progress[mod] = progress[mod] || {};
    const prev = progress[mod][kind];
    if (!prev || pct >= prev.pct) {
      progress[mod][kind] = { score, total, pct };
    }
    saveProgress();
  }

  refreshUI();

  const nowDone = isModuleDone(mod);
  const next = MODS[MODS.indexOf(mod) + 1];
  return { pct, justCompleted: nowDone && !wasDone, nowDone, next };
}

/* =============================================================
   STATE
============================================================= */
let soundEnabled = true;
const visitedSet = new Set(["home"]);
const renderedPG = new Set();
const renderedGame = new Set();
const gameState = {};

/* =============================================================
   NAVIGATION — SECTION
============================================================= */
const TITLES = {
  home: "Beranda",
  m1: "Modul 01 — Pengertian Jaringan",
  m2: "Modul 02 — Perangkat Jaringan",
  m3: "Modul 03 — Topologi Jaringan",
  m4: "Modul 04 — Jenis-jenis Jaringan",
};

function showSection(id) {
  // Blokir modul yang masih terkunci
  if (id !== "home" && !isUnlocked(id)) {
    const prev = MODS[MODS.indexOf(id) - 1];
    showToast(
      `${modLabel(id)} masih terkunci. Kerjakan Soal Pilihan Ganda dan Soal Interaktif ${modLabel(prev)} terlebih dahulu.`,
    );
    return;
  }

  const isModule = id !== "home";
  const isFirstVisit = !visitedSet.has(id);

  document
    .querySelectorAll(".section")
    .forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === id);
  });

  document.getElementById("topbar-title").textContent = TITLES[id] || "Beranda";

  visitedSet.add(id);

  if (isModule && isFirstVisit) {
    playChime("module");
    delayedSpeak("Selamat memahami materi!", 600);
    showToast("Selamat memahami materi!");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateProgress() {
  let done = 0;
  MODS.forEach((m) => {
    if (isTaskDone(m, "pg")) done++;
    if (isTaskDone(m, "it")) done++;
  });
  const pct = Math.round((done / (MODS.length * 2)) * 100);
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-text").textContent = pct + "%";
}

function updateLocks() {
  // Sidebar
  document.querySelectorAll(".nav-item[data-target]").forEach((btn) => {
    const id = btn.dataset.target;
    if (id === "home") return;
    const locked = !isUnlocked(id);
    const done = isModuleDone(id);
    btn.classList.toggle("locked", locked);
    btn.classList.toggle("done", done);
    btn.setAttribute("aria-disabled", String(locked));

    const hasLock = btn.querySelector(".nav-lock");
    if (locked && !hasLock) btn.insertAdjacentHTML("beforeend", LOCK_SVG);
    if (!locked && hasLock) hasLock.remove();

    const num = btn.querySelector(".num");
    if (num) num.textContent = done ? "✓" : id.slice(1);
  });

  // Kartu modul di beranda
  document.querySelectorAll(".home-module[data-goto]").forEach((card) => {
    const id = card.dataset.goto;
    const locked = !isUnlocked(id);
    card.classList.toggle("locked", locked);
    let badge = card.querySelector(".lock-badge");
    if (!badge) {
      badge = document.createElement("div");
      badge.className = "lock-badge";
      card.appendChild(badge);
    }
    if (locked) {
      const prev = MODS[MODS.indexOf(id) - 1];
      badge.innerHTML = `${LOCK_SVG.replace('class="nav-lock"', "")} Terkunci — selesaikan ${modLabel(prev)}`;
    } else if (isModuleDone(id)) {
      badge.textContent = "✓ Selesai";
      badge.style.color = "var(--green)";
    } else {
      badge.textContent = "Terbuka";
      badge.style.color = "var(--accent)";
    }
    if (locked) badge.style.color = "";
  });

  // Tombol "Materi Berikutnya" di dalam modul
  document.querySelectorAll(".nav-buttons [data-goto]").forEach((btn) => {
    const id = btn.dataset.goto;
    if (id === "home") return;
    btn.classList.toggle("is-locked", !isUnlocked(id));
  });
}

/* Kotak status syarat modul (di bawah tab) */
function buildStatusBoxes() {
  MODS.forEach((mod) => {
    const tabs = document.getElementById(`tabs-${mod}`);
    if (!tabs || document.getElementById(`status-${mod}`)) return;
    const el = document.createElement("div");
    el.className = "module-status";
    el.id = `status-${mod}`;
    tabs.insertAdjacentElement("afterend", el);

    el.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump]");
      if (jump) {
        const btn = document.querySelector(
          `.tab-btn[data-module="${mod}"][data-tab="${jump.dataset.jump}"]`,
        );
        if (btn) btn.click();
        return;
      }
      const nxt = e.target.closest("[data-next]");
      if (nxt) showSection(nxt.dataset.next);
    });
  });
}

function updateStatus(mod) {
  const el = document.getElementById(`status-${mod}`);
  if (!el) return;
  const next = MODS[MODS.indexOf(mod) + 1];

  const item = (kind, tab) => {
    const r = progress[mod] && progress[mod][kind];
    return `
      <button class="ms-item ${r ? "done" : ""}" data-jump="${tab}">
        <span class="ms-dot">${r ? "✓" : ""}</span>
        <span class="ms-label">${KIND_LABEL[kind]}</span>
        <span class="ms-state">${r ? `Selesai · nilai ${r.pct}%` : "Belum dikerjakan"}</span>
      </button>`;
  };

  let note;
  let action = "";
  if (isModuleDone(mod)) {
    if (next) {
      note = `Kedua soal sudah dikerjakan. ${modLabel(next)} telah terbuka.`;
      action = `<button class="btn btn-primary" data-next="${next}">Lanjut ke ${modLabel(next)}</button>`;
    } else {
      note = "Selamat! Seluruh soal pada semua modul telah kamu kerjakan.";
    }
  } else {
    note = next
      ? `Kerjakan Soal Pilihan Ganda dan Soal Interaktif untuk membuka ${modLabel(next)}.`
      : "Kerjakan Soal Pilihan Ganda dan Soal Interaktif untuk menuntaskan modul terakhir.";
  }

  el.innerHTML = `
    <div class="ms-title">Syarat membuka modul berikutnya</div>
    ${item("pg", "pilgan")}
    ${item("it", "interaktif")}
    <div class="ms-note">${note}</div>
    ${action}
  `;
}

function refreshUI() {
  updateProgress();
  updateLocks();
  MODS.forEach(updateStatus);
}

/* bind sidebar nav items */
document.querySelectorAll(".nav-item[data-target]").forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.target));
});

/* bind data-goto buttons (home cards + nav-buttons) */
document.querySelectorAll("[data-goto]").forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.goto));
});

/* =============================================================
   NAVIGATION — TABS
============================================================= */
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mod = btn.dataset.module;
    const tab = btn.dataset.tab;

    document
      .querySelectorAll(`#tabs-${mod} .tab-btn`)
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document
      .querySelectorAll(`#${mod} .tab-pane`)
      .forEach((p) => p.classList.remove("active"));
    const pane = document.getElementById(`${mod}-${tab}`);
    if (pane) pane.classList.add("active");

    if (tab === "pilgan") {
      if (!renderedPG.has(mod)) {
        renderQuiz(mod);
        renderedPG.add(mod);
      }
      playChime("quiz");
      delayedSpeak("Selamat mengerjakan soal!", 600);
      showToast("Selamat mengerjakan soal!");
    }

    if (tab === "interaktif") {
      if (!renderedGame.has(mod)) {
        initGame(mod);
        renderGame(mod);
        renderedGame.add(mod);
      }
      playChime("quiz");
      delayedSpeak("Selamat mengerjakan soal interaktif!", 600);
      showToast("Selamat mengerjakan soal interaktif!");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

/* =============================================================
   HASIL (dipakai PG & Interaktif)
============================================================= */
function showResult(mod, kind, score, total) {
  const resultEl = document.getElementById(`${mod}-${kind}-result`);
  const { pct, justCompleted, nowDone, next } = recordResult(
    mod,
    kind,
    score,
    total,
  );
  const lulus = pct >= 60;
  const other = kind === "pg" ? "Soal Interaktif" : "Soal Pilihan Ganda";

  let note;
  if (nowDone) {
    note = next
      ? `Hebat! Kedua jenis soal ${modLabel(mod)} sudah selesai, jadi ${modLabel(next)} kini terbuka.`
      : "Hebat! Kamu telah menyelesaikan seluruh soal pada modul terakhir.";
  } else {
    note = `Jawabanmu tercatat. Kerjakan juga ${other} untuk menyelesaikan ${modLabel(mod)}${
      MODS[MODS.indexOf(mod) + 1] ? " dan membuka modul berikutnya" : ""
    }.`;
  }
  if (!lulus) note = "Pelajari kembali materinya dan coba lagi. " + note;

  const nextBtn =
    nowDone && next
      ? `<div style="margin-top:16px"><button class="btn btn-primary" data-next="${next}">Lanjut ke ${modLabel(next)}</button></div>`
      : "";

  resultEl.innerHTML = `
    <div class="result-score">${pct}<span style="font-size:24px;font-weight:700;">%</span></div>
    <div class="result-label">
      Kamu menjawab <strong>${score}</strong> dari <strong>${total}</strong> soal dengan benar
    </div>
    <div class="result-badge ${lulus ? "lulus" : "remidi"}">${lulus ? "Lulus" : "Perlu Mengulang"}</div>
    <p class="result-note">${note}</p>
    ${nextBtn}
  `;
  resultEl.classList.add("show");
  const nb = resultEl.querySelector("[data-next]");
  if (nb) nb.addEventListener("click", () => showSection(nb.dataset.next));

  setTimeout(
    () => resultEl.scrollIntoView({ behavior: "smooth", block: "center" }),
    120,
  );

  if (justCompleted) {
    playChime("complete");
    delayedSpeak(
      next
        ? "Hebat! Modul selesai. Modul berikutnya sudah terbuka!"
        : "Hebat! Kamu menyelesaikan semua modul!",
      700,
    );
    showToast(next ? `${modLabel(next)} terbuka!` : "Semua modul selesai!");
  } else if (lulus) {
    playChime("complete");
    delayedSpeak(
      "Yeyyy! Selamat, kamu berhasil menyelesaikan soal dengan nilai yang bagus!",
      700,
    );
    showToast("Yeyyy! Selamat, kamu lulus!");
  } else {
    playChime("quiz");
    delayedSpeak(
      "Semangat terus! Pelajari kembali materinya dan coba lagi ya!",
      700,
    );
    showToast("Ayo pelajari kembali materinya!");
  }
}

/* =============================================================
   SOAL PILIHAN GANDA
============================================================= */
function renderQuiz(mod) {
  const container = document.getElementById(`quiz-${mod}-container`);
  const questions = QUIZ_DATA[mod];
  if (!container || !questions) return;

  let html = `
    <div class="quiz-header">
      <h3>Soal Pilihan Ganda</h3>
      <p>${questions.length} pertanyaan &mdash; pilih satu jawaban yang paling tepat untuk setiap soal</p>
      <span class="q-count" id="${mod}-pg-count">Terjawab 0 / ${questions.length}</span>
    </div>
  `;

  questions.forEach((q, i) => {
    const order = shuffle(range(q.opts.length));
    html += `
      <div class="question-card" id="${mod}-q${i}">
        <div class="question-num">Soal ${i + 1} dari ${questions.length}</div>
        <div class="question-text">${esc(q.q)}</div>
        <div class="options" id="${mod}-opts${i}">
          ${order
            .map(
              (j) => `
            <label class="option-label" data-orig="${j}">
              <input type="radio" name="${mod}-q${i}" value="${j}" />
              ${esc(q.opts[j])}
            </label>`,
            )
            .join("")}
        </div>
        <div class="question-feedback" id="${mod}-q${i}-fb"></div>
      </div>
    `;
  });

  html += `
    <div class="quiz-actions">
      <button class="btn btn-primary" id="${mod}-pg-submit">Cek Jawaban</button>
      <button class="btn btn-secondary" id="${mod}-pg-reset" style="display:none;">Ulangi Soal</button>
    </div>
    <div class="quiz-result" id="${mod}-pg-result"></div>
  `;

  container.innerHTML = html;

  const updateCount = () => {
    let n = 0;
    questions.forEach((_, i) => {
      if (document.querySelector(`input[name="${mod}-q${i}"]:checked`)) n++;
    });
    const c = document.getElementById(`${mod}-pg-count`);
    if (c) c.textContent = `Terjawab ${n} / ${questions.length}`;
  };

  questions.forEach((_, i) => {
    document.querySelectorAll(`input[name="${mod}-q${i}"]`).forEach((radio) => {
      radio.addEventListener("change", () => {
        document
          .querySelectorAll(`#${mod}-q${i} .option-label`)
          .forEach((l) => l.classList.remove("selected"));
        radio.closest(".option-label").classList.add("selected");
        document.getElementById(`${mod}-q${i}`).style.borderColor = "";
        updateCount();
      });
    });
  });

  document
    .getElementById(`${mod}-pg-submit`)
    .addEventListener("click", () => submitQuiz(mod));
  document
    .getElementById(`${mod}-pg-reset`)
    .addEventListener("click", () => resetQuiz(mod));
}

function submitQuiz(mod) {
  const questions = QUIZ_DATA[mod];

  for (let i = 0; i < questions.length; i++) {
    if (!document.querySelector(`input[name="${mod}-q${i}"]:checked`)) {
      showToast(`Soal nomor ${i + 1} belum dijawab. Jawab semua soal dahulu!`);
      const card = document.getElementById(`${mod}-q${i}`);
      if (card) {
        card.style.borderColor = "#f59e0b";
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
  }

  let score = 0;
  questions.forEach((q, i) => {
    const selected = document.querySelector(
      `input[name="${mod}-q${i}"]:checked`,
    );
    const answer = parseInt(selected.value, 10);
    const card = document.getElementById(`${mod}-q${i}`);
    const feedback = document.getElementById(`${mod}-q${i}-fb`);

    document
      .querySelectorAll(`input[name="${mod}-q${i}"]`)
      .forEach((r) => (r.disabled = true));

    document
      .querySelectorAll(`#${mod}-q${i} .option-label`)
      .forEach((lbl) => {
        const j = parseInt(lbl.dataset.orig, 10);
        lbl.classList.remove("selected");
        if (j === q.ans) lbl.classList.add("correct-ans");
        else if (j === answer) lbl.classList.add("wrong-ans");
      });

    if (answer === q.ans) {
      score++;
      card.classList.add("correct");
      feedback.textContent = "Benar!";
      feedback.className = "question-feedback show correct";
    } else {
      card.classList.add("incorrect");
      feedback.textContent = `Jawaban yang benar: ${q.opts[q.ans]}`;
      feedback.className = "question-feedback show wrong";
    }
  });

  document.getElementById(`${mod}-pg-submit`).style.display = "none";
  document.getElementById(`${mod}-pg-reset`).style.display = "";

  showResult(mod, "pg", score, questions.length);
}

function resetQuiz(mod) {
  renderQuiz(mod);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =============================================================
   SOAL INTERAKTIF
============================================================= */
function initQ(q) {
  switch (q.type) {
    case "match": {
      const n = q.pairs.length;
      return {
        pair: Array(n).fill(null),
        rightOrder: shuffleNotSame(range(n)),
        sel: null,
      };
    }
    case "order":
      return { order: shuffleNotSame(range(q.items.length)), moved: false };
    case "classify":
      return {
        place: Array(q.items.length).fill(null),
        sel: null,
        pool: shuffle(range(q.items.length)),
      };
    case "fill":
      return { vals: q.answers.map(() => "") };
    case "multi":
      return { sel: q.opts.map(() => false) };
    case "tf":
      return { vals: q.statements.map(() => null) };
  }
  return {};
}

function initGame(mod) {
  gameState[mod] = GAME_DATA[mod].map(initQ);
}

function isAnswered(q, st) {
  switch (q.type) {
    case "match":
      return st.pair.every((p) => p !== null);
    case "order":
      return st.moved;
    case "classify":
      return st.place.every((p) => p !== null);
    case "fill":
      return st.vals.every((v) => v.trim() !== "");
    case "multi":
      return st.sel.some(Boolean);
    case "tf":
      return st.vals.every((v) => v !== null);
  }
  return false;
}

function isCorrect(q, st) {
  switch (q.type) {
    case "match":
      return st.pair.every((r, i) => r === i);
    case "order":
      return st.order.every((v, i) => v === i);
    case "classify":
      return q.items.every((it, i) => st.place[i] === it[1]);
    case "fill":
      return q.answers.every((acc, b) =>
        acc.some((a) => norm(a) === norm(st.vals[b])),
      );
    case "multi":
      return q.opts.every((_, j) => st.sel[j] === q.correct.includes(j));
    case "tf":
      return q.statements.every((s, i) => st.vals[i] === s[1]);
  }
  return false;
}

function explain(q, st) {
  switch (q.type) {
    case "match":
      return (
        "Pasangan yang benar:<br>" +
        q.pairs.map((p) => `• <strong>${esc(p[0])}</strong> → ${esc(p[1])}`).join("<br>")
      );
    case "order":
      return (
        "Urutan yang benar:<br>" +
        q.items.map((t, i) => `${i + 1}. ${esc(t)}`).join("<br>")
      );
    case "classify":
      return (
        "Pengelompokan yang benar:<br>" +
        q.buckets
          .map(
            (b, bi) =>
              `• <strong>${esc(b)}</strong>: ${q.items
                .filter((it) => it[1] === bi)
                .map((it) => esc(it[0]))
                .join(", ")}`,
          )
          .join("<br>")
      );
    case "fill":
      return (
        "Jawaban yang benar: " +
        q.answers.map((a, i) => `(${i + 1}) <strong>${esc(a[0])}</strong>`).join(", ")
      );
    case "multi":
      return (
        "Pilihan yang benar:<br>" +
        q.correct.map((j) => `• ${esc(q.opts[j])}`).join("<br>")
      );
    case "tf": {
      const wrong = q.statements
        .map((s, i) => ({ s, i }))
        .filter(({ s, i }) => st.vals[i] !== s[1]);
      return (
        "Yang perlu diperbaiki:<br>" +
        wrong
          .map(({ s }) => `• ${esc(s[0])} → <strong>${s[1] ? "Benar" : "Salah"}</strong>`)
          .join("<br>")
      );
    }
  }
  return "";
}

/* ---------- render tiap tipe ---------- */
function bodyMatch(q, st) {
  const left = q.pairs
    .map((p, i) => {
      const r = st.pair[i];
      return `
      <button class="m-item ${st.sel === i ? "sel" : ""} ${r !== null ? "paired" : ""}" data-act="m-left" data-i="${i}">
        <span class="m-n">${i + 1}</span>
        <span class="m-txt">${esc(p[0])}${r !== null ? `<small>→ ${esc(q.pairs[r][1])}</small>` : ""}</span>
      </button>`;
    })
    .join("");

  const right = st.rightOrder
    .map((r) => {
      const owner = st.pair.indexOf(r);
      return `
      <button class="m-item ${owner > -1 ? "paired" : ""}" data-act="m-right" data-r="${r}">
        <span class="m-n ${owner > -1 ? "" : "m-empty"}">${owner > -1 ? owner + 1 : "•"}</span>
        <span class="m-txt">${esc(q.pairs[r][1])}</span>
      </button>`;
    })
    .join("");

  return `
    <div class="match-grid">
      <div class="match-col">${left}</div>
      <div class="match-col">${right}</div>
    </div>
    <div class="g-hint">Klik item di kolom kiri, lalu klik pasangannya di kolom kanan. Klik pasangan yang sudah terpilih untuk membatalkan.</div>`;
}

function bodyOrder(q, st) {
  return `
    <ol class="order-list">
      ${st.order
        .map(
          (idx, pos) => `
        <li class="order-item">
          <span class="o-n">${pos + 1}</span>
          <span class="o-txt">${esc(q.items[idx])}</span>
          <span class="o-btns">
            <button data-act="o-up" data-pos="${pos}" ${pos === 0 ? "disabled" : ""} aria-label="Naikkan">▲</button>
            <button data-act="o-down" data-pos="${pos}" ${pos === st.order.length - 1 ? "disabled" : ""} aria-label="Turunkan">▼</button>
          </span>
        </li>`,
        )
        .join("")}
    </ol>
    <div class="g-hint">Gunakan tombol ▲ ▼ untuk memindahkan posisi setiap item.</div>`;
}

function bodyClassify(q, st) {
  const chip = (i) =>
    `<button class="chip ${st.sel === i ? "sel" : ""}" data-act="c-chip" data-i="${i}">${esc(q.items[i][0])}</button>`;
  const pool = st.pool.filter((i) => st.place[i] === null);
  const cols = q.buckets.length >= 3 ? "cols-3" : "cols-2";
  return `
    <div class="cls-pool">
      <div class="cls-label">Item yang belum dikelompokkan (klik untuk memilih)</div>
      <div class="cls-chips">${
        pool.length
          ? pool.map(chip).join("")
          : '<span class="cls-empty">Semua item sudah ditempatkan.</span>'
      }</div>
    </div>
    <div class="cls-buckets ${cols}">
      ${q.buckets
        .map(
          (b, bi) => `
        <div class="cls-bucket ${st.sel !== null ? "ready" : ""}" data-act="c-bucket" data-b="${bi}">
          <div class="cls-title">${esc(b)}</div>
          <div class="cls-chips">${
            st.pool
              .filter((i) => st.place[i] === bi)
              .map(chip)
              .join("") || '<span class="cls-empty">Klik di sini untuk menaruh item terpilih</span>'
          }</div>
        </div>`,
        )
        .join("")}
    </div>
    <div class="g-hint">Pilih satu item, lalu klik kelompok tujuannya. Klik item yang sudah ditempatkan untuk mengembalikannya.</div>`;
}

function bodyFill(q, st) {
  const parts = q.text.split(/\{\{(\d+)\}\}/);
  let html = "";
  parts.forEach((p, i) => {
    if (i % 2 === 0) html += esc(p);
    else
      html += `<input class="fill-input" type="text" data-act="f-in" data-b="${p}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ketik jawaban" value="${esc(st.vals[+p])}" />`;
  });
  return `
    <div class="fill-text">${html}</div>
    <div class="fill-bank"><span>Bank kata:</span>${shuffle(q.bank)
      .map((w) => `<span class="bank-chip">${esc(w)}</span>`)
      .join("")}</div>
    <div class="g-hint">Ketik jawaban pada kotak isian. Huruf besar/kecil tidak berpengaruh. Tidak semua kata di bank kata dipakai.</div>`;
}

function bodyMulti(q, st) {
  return `
    <div class="options">
      ${q.opts
        .map(
          (o, j) => `
        <label class="option-label ${st.sel[j] ? "selected" : ""}">
          <input type="checkbox" data-act="x-opt" data-j="${j}" ${st.sel[j] ? "checked" : ""} />
          ${esc(o)}
        </label>`,
        )
        .join("")}
    </div>
    <div class="g-hint">Centang semua pilihan yang benar (bisa lebih dari satu).</div>`;
}

function bodyTF(q, st) {
  return q.statements
    .map(
      (s, i) => `
    <div class="tf-row" data-s="${i}">
      <div class="tf-text">${esc(s[0])}</div>
      <div class="tf-btns">
        <button class="tf-btn ${st.vals[i] === true ? "on" : ""}" data-act="t-set" data-s="${i}" data-v="1">Benar</button>
        <button class="tf-btn ${st.vals[i] === false ? "on" : ""}" data-act="t-set" data-s="${i}" data-v="0">Salah</button>
      </div>
    </div>`,
    )
    .join("");
}

function renderBody(mod, qi) {
  const q = GAME_DATA[mod][qi];
  const st = gameState[mod][qi];
  const el = document.getElementById(`${mod}-g${qi}-body`);
  if (!el) return;
  const fn = {
    match: bodyMatch,
    order: bodyOrder,
    classify: bodyClassify,
    fill: bodyFill,
    multi: bodyMulti,
    tf: bodyTF,
  }[q.type];
  el.innerHTML = fn(q, st);
}

function updateGameCounter(mod) {
  const qs = GAME_DATA[mod];
  const st = gameState[mod];
  const n = qs.filter((q, i) => isAnswered(q, st[i])).length;
  const c = document.getElementById(`${mod}-it-count`);
  if (c) c.textContent = `Terjawab ${n} / ${qs.length}`;
}

function renderGame(mod) {
  const container = document.getElementById(`game-${mod}-container`);
  const qs = GAME_DATA[mod];
  if (!container || !qs) return;

  let html = `
    <div class="quiz-header">
      <h3>Soal Interaktif</h3>
      <p>${qs.length} soal &mdash; pasangkan, urutkan, kelompokkan, isi, dan analisis. Tidak ada tebak-tebakan, kamu perlu benar-benar memahami materinya!</p>
      <span class="q-count" id="${mod}-it-count">Terjawab 0 / ${qs.length}</span>
    </div>
  `;

  qs.forEach((q, i) => {
    html += `
      <div class="question-card g-card" id="${mod}-g${i}" data-q="${i}">
        <div class="question-num">Soal ${i + 1} dari ${qs.length} · <span class="g-type">${TYPE_LABEL[q.type]}</span></div>
        <div class="question-text">${esc(q.prompt)}</div>
        <div class="g-body" id="${mod}-g${i}-body"></div>
        <div class="question-feedback" id="${mod}-g${i}-fb"></div>
      </div>`;
  });

  html += `
    <div class="quiz-actions">
      <button class="btn btn-primary" id="${mod}-it-submit">Cek Jawaban</button>
      <button class="btn btn-secondary" id="${mod}-it-reset" style="display:none;">Ulangi Soal</button>
    </div>
    <div class="quiz-result" id="${mod}-it-result"></div>
  `;

  container.innerHTML = html;
  qs.forEach((_, i) => renderBody(mod, i));

  // Event delegation
  container.addEventListener("click", (e) => onGameClick(mod, e));
  container.addEventListener("change", (e) => onGameChange(mod, e));
  container.addEventListener("input", (e) => onGameInput(mod, e));

  document
    .getElementById(`${mod}-it-submit`)
    .addEventListener("click", () => submitGame(mod));
  document
    .getElementById(`${mod}-it-reset`)
    .addEventListener("click", () => resetGame(mod));
}

function getCtx(mod, el) {
  const card = el.closest(".g-card");
  if (!card || card.classList.contains("g-locked")) return null;
  const qi = +card.dataset.q;
  return { card, qi, q: GAME_DATA[mod][qi], st: gameState[mod][qi] };
}

function onGameClick(mod, e) {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const ctx = getCtx(mod, el);
  if (!ctx) return;
  const { card, qi, st } = ctx;
  const act = el.dataset.act;
  let rerender = true;

  switch (act) {
    case "m-left": {
      const i = +el.dataset.i;
      st.sel = st.sel === i ? null : i;
      break;
    }
    case "m-right": {
      const r = +el.dataset.r;
      if (st.sel !== null) {
        const old = st.pair.indexOf(r);
        if (old > -1) st.pair[old] = null;
        st.pair[st.sel] = r;
        st.sel = null;
      } else {
        const owner = st.pair.indexOf(r);
        if (owner > -1) st.pair[owner] = null;
      }
      break;
    }
    case "o-up":
    case "o-down": {
      const p = +el.dataset.pos;
      const t = act === "o-up" ? p - 1 : p + 1;
      if (t < 0 || t >= st.order.length) return;
      [st.order[p], st.order[t]] = [st.order[t], st.order[p]];
      st.moved = true;
      break;
    }
    case "c-chip": {
      const i = +el.dataset.i;
      if (st.place[i] !== null) st.place[i] = null;
      else st.sel = st.sel === i ? null : i;
      break;
    }
    case "c-bucket": {
      if (st.sel === null) return;
      st.place[st.sel] = +el.dataset.b;
      st.sel = null;
      break;
    }
    case "t-set": {
      const s = +el.dataset.s;
      st.vals[s] = el.dataset.v === "1";
      const row = el.closest(".tf-row");
      row.querySelectorAll(".tf-btn").forEach((b) => b.classList.toggle("on", b === el));
      card.style.borderColor = "";
      rerender = false;
      break;
    }
    default:
      return;
  }

  if (rerender) {
    card.style.borderColor = "";
    renderBody(mod, qi);
  }
  updateGameCounter(mod);
}

function onGameChange(mod, e) {
  const el = e.target.closest('input[data-act="x-opt"]');
  if (!el) return;
  const ctx = getCtx(mod, el);
  if (!ctx) return;
  ctx.st.sel[+el.dataset.j] = el.checked;
  el.closest(".option-label").classList.toggle("selected", el.checked);
  ctx.card.style.borderColor = "";
  updateGameCounter(mod);
}

function onGameInput(mod, e) {
  const el = e.target.closest('input[data-act="f-in"]');
  if (!el) return;
  const ctx = getCtx(mod, el);
  if (!ctx) return;
  ctx.st.vals[+el.dataset.b] = el.value;
  ctx.card.style.borderColor = "";
  updateGameCounter(mod);
}

function submitGame(mod) {
  const qs = GAME_DATA[mod];
  const sts = gameState[mod];

  for (let i = 0; i < qs.length; i++) {
    if (!isAnswered(qs[i], sts[i])) {
      showToast(`Soal nomor ${i + 1} belum selesai dikerjakan!`);
      const card = document.getElementById(`${mod}-g${i}`);
      if (card) {
        card.style.borderColor = "#f59e0b";
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
  }

  let score = 0;
  qs.forEach((q, i) => {
    const st = sts[i];
    const card = document.getElementById(`${mod}-g${i}`);
    const fb = document.getElementById(`${mod}-g${i}-fb`);
    const ok = isCorrect(q, st);
    if (ok) score++;

    card.classList.add("g-locked", ok ? "correct" : "incorrect");
    card.style.borderColor = "";

    if (q.type === "fill") {
      card.querySelectorAll(".fill-input").forEach((inp) => {
        const b = +inp.dataset.b;
        const good = q.answers[b].some((a) => norm(a) === norm(st.vals[b]));
        inp.disabled = true;
        inp.classList.add(good ? "ok" : "bad");
      });
    }
    if (q.type === "tf") {
      card.querySelectorAll(".tf-row").forEach((row) => {
        const s = +row.dataset.s;
        row.classList.add(st.vals[s] === q.statements[s][1] ? "ok" : "bad");
      });
    }
    if (q.type === "multi") {
      card.querySelectorAll(".option-label").forEach((lbl, j) => {
        lbl.querySelector("input").disabled = true;
        lbl.classList.remove("selected");
        if (q.correct.includes(j)) lbl.classList.add("correct-ans");
        else if (st.sel[j]) lbl.classList.add("wrong-ans");
      });
    }

    if (ok) {
      fb.textContent = "Benar!";
      fb.className = "question-feedback show correct";
    } else {
      fb.innerHTML = explain(q, st);
      fb.className = "question-feedback show wrong";
    }
  });

  document.getElementById(`${mod}-it-submit`).style.display = "none";
  document.getElementById(`${mod}-it-reset`).style.display = "";

  showResult(mod, "it", score, qs.length);
}

function resetGame(mod) {
  const container = document.getElementById(`game-${mod}-container`);
  // ganti node agar event listener lama ikut terhapus
  const fresh = container.cloneNode(false);
  container.parentNode.replaceChild(fresh, container);
  initGame(mod);
  renderGame(mod);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =============================================================
   SOUND — CHIME (AudioContext)
============================================================= */
function playChime(type) {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    const sequences = {
      module: [
        [523.25, 0, 0.14],
        [659.25, 0.17, 0.14],
        [783.99, 0.34, 0.24],
      ],
      quiz: [
        [440, 0, 0.12],
        [554.37, 0.15, 0.18],
      ],
      complete: [
        [523.25, 0, 0.11],
        [659.25, 0.13, 0.11],
        [783.99, 0.26, 0.11],
        [1046.5, 0.39, 0.42],
      ],
    };

    (sequences[type] || []).forEach(([freq, start, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.22, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + start + dur,
      );
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.05);
    });
  } catch (e) {
    /* AudioContext not available */
  }
}

/* =============================================================
   SOUND — SPEECH SYNTHESIS
============================================================= */
function delayedSpeak(text, delay) {
  setTimeout(() => speak(text), delay);
}

function speak(text) {
  if (!soundEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "id-ID";
  utt.rate = 0.9;
  utt.pitch = 1.1;
  utt.volume = 0.85;
  window.speechSynthesis.speak(utt);
}

/* =============================================================
   SOUND TOGGLE
============================================================= */
const soundToggleBtn = document.getElementById("soundToggle");
const soundLabelEl = document.getElementById("soundLabel");

soundToggleBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundLabelEl.textContent = soundEnabled ? "Suara Aktif" : "Suara Nonaktif";
  soundToggleBtn.classList.toggle("off", !soundEnabled);
  if (soundEnabled) {
    playChime("module");
  } else {
    window.speechSynthesis?.cancel();
  }
});

/* =============================================================
   RESET PROGRES
============================================================= */
const resetBtn = document.getElementById("resetProgress");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (
      !confirm(
        "Reset seluruh progres? Semua modul akan terkunci kembali kecuali Modul 01.",
      )
    )
      return;
    progress = {};
    saveProgress();
    renderedPG.clear();
    renderedGame.clear();
    MODS.forEach((m) => {
      const a = document.getElementById(`quiz-${m}-container`);
      if (a) a.innerHTML = "";
      const b = document.getElementById(`game-${m}-container`);
      if (b) {
        const fresh = b.cloneNode(false);
        b.parentNode.replaceChild(fresh, b);
      }
    });
    refreshUI();
    showSection("home");
    showToast("Progres telah direset.");
  });
}

/* =============================================================
   TOAST NOTIFICATION
============================================================= */
let toastTimer = null;

function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-msg");
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

/* =============================================================
   CURSOR PROXIMITY — KEY TERM ANIMATION
============================================================= */
let rafId = null;

document.addEventListener("mousemove", (e) => {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(() => {
    const activeSection = document.querySelector(".section.active");
    if (!activeSection) return;

    const terms = activeSection.querySelectorAll(".key-term");
    terms.forEach((term) => {
      const r = term.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      term.classList.toggle("near", dist < 88);
    });
  });
});

/* =============================================================
   INIT
============================================================= */
buildStatusBoxes();
refreshUI();
