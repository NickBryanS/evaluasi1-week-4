function shout() {
    alert("Hai, Selamat datang di Sistem Sederhana");
}

function hitungTotal() {
    var p1 = parseInt(document.getElementById("pesan1").value) || 0;
    var p2 = parseInt(document.getElementById("pesan2").value) || 0;
    var p3 = parseInt(document.getElementById("pesan3").value) || 0;

    var total = (p1 * 12000) + (p2 * 10000) + (p3 * 15000);
    var diskon = 0;

    if (total > 50000) {
        diskon = total * 0.10;
    }

    var bayar = total - diskon;

    document.getElementById("jumlahTotal").value = total;
    document.getElementById("diskon").value = diskon;
    document.getElementById("jumlahBayar").value = bayar;
}

function resetMenu() {
    document.getElementById("pesan1").value = 0;
    document.getElementById("pesan2").value = 0;
    document.getElementById("pesan3").value = 0;
    document.getElementById("jumlahTotal").value = 0;
    document.getElementById("diskon").value = 0;
    document.getElementById("jumlahBayar").value = 0;
}

function hitung() {
    var a = document.getElementById("angka1").value;
    var b = document.getElementById("angka2").value;

    if (a === "" || b === "" || Number(a) === 0 || Number(b) === 0) {
        alert("inputan pertama dan kedua harus lebih dari 0");
        return;
    }

    a = parseFloat(a);
    b = parseFloat(b);
    var op = document.getElementById("operator").value;
    var result = 0;

    switch (op) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": result = b !== 0 ? a / b : "Error"; break;
    }

    document.getElementById("hasil").value = result;
}

function resetCalc() {
    document.getElementById("angka1").value = "";
    document.getElementById("angka2").value = "";
    document.getElementById("hasil").value = "";
    document.getElementById("operator").value = "+";
}

// Garis Hidup
function hitungGarisHidup() {
    var tanggal = parseInt(document.getElementById("ghTanggal").value);
    var bulan = parseInt(document.getElementById("ghBulan").value);
    var tahun = parseInt(document.getElementById("ghTahun").value);

    // Hasil 1: jumlah semua digit dari tanggal, bulan, tahun
    var allDigits = tanggal.toString() + bulan.toString() + tahun.toString();
    var hasil1 = 0;
    for (var i = 0; i < allDigits.length; i++) {
        hasil1 += parseInt(allDigits[i]);
    }

    // Hasil 2: jumlahkan digit dari hasil 1
    var hasil2 = jumlahDigit(hasil1);

    // Hasil Akhir: jumlahkan sampai satu digit
    var hasilAkhir = hasil2;
    while (hasilAkhir > 9) {
        hasilAkhir = jumlahDigit(hasilAkhir);
    }

    document.getElementById("outTanggal").value = tanggal;
    document.getElementById("outBulan").value = bulan;
    document.getElementById("outTahun").value = tahun;
    document.getElementById("outHasil1").value = hasil1;
    document.getElementById("outHasil2").value = hasil2;
    document.getElementById("outHasilAkhir").value = hasilAkhir;

    // Menampilkan deskripsi berdasarkan hasil akhir
    tampilkanDeskripsi(hasilAkhir);
}

