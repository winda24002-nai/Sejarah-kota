import narration from './data/narration.json';

export type Visual =
  | {k: 'keyword'; lines: string[]; sub?: string}
  | {k: 'year'; big: string; sub?: string}
  | {k: 'stats'; items: {value: number; prefix?: string; suffix?: string; decimals?: number; label: string}[]}
  | {k: 'bars'; items: {label: string; value: number}[]; unit?: string}
  | {k: 'timeline'; items: {date: string; text: string}[]}
  | {k: 'map'; points: {label: string; x: number; y: number}[]; route?: boolean; title?: string};

export type Scene = {
  id: string;
  section: string;
  tone: 'paper' | 'dark';
  visual: Visual;
  text: string;
};

const N = narration as Record<string, string>;
const S = (id: string, section: string, tone: 'paper' | 'dark', visual: Visual): Scene => ({
  id, section, tone, visual, text: N[id],
});

const P1 = 'PROLOG';
const P2 = 'KOTA KOLONIAL & KETIMPANGAN';
const P3 = 'MOGOK PERCETAKAN 1920';
const P4 = 'MOGOK PEGADAIAN 1922';
const P5 = 'MOGOK KERETA API VSTP 1923';
const P6 = 'MOGOK PERCETAKAN 1925';
const P7 = 'EPILOG';

