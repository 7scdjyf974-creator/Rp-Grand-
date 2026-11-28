import heroIstanbulImg from '../assets/images/hero_istanbul_roleplay_1795887963048.jpg';
import belediyeImg from '../assets/images/org_belediye_hall_1795887963726.jpg';
import fbiImg from '../assets/images/org_fbi_headquarters_1795887964280.jpg';
import polisImg from '../assets/images/org_polis_patrol_1795887964112.jpg';
import hastaneImg from '../assets/images/org_hastane_ems_1795887964782.jpg';

export type OrgKey = 'belediye' | 'fbi' | 'polis' | 'hastane';
export type ProgramCategory = 'Belediye' | 'FBI' | 'Polis' | 'Hastane' | 'Genel';

export interface OrganizationInfo {
  key: OrgKey;
  shortName: string;
  name: string;
  subtitle: string;
  categoryLabel: string;
  statusLabel: string;
  title: string;
  desc: string;
  duties: string[];
  ranks: string;
  salary: string;
  requirements: string;
  image: string;
  imageAlt: string;
  accentText: string;
}

export interface ProgramItem {
  id: number;
  title: string;
  org: ProgramCategory;
  datetime: string;
  desc: string;
}

export interface FactionPackage {
  id: OrgKey;
  label: string;
  shortPerk: string;
  factionName: string;
  bonusDesc: string;
  promoCode: string;
}

export const HERO_IMAGE = heroIstanbulImg;
export const GAME_CONNECT_URI = 'rpgrand://connect/auto';
export const GAME_SERVER_HOST = 'play.rpgrand.com.tr:22005';

export const ORGANIZATIONS: Record<OrgKey, OrganizationInfo> = {
  belediye: {
    key: 'belediye',
    shortName: 'Belediye',
    name: 'Belediye — Şehir Yönetimi',
    subtitle: 'Şehir Yönetimi & Maliye',
    categoryLabel: 'Kamu Yönetimi & Maliye',
    statusLabel: 'Alımlar Açık',
    title: 'Şehrin Yasalarını ve Ekonomisini Yönet',
    desc: 'RP Grand Büyükşehir Belediyesi; şehir vergilerini, işletme ruhsatlarını, hukuk sistemini ve toplumsal etkinlikleri düzenleyen en üst sivil yönetim kurumudur.',
    duties: [
      'Şirket, galeri ve işletme ruhsatlarının onaylanması',
      'Avukatlık, savcılık ve adliye duruşmalarının yürütülmesi',
      'Şehir içi sosyal etkinliklerin ve bütçe desteklerinin planlanması'
    ],
    ranks: 'Stajyer Memur → Ruhsat Uzmanı → Avukat → Başsavcı → Belediye Başkanı',
    salary: 'Saatlik 18.500$ + Ruhsat Harç Payı',
    requirements: 'En az 5. Seviye · Temiz Adli Sicil · Etkili İletişim',
    image: belediyeImg,
    imageAlt: 'RP Grand Büyükşehir Belediye binası ve şehir meydanı',
    accentText: 'text-amber-400'
  },
  fbi: {
    key: 'fbi',
    shortName: 'FBI',
    name: 'FBI — Federal İstihbarat Bürosu',
    subtitle: 'Federal İstihbarat Bürosu',
    categoryLabel: 'Gizli Operasyon & İstihbarat',
    statusLabel: 'Alımlar Açık',
    title: 'Organize Suç Örgütlerini Çökert',
    desc: 'FBI; yüksek profilli mafya yapılanmalarını, yolsuzlukları, kaçakçılık ağlarını ve ulusal tehditleri gizli soruşturmalarla ortaya çıkaran elit istihbarat birimidir.',
    duties: [
      'Gizli kimlik (undercover) operasyonları ve delil toplama',
      'Büyük banka soygunları ve rehine kurtarma müdahaleleri',
      'Diğer devlet kurumları arası üst düzey güvenlik koordinasyonu'
    ],
    ranks: 'Aday Ajan → Saha Ajanı → Özel Ajan → Birim Şefi → FBI Direktörü',
    salary: 'Saatlik 24.000$ + Operasyon Başarı Primi',
    requirements: 'En az 10. Seviye · Silah & Sürüş Lisansı · Disiplinli RP',
    image: fbiImg,
    imageAlt: 'Federal İstihbarat Bürosu genel merkez binası',
    accentText: 'text-indigo-300'
  },
  polis: {
    key: 'polis',
    shortName: 'Polis',
    name: 'Polis — Emniyet Genel Müdürlüğü',
    subtitle: 'Emniyet & Asayiş Şube',
    categoryLabel: 'Asayiş, Trafik & Özel Harekat',
    statusLabel: 'Alımlar Açık',
    title: 'Sokaklarda Huzur ve Güvenliği Sağla',
    desc: 'Emniyet teşkilatı; 7/24 şehir devriyeleri, trafik denetimleri, acil 112 çağrılarına müdahale ve Özel Harekat (PÖH) baskınları ile şehrin temel güvenlik kalkanıdır.',
    duties: [
      'Şehir içi ve otoban devriyeleri ile trafik kontrolü',
      'Acil ihbarlara hızlı müdahale ve şüpheli takibi',
      'Özel Harekat (PÖH) ile yüksek riskli baskın operasyonları'
    ],
    ranks: 'Polis Memuru → Komiser Yardımcısı → Başkomiser → Emniyet Müdürü',
    salary: 'Saatlik 20.000$ + Ceza & Yakalama Bonusu',
    requirements: 'En az 4. Seviye · Sürücü Belgesi · Aktif Sesli Telsiz',
    image: polisImg,
    imageAlt: 'Gece devriyesindeki modern emniyet müdahale aracı',
    accentText: 'text-sky-300'
  },
  hastane: {
    key: 'hastane',
    shortName: 'Hastane',
    name: 'Hastane — Merkez Sağlık & EMS',
    subtitle: 'Merkez Sağlık & Acil EMS',
    categoryLabel: 'Acil Tıp & Hayat Kurtarma',
    statusLabel: 'Alımlar Açık',
    title: 'Her Saniye Önemli: Hayat Kurtar',
    desc: 'Merkez Devlet Hastanesi ve Acil Sağlık Hizmetleri (EMS); yaralı vatandaşlara olay yerinde ilk yardım, ameliyatlar, sağlık raporları ve ilaç tedariki sağlar.',
    duties: [
      'Ambulans ve hava ambulansı ile acil çağrılara müdahale',
      'Ameliyathane operasyonları ve yoğun bakım tedavileri',
      'Ehliyet ve silah ruhsatı için resmi sağlık raporu düzenleme'
    ],
    ranks: 'Acil Tıp Teknisyeni → Pratisyen Hekim → Uzman Cerrah → Başhekim',
    salary: 'Saatlik 21.500$ + Tedavi & Reçete Geliri',
    requirements: 'En az 3. Seviye · Sabırlı & Yardımsever RP Yaklaşımı',
    image: hastaneImg,
    imageAlt: 'Merkez Devlet Hastanesi acil servis girişi ve ambulans',
    accentText: 'text-rose-300'
  }
};