var deskripsiGarisHidup = {
    1: "Bagi mereka yang jumlah angka hari lahirnya 1, kepemimpinan dan kemandirian sebagai pelajaran yang harus ditemukan dalam hidupnya. Pemimpin alami yang penuh ambisi dan tekad kuat. Orang-orang dengan garis hidup 1 memiliki dorongan kuat untuk menjadi yang terdepan dan mandiri. Mereka adalah pionir, inovator, dan pemimpin yang berani mengambil langkah pertama. Kreativitas dan orisinalitas menjadi kekuatan utama mereka. Sisi positif dari garis hidup ini adalah kemampuan memimpin dengan percaya diri, keberanian mengambil keputusan, dan semangat yang tak pernah padam. Mereka tidak takut berdiri sendiri dan menjadi pelopor dalam berbagai hal.\n\nNamun di sisi lain, mereka bisa menjadi terlalu dominan dan keras kepala. Kadang sulit menerima pendapat orang lain dan cenderung ingin selalu benar sendiri. Ego yang tinggi bisa menjadi penghalang dalam hubungan sosial. Garis hidup 1 perlu belajar untuk lebih mendengarkan orang lain dan berkolaborasi. Dengan menyeimbangkan kemandirian dan kerja sama, mereka akan mencapai kesuksesan sejati.",
    2: "Bagi mereka yang jumlah angka hari lahirnya 2, diplomasi dan kerja sama sebagai pelajaran yang harus ditemukan dalam hidupnya. Mediator alami yang penuh empati dan kepekaan. Orang-orang dengan garis hidup 2 memiliki kemampuan luar biasa dalam memahami perasaan orang lain dan menciptakan harmoni. Mereka adalah pendengar yang baik, sahabat setia, dan penasihat yang bijaksana. Kepekaan dan intuisi menjadi kekuatan utama mereka dalam menjalin hubungan.\n\nSisi positif dari garis hidup ini adalah kemampuan bekerja sama dalam tim, kesabaran yang tinggi, dan sifat yang penuh kasih sayang. Mereka mampu melihat berbagai sudut pandang dan menjembatani perbedaan. Namun di sisi lain, mereka bisa terlalu sensitif dan mudah tersinggung. Kadang terlalu bergantung pada orang lain dan kurang percaya diri. Garis hidup 2 perlu belajar untuk lebih tegas dan tidak terlalu terpengaruh oleh pendapat orang lain.",
    3: "Bagi mereka yang jumlah angka hari lahirnya 3, ekspresi, sosialisasi, dan kreativitas sebagai pelajaran yang harus ditemukan dalam hidupnya. Entertainer kelas dunia, penampung yang berkata dan optimis termudah di antaranya. Orang-orang dengan garis hidup 3 yang tidak mengakui bakatnya mempunyai bakat kreatif yang istimewa, biasanya dalam bentuk verbal, tulisan, akting, atau semuanya. Misi yang harus dicapainya dalam hidup adalah kesuksesan dalam bersosialisasi. Sisi cemerlang bagi orang-orang ini bertema harmonis, keindahan dan kemewahan serta membantu kemampuan kreatif Anda dengan dunia. Menggunakan kemampuan Anda dalam ekspresi kreatif adalah misi terluhur bagi angka garis hidup ini. Karakter mereka hangat dan bersahabat, pembicara yang baik, sosial dan terbuka.\n\nPembicara yang transparan dalam arti bukan hanya seseorang yang menyenangkan untuk didengar, tapi istilah penting lagi, seseorang yang mampu untuk memotivasi. Mereka adalah individu-individu yang selalu diterima dengan baik dimanapun dalam setiap situasi sosial, dan juga mengerti bagaimana membuat orang lain merasa diterima. Potensi inspirasi kreatif selalu ada, walaupun bisa berupa hal yang sifatnya kecil, karena mereka tidak selalu tergerak untuk mempergunakan potensi ini. Sisi positif kehidupan hanyalah saat penuh positif, dan kepribadiannya riang dan terbuka. Anda bisa memberikan banyak halangan dalam hidup dengan efektif dan langsung kembali bersemangat. Anda memahami suka dan duka dan tampaknya cukup jelas akan perasaan dan emosi orang lain. Hidup dijalani sepenuhnya, serikat tanpa kekhawatiran akan hari ini.\n\nAnda tidak terlalu pandai menyimpan perihal keuangan karena tidak memegang penting hal itu. Uang kalau ada dibelanjakan saat Anda punya, dan tidak dikhawatirkan saat Anda tidak ada uang. Sisi negatifnya, hidup mereka dalam hidup bisa sangat ringan sampai menjadikan jadi superfisial. Kemampuan Anda sering terlantar dan tidak kehilangan fokus. Mereka dengan angka garis hidup 3 ini adalah bisa tekun, dan Anda seringkali berganti bad mood dan cenderung mengeluh. Sulit bagi Anda untuk memiliki di satu tempat. Juga agar tidak selalu merendahkan orang, tidak rajin dan leluasa. Garis hidup 3 ini memberikan kemampuan di atas rata-rata dalam seni. Baik melukis, desain interior, landscape, menulis, musik, teater, semuanya. Anda selama ini, penuh inspiratif, dan selalu mencari stimulasi dari orang-orang yang kreatif. Sifat Anda yang ringan membuat Anda untuk bisa berkreasi, selama Anda mampu menitipkan energi dan talenta Anda pada posisi yang tepat.",
    4: "Bagi mereka yang jumlah angka hari lahirnya 4, keteraturan dan kerja keras sebagai pelajaran yang harus ditemukan dalam hidupnya. Pekerja keras yang dapat diandalkan dan penuh dedikasi. Orang-orang dengan garis hidup 4 memiliki fondasi yang kuat dalam segala hal yang mereka lakukan. Mereka adalah pembangun, organizer, dan pelaksana yang teliti. Kedisiplinan dan ketekunan menjadi kekuatan utama mereka.\n\nSisi positif dari garis hidup ini adalah kemampuan mengelola dan mengorganisir dengan baik, kesetiaan yang tinggi, dan sifat yang jujur serta dapat dipercaya. Mereka mampu mengubah ide menjadi kenyataan melalui kerja keras yang konsisten. Namun di sisi lain, mereka bisa terlalu kaku dan kolot. Kadang terlalu fokus pada detail sehingga kehilangan gambaran besar. Garis hidup 4 perlu belajar untuk lebih fleksibel dan terbuka terhadap perubahan. Dengan menyeimbangkan struktur dan kreativitas, mereka akan mencapai stabilitas dan kesuksesan jangka panjang.",
    5: "Bagi mereka yang jumlah angka hari lahirnya 5, kebebasan dan petualangan sebagai pelajaran yang harus ditemukan dalam hidupnya. Jiwa petualang yang penuh energi dan rasa ingin tahu. Orang-orang dengan garis hidup 5 memiliki hasrat kuat untuk mengeksplorasi dunia dan mencoba hal-hal baru. Mereka adalah pelancong, komunikator, dan agen perubahan yang dinamis. Versatilitas dan adaptabilitas menjadi kekuatan utama mereka.\n\nSisi positif dari garis hidup ini adalah kemampuan beradaptasi dengan cepat, kecerdasan yang tajam, dan karisma yang menarik banyak orang. Mereka mampu menginspirasi orang lain dengan semangat hidup yang membara. Namun di sisi lain, mereka bisa menjadi tidak konsisten dan mudah bosan. Kadang terlalu impulsif dan tidak sabar. Garis hidup 5 perlu belajar untuk lebih fokus dan berkomitmen. Dengan menyeimbangkan kebebasan dan tanggung jawab, mereka akan menemukan makna hidup yang sesungguhnya.",
    6: "Bagi mereka yang jumlah angka hari lahirnya 6, tanggung jawab dan cinta kasih sebagai pelajaran yang harus ditemukan dalam hidupnya. Pengasuh alami yang penuh kasih sayang dan perhatian. Orang-orang dengan garis hidup 6 memiliki dorongan kuat untuk melindungi dan merawat orang-orang tercinta. Mereka adalah penasehat, penyembuh, dan pelayan masyarakat yang tulus. Kesetiaan dan rasa tanggung jawab menjadi kekuatan utama mereka.\n\nSisi positif dari garis hidup ini adalah kemampuan menciptakan lingkungan yang harmonis, kebijaksanaan dalam menasehati, dan sifat yang dermawan. Mereka mampu membuat orang lain merasa aman dan dicintai. Namun di sisi lain, mereka bisa terlalu mengontrol dan ikut campur urusan orang lain. Kadang terlalu berkorban sehingga melupakan kebutuhan diri sendiri. Garis hidup 6 perlu belajar untuk menyeimbangkan antara memberi dan menerima.",
    7: "Bagi mereka yang jumlah angka hari lahirnya 7, pencarian spiritual dan kebijaksanaan sebagai pelajaran yang harus ditemukan dalam hidupnya. Pemikir mendalam yang penuh wawasan dan intuisi. Orang-orang dengan garis hidup 7 memiliki ketertarikan kuat terhadap misteri kehidupan dan pencarian kebenaran. Mereka adalah filosof, peneliti, dan mistikus yang tekun. Kecerdasan analitis dan intuisi tajam menjadi kekuatan utama mereka.\n\nSisi positif dari garis hidup ini adalah kemampuan menganalisis secara mendalam, kebijaksanaan yang melampaui usia, dan sifat yang tenang serta reflektif. Mereka mampu menemukan jawaban yang tersembunyi dari pandangan orang lain. Namun di sisi lain, mereka bisa terlalu menarik diri dari kehidupan sosial dan menjadi terisolasi. Kadang terlalu skeptis dan sulit mempercayai orang lain. Garis hidup 7 perlu belajar untuk lebih terbuka dan berbagi pengetahuan dengan orang lain.",
    8: "Bagi mereka yang jumlah angka hari lahirnya 8, kekuasaan dan pencapaian material sebagai pelajaran yang harus ditemukan dalam hidupnya. Eksekutif alami yang penuh ambisi dan kemampuan manajerial. Orang-orang dengan garis hidup 8 memiliki bakat luar biasa dalam bisnis dan pengelolaan keuangan. Mereka adalah pengusaha, pemimpin korporasi, dan pengambil keputusan yang tegas. Visi besar dan kemampuan eksekusi menjadi kekuatan utama mereka.\n\nSisi positif dari garis hidup ini adalah kemampuan mewujudkan visi menjadi kenyataan, ketegasan dalam mengambil keputusan, dan sifat yang berwibawa. Mereka mampu mencapai kesuksesan material yang luar biasa. Namun di sisi lain, mereka bisa terlalu materialistis dan gila kerja. Kadang terlalu otoriter dan kurang peka terhadap perasaan orang lain. Garis hidup 8 perlu belajar untuk menyeimbangkan antara pencapaian material dan kebahagiaan spiritual.",
    9: "Bagi mereka yang jumlah angka hari lahirnya 9, kebijaksanaan universal dan pelayanan kemanusiaan sebagai pelajaran yang harus ditemukan dalam hidupnya. Humanitarian alami yang penuh kasih sayang dan idealisme. Orang-orang dengan garis hidup 9 memiliki visi besar untuk membuat dunia menjadi tempat yang lebih baik. Mereka adalah seniman, penyembuh, dan pelayan kemanusiaan yang mulia. Empati mendalam dan kebijaksanaan universal menjadi kekuatan utama mereka.\n\nSisi positif dari garis hidup ini adalah kemampuan memahami berbagai perspektif, jiwa yang dermawan, dan sifat yang penuh toleransi. Mereka mampu menginspirasi orang lain dengan visi kemanusiaan yang luhur. Namun di sisi lain, mereka bisa terlalu idealis dan tidak realistis. Kadang terlalu emosional dan sulit melepaskan masa lalu. Garis hidup 9 perlu belajar untuk menerima ketidaksempurnaan dunia sambil tetap berusaha membuat perubahan positif."
};

