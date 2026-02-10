
import { Project } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p101',
    title: 'Hidrojen Yakıt Hücreli Kargo İHA',
    description: 'Lityum bataryalara alternatif olarak geliştirilen, 4 saat kesintisiz uçuş süresine sahip hidrojen enerjili insansız hava aracı tasarımı.',
    category: 'Havacılık',
    imageUrl: 'https://image.pollinations.ai/prompt/Futuristic%20heavy-duty%20cargo%20drone%2C%20sleek%20white%20and%20blue%20design%2C%20carrying%20a%20glowing%20carbon%20fiber%20container%20over%20a%20neon-lit%20futuristic%20city%20port%2C%208k%2C%20hyper-detailed%2C%20cinematic?width=800&height=600&nologo=true',
    readTime: '12 dk',
    rating: 4.9,
    status: 'Unread',
    major: 'Havacılık ve Uzay',
    year: '2025'
  },
  {
    id: 'p102',
    title: 'Nöromorfik Çip ve Sinaptik İşleme',
    description: 'İnsan beynindeki nöron yapısını taklit ederek veri işleme hızını artıran ve enerji tüketimini 100 kat azaltan yeni nesil işlemci mimarisi.',
    category: 'Donanım',
    imageUrl: 'https://image.pollinations.ai/prompt/Neuromorphic%20processor%20chip%2C%20biological%20neuron%20networks%20woven%20into%20silicon%20circuits%2C%20pulsating%20orange%20light%2C%20macro%20photography%2C%20futuristic%20hardware%2C%20high%20contrast?width=800&height=600&nologo=true',
    readTime: '15 dk',
    rating: 4.8,
    status: 'Unread',
    major: 'Elektronik Mühendisliği',
    year: '2024'
  },
  {
    id: 'p103',
    title: 'Dikey Orman ve Akıllı Bina Cephesi',
    description: 'Şehirlerdeki karbon salınımını azaltmak için binaların dış cephesine entegre edilen, kendi kendini sulayan dikey bitkilendirme projesi.',
    category: 'Sürdürülebilirlik',
    imageUrl: 'https://image.pollinations.ai/prompt/Vertical%20forest%20skyscraper%2C%20green%20plants%20overflowing%20from%20glass%20terraces%2C%20smart%20irrigation%20pipes%20visible%2C%20sustainable%20architecture%2C%20clear%20sky%2C%20architectural%20visualization%2C%208k?width=800&height=600&nologo=true',
    readTime: '8 dk',
    rating: 4.7,
    status: 'Unread',
    major: 'Mimarlık ve Şehircilik',
    year: '2024'
  },
  {
    id: 'p104',
    title: 'Yapay Zeka Destekli Holografik Laboratuvar',
    description: 'Fen bilimleri eğitiminde deneylerin artırılmış gerçeklik ve hologramlar üzerinden yapılmasına olanak sağlayan eğitim platformu.',
    category: 'Eğitim',
    imageUrl: 'https://image.pollinations.ai/prompt/Holographic%20chemistry%20lab%2C%20floating%203D%20molecular%20structures%20in%20a%20high-tech%20dark%20classroom%2C%20glowing%20blue%20and%20purple%2C%20particles%2C%20futuristic%20education%2C%20Unreal%20Engine%205%20render?width=800&height=600&nologo=true',
    readTime: '10 dk',
    rating: 5.0,
    status: 'Unread',
    major: 'Yazılım Geliştirme',
    year: '2025'
  },
  {
    id: 'p105',
    title: 'Lab-on-a-Chip: Anlık Kan Analizi',
    description: 'Tek bir damla kandan saniyeler içinde 50 farklı biyobelirteci analiz edebilen mikro-akışkan çip teknolojisi.',
    category: 'Sağlık',
    imageUrl: 'https://image.pollinations.ai/prompt/Lab-on-a-chip%20device%2C%20tiny%20microfluidic%20channels%20with%20a%20drop%20of%20blood%20reacting%20with%20glowing%20sensors%2C%20clinical%20lab%20setting%2C%20high-tech%20medical%20device%2C%20macro%20lens?width=800&height=600&nologo=true',
    readTime: '9 dk',
    rating: 4.9,
    status: 'Unread',
    major: 'Biyomedikal',
    year: '2024'
  },
  {
    id: 'p106',
    title: 'Uzay Madenciliği İçin Otonom Navigasyon',
    description: 'Asteroit kuşaklarında maden arama faaliyetleri yapacak robotlar için geliştirilen, güneş rüzgarlarından etkilenmeyen haberleşme protokolü.',
    category: 'Uzay',
    imageUrl: 'https://image.pollinations.ai/prompt/Autonomous%20mining%20spacecraft%20near%20a%20dark%20asteroid%2C%20glowing%20drills%2C%20debris%20cloud%2C%20stars%20and%20nebula%20in%20background%2C%20realistic%20space%20tech%2C%20hard%20sci-fi?width=800&height=600&nologo=true',
    readTime: '18 dk',
    rating: 4.9,
    status: 'Unread',
    major: 'Havacılık ve Uzay',
    year: '2026'
  },
  {
    id: 'p107',
    title: 'Grafen Bazlı Su Arıtma Membranları',
    description: 'Deniz suyundan tuzu ve ağır metalleri %99 oranında ayrıştıran, düşük basınçla çalışan ultra verimli filtreler.',
    category: 'Çevre',
    imageUrl: 'https://image.pollinations.ai/prompt/Graphene%20water%20filter%20membrane%20at%20molecular%20level%2C%20water%20molecules%20passing%20through%20a%20hexagonal%20lattice%2C%20pure%20blue%20light%2C%20scientific%203d%20render%2C%20high%20quality?width=800&height=600&nologo=true',
    readTime: '11 dk',
    rating: 4.6,
    status: 'Unread',
    major: 'Malzeme Bilimi',
    year: '2024'
  },
  {
    id: 'p108',
    title: 'Kuantum Rastgele Sayı Üreteci (QRNG)',
    description: 'Siber güvenlikte kırılamaz şifreleme anahtarları oluşturmak için kuantum fotonlarının davranışlarını kullanan donanım birimi.',
    category: 'Güvenlik',
    imageUrl: 'https://image.pollinations.ai/prompt/Quantum%20random%20number%20generator%2C%20laser%20beams%20hitting%20a%20crystal%2C%20chaotic%20photon%20patterns%2C%20cyber%20security%20laboratory%2C%20dark%20room%20with%20glowing%20indicators?width=800&height=600&nologo=true',
    readTime: '14 dk',
    rating: 4.8,
    status: 'Unread',
    major: 'Kuantum Fiziği',
    year: '2024'
  },
  {
    id: 'p109',
    title: 'Sentetik Deri ve Biyonik Protez Entegrasyonu',
    description: 'Ampute bireylerin protezleri üzerinden basınç ve sıcaklık hissini algılamasını sağlayan, sinir ucu bağlantılı yapay deri çalışması.',
    category: 'Robotik',
    imageUrl: 'https://image.pollinations.ai/prompt/Bionic%20prosthetic%20hand%20with%20translucent%20synthetic%20skin%2C%20internal%20wires%20and%20sensors%20visible%2C%20warm%20human-like%20touch%2C%20futuristic%20medical%20robotics%2C%20portrait%20lighting?width=800&height=600&nologo=true',
    readTime: '16 dk',
    rating: 4.7,
    status: 'Unread',
    major: 'Mekatronik',
    year: '2025'
  },
  {
    id: 'p110',
    title: 'Akıllı Şebeke (Smart Grid) Optimizasyonu',
    description: 'Yenilenebilir enerji kaynaklarını gerçek zamanlı analiz ederek elektrik dağıtımını dengeleyen makine öğrenmesi algoritmaları.',
    category: 'Enerji',
    imageUrl: 'https://image.pollinations.ai/prompt/Smart%20energy%20grid%20map%20of%20a%20futuristic%20city%2C%20pulsating%20green%20lines%20of%20electricity%2C%20wind%20turbines%20and%20solar%20farms%2C%20data%20dashboard%20aesthetic%2C%20night%20time?width=800&height=600&nologo=true',
    readTime: '7 dk',
    rating: 4.5,
    status: 'Unread',
    major: 'Elektrik Mühendisliği',
    year: '2024'
  },
  {
    id: 'p111',
    title: 'Çok Dilli Eşzamanlı Çeviri Kulaklığı',
    description: 'Düşük gecikmeli NLP modelleri ile 40 farklı dilde profesyonel düzeyde simultane çeviri yapabilen kulaklık prototipi.',
    category: 'Teknoloji',
    imageUrl: 'https://image.pollinations.ai/prompt/Sleek%20bone-conduction%20translation%20earpiece%2C%20minimalist%20design%2C%20holographic%20language%20symbols%20floating%20around%20it%2C%20professional%20studio%20lighting%2C%20tech%20accessory?width=800&height=600&nologo=true',
    readTime: '6 dk',
    rating: 4.4,
    status: 'Unread',
    major: 'Yazılım Geliştirme',
    year: '2024'
  },
  {
    id: 'p112',
    title: 'Mikro-Plastik Toplayıcı Otonom Bot',
    description: 'Göl ve nehir yüzeylerindeki mikro-plastikleri emerek filtreleyen, güneş enerjisiyle çalışan GPS destekli yüzen robot.',
    category: 'Çevre',
    imageUrl: 'https://image.pollinations.ai/prompt/Solar-powered%20autonomous%20aquatic%20robot%20cleaning%20micro-plastics%20from%20a%20crystal%20clear%20lake%2C%20modern%20sleek%20boat%20design%2C%20eco-technology%2C%20bright%20morning%20sun?width=800&height=600&nologo=true',
    readTime: '13 dk',
    rating: 4.7,
    status: 'Unread',
    major: 'Mekatronik',
    year: '2023'
  }
];

export const MAJORS = [
  { name: 'Havacılık ve Uzay', icon: 'rocket_launch', color: 'bg-slate-700' },
  { name: 'Elektronik Mühendisliği', icon: 'memory', color: 'bg-orange-500' },
  { name: 'Mimarlık ve Şehircilik', icon: 'domain', color: 'bg-emerald-500' },
  { name: 'Yazılım Geliştirme', icon: 'code', color: 'bg-indigo-500' },
  { name: 'Biyomedikal', icon: 'medical_services', color: 'bg-rose-500' },
  { name: 'Kuantum Fiziği', icon: 'science', color: 'bg-purple-500' },
  { name: 'Mekatronik', icon: 'smart_toy', color: 'bg-blue-500' },
  { name: 'Malzeme Bilimi', icon: 'layers', color: 'bg-teal-500' }
];