export const DEFAULT_PROGRAMS: ProgramItem[] = [
  {
    id: 101,
    title: 'Büyükşehir Belediye Meclisi & Esnaf Destek Toplantısı',
    org: 'Belediye',
    datetime: '2026-11-29T20:00',
    desc: 'Belediye binası konferans salonunda yeni vergi indirimleri ve iş yeri ruhsat teşvikleri açıklanacaktır.'
  },
  {
    id: 102,
    title: 'Ortak Şehir Güvenliği ve Kaçakçılık Önleme Tatbikatı',
    org: 'FBI',
    datetime: '2026-11-29T21:30',
    desc: 'FBI ve Emniyet birimlerinin ortak katılımıyla liman bölgesinde yüksek güvenlikli saha tatbikatı.'
  },
  {
    id: 103,
    title: 'Gece Otoban Hız ve Modifiye Denetimi',
    org: 'Polis',
    datetime: '2026-11-30T22:00',
    desc: 'Şehir içi ana arterlerde trafik güvenliği için radar ve plaka kontrolleri gerçekleştirilecektir.'
  },
  {
    id: 104,
    title: 'Ücretsiz İlk Yardım Eğitimi ve Genel Sağlık Taraması',
    org: 'Hastane',
    datetime: '2026-12-01T19:00',
    desc: 'Merkez Hastane bahçesinde tüm vatandaşlara ücretsiz sağlık raporu ve temel ilk yardım semineri.'
  }
];

export const FACTION_PACKAGES: FactionPackage[] = [
  {
    id: 'belediye',
    label: 'Belediye',
    shortPerk: '+50.000$ Şehir Fonu',
    factionName: 'Belediye Personeli',
    bonusDesc: '50.000$ + Resmi Makam Aracı',
    promoCode: 'BELEDIYE26'
  },
  {
    id: 'fbi',
    label: 'FBI',
    shortPerk: 'İstihbarat Paketi',
    factionName: 'FBI Özel Ajanı',
    bonusDesc: 'Şifreli Telsiz + Zırhlı Araç + 45.000$',
    promoCode: 'FBI2026'
  },
  {
    id: 'polis',
    label: 'Polis',
    shortPerk: 'Asayiş Ekipman Seti',
    factionName: 'Emniyet Polisi',
    bonusDesc: 'Devriye Kiti + Çelik Yelek + 40.000$',
    promoCode: 'POLIS2026'
  },
  {
    id: 'hastane',
    label: 'Hastane',
    shortPerk: 'EMS Sağlık Bonusu',
    factionName: 'Hastane Doktoru',
    bonusDesc: 'Acil Müdahale Çantası + 45.000$',
    promoCode: 'HASTANE26'
  }
];