export const scenes: Scene[] = [
  S('s01', P1, 'dark', {k: 'keyword', lines: ['UPAH LAYAK', 'KEPASTIAN KERJA', 'PERLAKUAN ADIL'], sub: 'Tuntutan yang sama, dari tahun ke tahun'}),
  S('s02', P1, 'dark', {k: 'map', title: 'SEMARANG', points: [{label: 'Semarang', x: 500, y: 330}]}),

  S('s03', P2, 'paper', {k: 'map', title: 'PINTU GERBANG KOMODITAS', route: true, points: [
    {label: 'Perkebunan', x: 820, y: 520}, {label: 'Semarang', x: 500, y: 330}, {label: 'Pasar Internasional', x: 200, y: 110}]}),
  S('s04', P2, 'paper', {k: 'year', big: '1867', sub: '10 Agustus — kereta api pertama di Hindia Belanda: Semarang–Tanggung (NISM)'}),
  S('s05', P2, 'paper', {k: 'year', big: '1906', sub: '1 April — Semarang menjadi gemeente (kota praja)'}),
  S('s06', P2, 'paper', {k: 'keyword', lines: ['URBANISASI', 'KAMPUNG PADAT', 'SANITASI BURUK', 'AIR BERSIH SULIT']}),
  S('s07', P2, 'paper', {k: 'stats', items: [
    {value: 16, prefix: 'ƒ ', label: 'harga beras per pikul, 1919 (sebelumnya ƒ 14)'},
    {value: 0.5, prefix: 'ƒ ', decimals: 2, label: 'upah buruh per hari'}]}),

  S('s08', P3, 'paper', {k: 'stats', items: [
    {value: 50, suffix: '%', label: 'kenaikan upah'},
    {value: 14, suffix: ' hari', label: 'cuti tahunan'},
    {value: 1, suffix: ' bulan', label: 'tunjangan gaji'},
    {value: 2, suffix: '×', label: 'upah hari Minggu & hari besar'}]}),
  S('s09', P3, 'paper', {k: 'keyword', lines: ['HAK BERSERIKAT'], sub: 'Bukan sekadar soal upah'}),
  S('s10', P3, 'paper', {k: 'bars', unit: 'buruh', items: [
    {label: 'Van Dorp', value: 317}, {label: 'Bisschop', value: 158}, {label: 'Misset', value: 102},
    {label: 'De Locomotief', value: 93}, {label: 'Warna Warta', value: 67}, {label: 'Benjamins', value: 66}, {label: 'Het Dagblad', value: 16}]}),
  S('s11', P3, 'paper', {k: 'stats', items: [
    {value: 9948, prefix: 'ƒ ', label: 'dana terkumpul (Komite Derma)'},
    {value: 10339, prefix: 'ƒ ', label: 'pengeluaran, sisanya ditalangi kas mogok SI'}]}),
  S('s12', P3, 'paper', {k: 'timeline', items: [
    {date: '13 Februari 1920', text: 'PPKB membentuk Typogravenbond (Sarekat Buruh Cetak)'},
    {date: '13 Februari 1920', text: 'Tuntutan disesuaikan: upah naik 20% + sistem bagi hasil'}]}),
  S('s13', P3, 'paper', {k: 'stats', items: [
    {value: 20, suffix: '%', label: 'kenaikan upah disetujui enam percetakan'},
    {value: 10, suffix: ' sen', label: 'uang makan per hari'}]}),

  S('s14', P4, 'paper', {k: 'map', title: 'EMPAT KANTOR PEGADAIAN', points: [
    {label: 'Mlaten', x: 330, y: 400}, {label: 'Poncol', x: 450, y: 300}, {label: 'Depok', x: 600, y: 380}, {label: 'Karangturi', x: 700, y: 280}]}),
  S('s15', P4, 'paper', {k: 'keyword', lines: ['PPPB', 'SOSIALISME & MARXISME'], sub: 'Sneevliet • Semaoen • Revolutionaire Vakcentrale'}),
  S('s16', P4, 'paper', {k: 'timeline', items: [
    {date: '11–18 Jan 1922', text: 'Mogok pegadaian Ngupasan, Yogyakarta'},
    {date: '21 Jan 1922', text: 'Mogok pegadaian Semarang dimulai'},
    {date: '22 Jan 1922', text: 'Rapat protes di kantor SI Semarang'}]}),
  S('s17', P4, 'dark', {k: 'keyword', lines: ['ANCAMAN PEMECATAN', 'POLISI BERSENJATA', 'ONDERKRUIPER', 'ABDUL MUIS DITANGKAP']}),
  S('s18', P4, 'dark', {k: 'stats', items: [{value: 1000, suffix: '', label: 'buruh pegadaian dipecat massal'}]}),

  S('s19', P5, 'paper', {k: 'year', big: '9 MEI 1923', sub: 'Pemogokan besar VSTP melumpuhkan jalur kereta api'}),
  S('s20', P5, 'paper', {k: 'timeline', items: [
    {date: '14 Nov 1908', text: 'VSTP berdiri di Semarang, awalnya didominasi pekerja Eropa'},
    {date: 'Kemudian', text: 'Sneevliet, ISDV & Semaoen mengubahnya jadi serikat pribumi berhaluan sosialis'}]}),
  S('s21', P5, 'paper', {k: 'keyword', lines: ['TUNJANGAN DIHAPUS', 'KENAIKAN GAJI DIPANGKAS', 'JAM KERJA PANJANG', 'DENDA KESALAHAN KECIL'], sub: 'Resesi ekonomi sejak pertengahan 1922'}),
  S('s22', P5, 'paper', {k: 'timeline', items: [
    {date: 'Awal 1923', text: 'Polisi berpangkat rendah di Bandung mogok'},
    {date: '19 Feb 1923', text: 'Rapat buruh Semarang: tolak politik upah murah'},
    {date: 'Awal Maret 1923', text: 'Aksi buruh kereta api Surabaya'}]}),
  S('s23', P5, 'dark', {k: 'timeline', items: [
    {date: '6 Mei 1923', text: 'Semaoen: mogok dimulai bila pimpinan VSTP ditangkap'},
    {date: '8 Mei 1923', text: 'Semaoen ditangkap'},
    {date: '9 Mei 1923', text: 'Pemogokan besar meletus'}]}),
  S('s24', P5, 'paper', {k: 'stats', items: [{value: 2000, prefix: '± ', label: 'buruh percetakan & penerbitan Semarang bersolidaritas'}]}),

  S('s25', P6, 'paper', {k: 'year', big: 'AGUSTUS 1925', sub: 'Sarekat Buruh Cetak mogok kembali, didukung PKI'}),
  S('s26', P6, 'paper', {k: 'keyword', lines: ['HAMPIR SEMUA PERCETAKAN LUMPUH'], sub: 'Kecuali Masman & Stroink dan De Locomotief'}),
  S('s27', P6, 'dark', {k: 'keyword', lines: ['PEKERJA PENGGANTI', 'DARI PEKALONGAN', 'DIBAHAS DI PARLEMEN BELANDA']}),
  S('s28', P6, 'dark', {k: 'stats', items: [{value: 54, suffix: '+', label: 'buruh cetak dipecat di N.V. Java Leu Boe Kong Sie'}]}),

  S('s29', P7, 'paper', {k: 'timeline', items: [
    {date: '1920', text: 'Buruh percetakan'}, {date: '1922', text: 'Buruh pegadaian'},
    {date: '1923', text: 'Buruh kereta api (VSTP)'}, {date: '1925', text: 'Buruh percetakan'}]}),
  S('s30', P7, 'dark', {k: 'keyword', lines: ['KESADARAN KELAS', 'SOLIDARITAS LINTAS SEKTOR'], sub: 'Hak pekerja hari ini berakar pada keberanian kaum buruh masa lalu'}),
];
