// Indonesian public holidays, shared by holidays.html and calendar.html.
// Add each new year when the government publishes its joint decree (SKB 3 Menteri), usually in September.
// 2026: https://www.setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2026
// 2027: https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027
const NATIONAL = {
  "2026-01-01": "Tahun Baru 2026",
  "2026-01-16": "Isra Mikraj",
  "2026-02-17": "Tahun Baru Imlek",
  "2026-03-19": "Nyepi",
  "2026-03-21": "Idulfitri",
  "2026-03-22": "Idulfitri",
  "2026-04-03": "Wafat Yesus Kristus",
  "2026-04-05": "Paskah",
  "2026-05-01": "Hari Buruh",
  "2026-05-14": "Kenaikan Yesus Kristus",
  "2026-05-27": "Iduladha",
  "2026-05-31": "Waisak",
  "2026-06-01": "Hari Lahir Pancasila",
  "2026-06-16": "Tahun Baru Islam",
  "2026-08-17": "Hari Kemerdekaan",
  "2026-08-25": "Maulid Nabi Muhammad",
  "2026-12-25": "Natal",

  "2027-01-01": "Tahun Baru 2027",
  "2027-01-05": "Isra Mikraj",
  "2027-02-06": "Tahun Baru Imlek",
  "2027-03-08": "Nyepi",
  "2027-03-10": "Idulfitri",
  "2027-03-11": "Idulfitri",
  "2027-03-26": "Wafat Yesus Kristus",
  "2027-03-28": "Paskah",
  "2027-05-01": "Hari Buruh",
  "2027-05-06": "Kenaikan Yesus Kristus",
  "2027-05-17": "Iduladha",
  "2027-05-20": "Waisak",
  "2027-06-01": "Hari Lahir Pancasila",
  "2027-06-06": "Tahun Baru Islam",
  "2027-08-15": "Maulid Nabi Muhammad",
  "2027-08-17": "Hari Kemerdekaan",
  "2027-12-25": "Natal",
  "2027-12-26": "Isra Mikraj",
};

const CUTI_BERSAMA = {
  "2026-02-16": "Tahun Baru Imlek",
  "2026-03-18": "Nyepi",
  "2026-03-20": "Idulfitri",
  "2026-03-23": "Idulfitri",
  "2026-03-24": "Idulfitri",
  "2026-05-15": "Kenaikan Yesus Kristus",
  "2026-05-28": "Iduladha",
  "2026-12-24": "Natal",

  "2027-02-05": "Tahun Baru Imlek",
  "2027-03-09": "Idulfitri",
  "2027-03-12": "Idulfitri",
  "2027-03-15": "Idulfitri",
  "2027-03-25": "Wafat Yesus Kristus",
  "2027-05-18": "Iduladha",
  "2027-05-19": "Waisak",
  "2027-12-24": "Natal",
};

// Date -> "YYYY-MM-DD" in local time
function dateKey(d) {
  const pad = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

// { name, cuti } for a "YYYY-MM-DD" key, or null on an ordinary day
function holidayOn(key) {
  if (NATIONAL[key]) return { name: NATIONAL[key], cuti: false };
  if (CUTI_BERSAMA[key]) return { name: CUTI_BERSAMA[key], cuti: true };
  return null;
}
