```react
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  Map as MapIcon,
  Bell,
  Waves,
  Building2,
  CloudRain,
  BookOpen,
  Newspaper,
  ShieldAlert,
  Info,
  Settings,
  Search,
  MapPin,
  Globe,
  User,
  Menu,
  X,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ExternalLink,
  PhoneCall,
  CheckSquare,
  Square,
  RefreshCw,
  Filter,
  ChevronRight,
  Compass,
  Droplets,
  Umbrella,
  LifeBuoy,
  Database,
  Lock,
  Sparkles,
  Award,
  RotateCcw,
  Plus,
  Trash2,
  Layers
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  AreaChart,
  Area
} from 'recharts';

// ============================================================================
// 1. BILINGUAL TRANSLATION DICTIONARY (ENGLISH & BAHASA MALAYSIA)
// ============================================================================
const TRANSLATIONS = {
  en: {
    appName: 'FloodGuard Malaysia',
    tagline: 'Be Aware. Stay Safe.',
    subTagline: 'Kesedaran Awal, Keselamatan Bersama.',
    demoBadge: 'DEMONSTRATION DATA • ACADEMIC PROTOTYPE',
    demoNotice:
      'All statistics, alerts, water levels, and PPS statuses shown are simulated demonstration records for academic prototype evaluation. Always refer to official Malaysian agencies (NADMA, JPS/Public InfoBanjir, METMalaysia) during real emergencies.',
    nav: {
      dashboard: 'Dashboard',
      map: 'Flood Map',
      alerts: 'Flood Alerts',
      rivers: 'River Monitoring',
      pps: 'PPS Directory',
      weather: 'Weather & Monsoon',
      education: 'Flood Education',
      news: 'News & Updates',
      emergency: 'Emergency Ready',
      about: 'About FloodGuard',
      settings: 'Settings'
    },
    topbar: {
      searchPlaceholder: 'Search states, districts, rivers, PPS...',
      selectedLocation: 'Monitored Area',
      guestMode: 'Guest Access',
      notifications: 'Alerts'
    },
    dashboard: {
      title: 'Malaysia Flood Monitoring Dashboard',
      subtitle: 'Monitor flood conditions, receive important updates and stay prepared.',
      kpiLocations: 'Simulated Flood Locations',
      kpiDistricts: 'Monitored Districts',
      kpiPps: 'Simulated Active PPS',
      kpiWeather: 'Weather Advisories',
      kpiRivers: 'River Stations Online',
      lastUpdated: 'Last Prototype Sync',
      statusTitle: 'Application Flood Status Classifications',
      statusNote:
        'Display classifications used within FloodGuard for situational awareness. Not a substitute for official JPS/NADMA warning sirens.',
      statusNormal: 'NORMAL',
      statusNormalDesc: 'Water levels and rainfall remain within normal seasonal thresholds. Routine monitoring active.',
      statusAdvisory: 'ADVISORY',
      statusAdvisoryDesc: 'Elevated rainfall forecast or rising river trends observed. Residents in low-lying areas should stay alert.',
      statusWarning: 'WARNING',
      statusWarningDesc: 'Significant water level rise near alert thresholds. Prepare emergency kits and monitor evacuation routes.',
      statusDanger: 'DANGER',
      statusDangerDesc: 'Critical simulated threshold exceeded. Follow official authority evacuation orders immediately.',
      latestUpdates: 'Latest Prototype Updates & Advisories',
      quickAccess: 'Quick Emergency & Monitoring Access',
      stateExplorer: 'Malaysia State & Federal Territory Directory'
    },
    map: {
      title: 'Interactive Malaysia Flood & Hazard Map',
      subtitle: 'Explore states, districts, simulated flood markers, river stations, and PPS locations across Malaysia.',
      layers: 'Map Layers',
      legend: 'Map Legend',
      filterState: 'Focus Region / State',
      allMalaysia: 'All Malaysia (Overview)',
      layerFlood: 'Flood-Affected Locations (Sim)',
      layerRisk: 'Flood-Risk Zones (Sim)',
      layerRivers: 'River Monitoring Stations',
      layerPps: 'PPS Evacuation Centres',
      layerWeather: 'Weather Advisories',
      layerUser: 'Selected User Location'
    },
    alerts: {
      title: 'Smart Location Flood Alerts',
      subtitle: 'Configure monitored locations across Malaysia and review simulated regional advisories.',
      savedLocations: 'Your Monitored Locations',
      addLocation: 'Add Location to Monitor',
      notificationsToggle: 'In-App Alert Notifications',
      markAllRead: 'Mark All Read',
      filterByState: 'Filter by State',
      filterBySeverity: 'Filter by Category'
    },
    rivers: {
      title: 'River Water-Level Monitoring',
      subtitle: 'Simulated hydrological telemetry inspired by JPS Public InfoBanjir station networks.',
      currentLevel: 'Current Level',
      previousLevel: 'Previous Reading',
      threshold: 'Warning Threshold (Sim)',
      trend: 'Trend',
      historyChart: '24-Hour Water Level Hydrograph (Simulated)'
    },
    pps: {
      title: 'PPS Directory (Pusat Pemindahan Sementara)',
      subtitle: 'Searchable directory of Temporary Evacuation Centres across Malaysian states and districts.',
      facilities: 'Available Facilities',
      capacity: 'Simulated Capacity',
      status: 'Status',
      directions: 'Directions (Google Maps)',
      viewOnMap: 'Locate on Map'
    },
    weather: {
      title: 'Malaysian Weather & Monsoon Centre',
      subtitle: 'Seasonal monsoon patterns, rainfall distribution insights, and official METMalaysia guidance.',
      neMonsoon: 'Northeast Monsoon (Nov – Mar)',
      swMonsoon: 'Southwest Monsoon (May – Sep)',
      interMonsoon: 'Inter-Monsoon Periods (Apr & Oct)'
    },
    education: {
      title: 'Flood Education & Preparedness Centre',
      subtitle: 'Interactive learning modules and knowledge check designed for Malaysian students and families.',
      quizTab: 'Interactive Safety Quiz',
      modulesTab: '10 Essential Flood Topics'
    },
    emergency: {
      title: 'Emergency Ready Mode',
      subtitle: 'Actionable safety protocols before, during, and after a flood, plus interactive readiness checklist.',
      emergencyCall: 'MALAYSIA EMERGENCY HOTLINE: 999',
      before: 'Before a Flood',
      during: 'During a Flood',
      after: 'After a Flood',
      checklist: 'Interactive Family Emergency Kit Checklist'
    },
    news: {
      title: 'Malaysian Flood News & Official Data Sources',
      subtitle: 'Verified institutional directories and sample awareness bulletins.'
    },
    about: {
      title: 'About FloodGuard Malaysia',
      subtitle: 'Academic Product Prototype • Semester 2 Matriculation Wajib English Project'
    },
    settings: {
      title: 'Application Settings & Privacy',
      subtitle: 'Manage language preferences, default monitored location, accessibility, and local prototype data.'
    }
  },
  bm: {
    appName: 'FloodGuard Malaysia',
    tagline: 'Kesedaran Awal, Keselamatan Bersama.',
    subTagline: 'Be Aware. Stay Safe.',
    demoBadge: 'DATA DEMONSTRASI • PROTOTIP AKADEMIK',
    demoNotice:
      'Semua statistik, amaran, paras air dan status PPS yang dipaparkan adalah rekod simulasi untuk penilaian prototaip akademik. Sentiasa rujuk agensi rasmi Malaysia (NADMA, JPS/Public InfoBanjir, METMalaysia) semasa kecemasan sebenar.',
    nav: {
      dashboard: 'Papan Pemuka',
      map: 'Peta Banjir',
      alerts: 'Amaran Banjir',
      rivers: 'Pemantauan Sungai',
      pps: 'Direktori PPS',
      weather: 'Cuaca & Monsun',
      education: 'Pendidikan Banjir',
      news: 'Berita & Sumber',
      emergency: 'Persediaan Kecemasan',
      about: 'Tentang FloodGuard',
      settings: 'Tetapan'
    },
    topbar: {
      searchPlaceholder: 'Cari negeri, daerah, sungai, PPS...',
      selectedLocation: 'Kawasan Dipantau',
      guestMode: 'Mod Tetamu',
      notifications: 'Amaran'
    },
    dashboard: {
      title: 'Papan Pemuka Pemantauan Banjir Malaysia',
      subtitle: 'Pantau keadaan banjir, terima maklumat terkini dan kekal bersedia.',
      kpiLocations: 'Lokasi Banjir Simulasi',
      kpiDistricts: 'Daerah Dipantau',
      kpiPps: 'PPS Aktif Simulasi',
      kpiWeather: 'Nasihat Cuaca',
      kpiRivers: 'Stesen Sungai Aktif',
      lastUpdated: 'Kemas Kini Prototaip',
      statusTitle: 'Klasifikasi Status Banjir Aplikasi',
      statusNote:
        'Klasifikasi paparan dalam FloodGuard untuk kesedaran situasi. Tidak menggantikan siren amaran rasmi JPS/NADMA.',
      statusNormal: 'NORMAL',
      statusNormalDesc: 'Paras air dan hujan berada dalam julat bermusim biasa. Pemantauan rutin aktif.',
      statusAdvisory: 'NASIHAT',
      statusAdvisoryDesc: 'Ramalan hujan lebat atau trend kenaikan paras air dikesan. Penduduk kawasan rendah perlu berwaspada.',
      statusWarning: 'AMARAN',
      statusWarningDesc: 'Kenaikan paras air ketara menghampiri tahap waspada. Sediakan beg kecemasan dan pantau laluan pemindahan.',
      statusDanger: 'BAHAYA',
      statusDangerDesc: 'Tahap kritikal simulasi dilepasi. Patuhi arahan pemindahan pihak berkuasa dengan segera.',
      latestUpdates: 'Maklumat Terkini & Nasihat Prototaip',
      quickAccess: 'Akses Pantas Kecemasan & Pemantauan',
      stateExplorer: 'Direktori Negeri & Wilayah Persekutuan Malaysia'
    },
    map: {
      title: 'Peta Interaktif Banjir & Risiko Malaysia',
      subtitle: 'Terokai negeri, daerah, penanda banjir simulasi, stesen sungai dan lokasi PPS di seluruh Malaysia.',
      layers: 'Lapisan Peta',
      legend: 'Petunjuk Peta',
      filterState: 'Fokus Wilayah / Negeri',
      allMalaysia: 'Seluruh Malaysia (Gambaran Keseluruhan)',
      layerFlood: 'Lokasi Terjejas Banjir (Sim)',
      layerRisk: 'Zon Risiko Banjir (Sim)',
      layerRivers: 'Stesen Pemantauan Sungai',
      layerPps: 'Pusat Pemindahan Sementara (PPS)',
      layerWeather: 'Nasihat Cuaca',
      layerUser: 'Lokasi Pilihan Pengguna'
    },
    alerts: {
      title: 'Amaran Banjir Lokasi Pintar',
      subtitle: 'Tetapkan lokasi pantauan di Malaysia dan semak nasihat wilayah simulasi.',
      savedLocations: 'Lokasi Pantauan Anda',
      addLocation: 'Tambah Lokasi Pantauan',
      notificationsToggle: 'Notifikasi Amaran Dalam Aplikasi',
      markAllRead: 'Tanda Semua Dibaca',
      filterByState: 'Tapis Mengikut Negeri',
      filterBySeverity: 'Tapis Mengikut Kategori'
    },
    rivers: {
      title: 'Pemantauan Paras Air Sungai',
      subtitle: 'Telemetri hidrologi simulasi yang diinspirasikan daripada rangkaian stesen Public InfoBanjir JPS.',
      currentLevel: 'Paras Semasa',
      previousLevel: 'Bacaan Terdahulu',
      threshold: 'Tahap Amaran (Sim)',
      trend: 'Trend',
      historyChart: 'Hidrograf Paras Air 24-Jam (Simulasi)'
    },
    pps: {
      title: 'Direktori PPS (Pusat Pemindahan Sementara)',
      subtitle: 'Direktori carian Pusat Pemindahan Sementara mengikut negeri dan daerah di Malaysia.',
      facilities: 'Kemudahan Tersedia',
      capacity: 'Kapasiti Simulasi',
      status: 'Status',
      directions: 'Arah Lokasi (Google Maps)',
      viewOnMap: 'Lihat di Peta'
    },
    weather: {
      title: 'Pusat Cuaca & Monsun Malaysia',
      subtitle: 'Corak monsun bermusim, taburan hujan dan panduan rasmi METMalaysia.',
      neMonsoon: 'Monsun Timur Laut (Nov – Mac)',
      swMonsoon: 'Monsun Barat Daya (Mei – Sep)',
      interMonsoon: 'Peralihan Monsun (Apr & Okt)'
    },
    education: {
      title: 'Pusat Pendidikan & Kesedaran Banjir',
      subtitle: 'Modul pembelajaran interaktif dan kuiz keselamatan untuk pelajar serta komuniti Malaysia.',
      quizTab: 'Kuiz Keselamatan Interaktif',
      modulesTab: '10 Topik Penting Banjir'
    },
    emergency: {
      title: 'Mod Persediaan Kecemasan',
      subtitle: 'Protokol keselamatan sebelum, semasa dan selepas banjir berserta senarai semak interaktif.',
      emergencyCall: 'TALIAN KECEMASAN MALAYSIA: 999',
      before: 'Sebelum Banjir',
      during: 'Semasa Banjir',
      after: 'Selepas Banjir',
      checklist: 'Senarai Semak Kit Kecemasan Keluarga Interaktif'
    },
    news: {
      title: 'Berita Banjir & Sumber Data Rasmi Malaysia',
      subtitle: 'Direktori institusi rasmi yang disahkan dan buletin kesedaran contoh.'
    },
    about: {
      title: 'Tentang FloodGuard Malaysia',
      subtitle: 'Prototaip Produk Akademik • Projek Bahasa Inggeris Wajib Matrikulasi Semester 2'
    },
    settings: {
      title: 'Tetapan Aplikasi & Privasi',
      subtitle: 'Urus pilihan bahasa, lokasi lalai, kebolehcapaian dan data demonstrasi tempatan.'
    }
  }
};

// ============================================================================
// 2. MALAYSIA STATES, FEDERAL TERRITORIES & DISTRICTS DATASET
// ============================================================================
const MALAYSIA_STATES = [
  {
    id: 'perlis',
    name: 'Perlis',
    type: 'State',
    capital: 'Kangar',
    coords: [6.4449, 100.2048],
    zoom: 11,
    status: 'NORMAL',
    districts: ['Kangar', 'Arau', 'Padang Besar'],
    monsoonNote: 'Affected mainly during Northeast Monsoon transition and heavy afternoon convective storms.',
    monsoonNoteBm: 'Terjejas terutamanya semasa peralihan Monsun Timur Laut dan ribut petir petang.'
  },
  {
    id: 'kedah',
    name: 'Kedah',
    type: 'State',
    capital: 'Alor Setar',
    coords: [6.1184, 100.3685],
    zoom: 9,
    status: 'WARNING',
    districts: [
      'Kota Setar',
      'Kuala Muda',
      'Kubang Pasu',
      'Baling',
      'Kulim',
      'Sik',
      'Pendang',
      'Yan',
      'Langkawi',
      'Padang Terap',
      'Pokok Sena',
      'Bandar Baharu'
    ],
    monsoonNote: 'River basins such as Sungai Muda and Sungai Kedah require close observation during prolonged rain.',
    monsoonNoteBm: 'Lembangan sungai seperti Sungai Muda dan Sungai Kedah memerlukan pemantauan rapi semasa hujan berpanjangan.'
  },
  {
    id: 'pulau-pinang',
    name: 'Pulau Pinang',
    type: 'State',
    capital: 'George Town',
    coords: [5.4141, 100.3288],
    zoom: 10,
    status: 'ADVISORY',
    districts: ['Timur Laut', 'Barat Daya', 'Seberang Perai Utara', 'Seberang Perai Tengah', 'Seberang Perai Selatan'],
    monsoonNote: 'High-intensity rainfall combined with high tide events can trigger localized urban flash floods.',
    monsoonNoteBm: 'Hujan lebat berintensiti tinggi berserta fenomena air pasang besar boleh mencetuskan banjir kilat bandar.'
  },
  {
    id: 'perak',
    name: 'Perak',
    type: 'State',
    capital: 'Ipoh',
    coords: [4.5975, 101.0901],
    zoom: 9,
    status: 'NORMAL',
    districts: ['Kinta', 'Larut, Matang dan Selama', 'Hilir Perak', 'Manjung', 'Kerian', 'Kuala Kangsar', 'Batang Padang', 'Hulu Perak', 'Perak Tengah', 'Kampar', 'Muallim', 'Bagan Datuk'],
    monsoonNote: 'Perak River basin and coastal Kerian/Hilir Perak districts are monitored during inter-monsoon periods.',
    monsoonNoteBm: 'Lembangan Sungai Perak serta daerah pesisir Kerian dan Hilir Perak dipantau semasa peralihan monsun.'
  },
  {
    id: 'selangor',
    name: 'Selangor',
    type: 'State',
    capital: 'Shah Alam',
    coords: [3.0738, 101.5183],
    zoom: 9,
    status: 'ADVISORY',
    districts: ['Petaling', 'Klang', 'Hulu Langat', 'Gombak', 'Kuala Langat', 'Sepang', 'Kuala Selangor', 'Hulu Selangor', 'Sabak Bernam'],
    monsoonNote: 'Dense urban drainage basins in Klang Valley are sensitive to sudden inter-monsoon thunderstorms.',
    monsoonNoteBm: 'Lembangan saliran bandar padat di Lembah Klang sensitif terhadap ribut petir mengejut peralihan monsun.'
  },
  {
    id: 'negeri-sembilan',
    name: 'Negeri Sembilan',
    type: 'State',
    capital: 'Seremban',
    coords: [2.7258, 101.9424],
    zoom: 9,
    status: 'NORMAL',
    districts: ['Seremban', 'Port Dickson', 'Jempol', 'Tampin', 'Kuala Pilah', 'Rembau', 'Jelebu'],
    monsoonNote: 'Low-lying areas near Sungai Linggi and Sungai Muar tributaries are monitored during heavy downpours.',
    monsoonNoteBm: 'Kawasan rendah berhampiran anak Sungai Linggi dan Sungai Muar dipantau semasa hujan lebat.'
  },
  {
    id: 'melaka',
    name: 'Melaka',
    type: 'State',
    capital: 'Melaka Tengah',
    coords: [2.1896, 102.2501],
    zoom: 10,
    status: 'NORMAL',
    districts: ['Melaka Tengah', 'Alor Gajah', 'Jasin'],
    monsoonNote: 'Sungai Melaka and Sungai Duyong catchments are closely tracked during coastal spring tides.',
    monsoonNoteBm: 'Tadahan Sungai Melaka dan Sungai Duyong dipantau rapat semasa air pasang besar pantai.'
  },
  {
    id: 'johor',
    name: 'Johor',
    type: 'State',
    capital: 'Johor Bahru',
    coords: [1.4927, 103.7414],
    zoom: 8,
    status: 'WARNING',
    districts: ['Johor Bahru', 'Batu Pahat', 'Kluang', 'Kulai', 'Muar', 'Kota Tinggi', 'Segamat', 'Pontian', 'Tangkak', 'Mersing'],
    monsoonNote: 'Eastern and central districts (Kota Tinggi, Segamat, Batu Pahat) experience heightened Northeast Monsoon exposure.',
    monsoonNoteBm: 'Daerah timur dan tengah (Kota Tinggi, Segamat, Batu Pahat) terdedah kepada hujan Monsun Timur Laut.'
  },
  {
    id: 'pahang',
    name: 'Pahang',
    type: 'State',
    capital: 'Kuantan',
    coords: [3.8126, 103.3256],
    zoom: 8,
    status: 'WARNING',
    districts: ['Kuantan', 'Temerloh', 'Bentong', 'Raub', 'Jerantut', 'Maran', 'Pekan', 'Rompin', 'Lipis', 'Cameron Highlands', 'Bera'],
    monsoonNote: 'Major Pahang River tributaries and East Coast districts require continuous monitoring from Nov to March.',
    monsoonNoteBm: 'Anak sungai utama Sungai Pahang dan daerah Pantai Timur memerlukan pemantauan berterusan dari Nov hingga Mac.'
  },
  {
    id: 'terengganu',
    name: 'Terengganu',
    type: 'State',
    capital: 'Kuala Terengganu',
    coords: [5.3117, 103.1324],
    zoom: 8,
    status: 'DANGER',
    districts: ['Kuala Terengganu', 'Kemaman', 'Dungun', 'Besut', 'Setiu', 'Hulu Terengganu', 'Marang', 'Kuala Nerus'],
    monsoonNote: 'Direct East Coast exposure to Northeast Monsoon surges brings heavy continuous rain to Kemaman and Hulu Terengganu.',
    monsoonNoteBm: 'Pendedahan terus Pantai Timur kepada luruan Monsun Timur Laut membawa hujan lebat berterusan ke Kemaman dan Hulu Terengganu.'
  },
  {
    id: 'kelantan',
    name: 'Kelantan',
    type: 'State',
    capital: 'Kota Bharu',
    coords: [6.1254, 102.2381],
    zoom: 8,
    status: 'DANGER',
    districts: ['Kota Bharu', 'Pasir Mas', 'Tumpat', 'Bachok', 'Pasir Puteh', 'Tanah Merah', 'Machang', 'Kuala Krai', 'Gua Musang', 'Jeli'],
    monsoonNote: 'Sungai Golok and Sungai Kelantan basins experience major seasonal monsoon swelling between November and January.',
    monsoonNoteBm: 'Lembangan Sungai Golok dan Sungai Kelantan mengalami peningkatan paras air bermusim antara November dan Januari.'
  },
  {
    id: 'sabah',
    name: 'Sabah',
    type: 'State',
    capital: 'Kota Kinabalu',
    coords: [5.9804, 116.0735],
    zoom: 7,
    status: 'ADVISORY',
    districts: [
      'Kota Kinabalu',
      'Penampang',
      'Putatan',
      'Papar',
      'Tuaran',
      'Kota Belud',
      'Kudat',
      'Sandakan',
      'Tawau',
      'Lahad Datu',
      'Semporna',
      'Keningau',
      'Beaufort',
      'Sipitang',
      'Ranau'
    ],
    monsoonNote: 'Beaufort (Sungai Padas), Kota Belud, and Penampang (Sungai Moyog) are key flood-monitored zones.',
    monsoonNoteBm: 'Beaufort (Sungai Padas), Kota Belud dan Penampang (Sungai Moyog) merupakan zon utama pemantauan banjir.'
  },
  {
    id: 'sarawak',
    name: 'Sarawak',
    type: 'State',
    capital: 'Kuching',
    coords: [1.5533, 110.3592],
    zoom: 7,
    status: 'ADVISORY',
    districts: [
      'Kuching',
      'Samarahan',
      'Serian',
      'Sri Aman',
      'Betong',
      'Sarikei',
      'Sibu',
      'Mukah',
      'Bintulu',
      'Miri',
      'Limbang',
      'Kapit'
    ],
    monsoonNote: 'Landas season (Northeast Monsoon) brings heavy rainfall across Kuching, Samarahan, Sibu, and Baram/Limbang basins.',
    monsoonNoteBm: 'Musim Landas (Monsun Timur Laut)