function tampilkanDeskripsi(angka) {
    var container = document.getElementById("ghDeskripsi");
    var judul = document.getElementById("ghJudulDeskripsi");

    judul.textContent = "Tanggal Lahir Anda Berada Pada Garis Hidup " + angka;

    var paragraphs = deskripsiGarisHidup[angka].split("\n\n");
    container.innerHTML = "";
    for (var i = 0; i < paragraphs.length; i++) {
        var p = document.createElement("p");
        p.textContent = paragraphs[i];
        container.appendChild(p);
    }

    document.getElementById("ghHasilDeskripsi").style.display = "block";
}

function jumlahDigit(n) {
    var str = n.toString();
    var total = 0;
    for (var i = 0; i < str.length; i++) {
        total += parseInt(str[i]);
    }
    return total;
}

function resetGarisHidup() {
    document.getElementById("ghTanggal").value = "1";
    document.getElementById("ghBulan").value = "1";
    document.getElementById("ghTahun").value = "1950";
    document.getElementById("outTanggal").value = "";
    document.getElementById("outBulan").value = "";
    document.getElementById("outTahun").value = "";
    document.getElementById("outHasil1").value = "";
    document.getElementById("outHasil2").value = "";
    document.getElementById("outHasilAkhir").value = "";
    document.getElementById("ghHasilDeskripsi").style.display = "none";
}
