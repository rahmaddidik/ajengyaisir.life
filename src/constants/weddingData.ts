//#region import
import { ICouple } from "@/models/ICouple";
import { IEventDetails } from "@/models/IEvent";
import { IWish } from "@/models/IWish";
//#endregion

export const WEDDING_DATE = new Date("2026-03-28T08:00:00+07:00");

export const WEDDING_DOMAIN = "ajengyaisir.life";

export const BRIDE: ICouple = {
  fullName: "Triana Ajeng Adzkiya, S.I.Kom",
  parentInfo: "Putri dari Bapak Budi Santoso, S.Pd & Ibu Tugini, S.Ag",
  address: "DK. Pesetran, Pringtutul RT002 RW003 Kec. Rowokele, Kab. Kebumen",
};

export const GROOM: ICouple = {
  fullName: "Muhammad Yaisir Alfa Nur Rosyid, S.I.Kom",
  parentInfo:
    "Putra dari Bapak Ihwanul Muslim, S.Ag & Ibu Enik Wijayanti, S.Pd., M.Pd",
  address:
    "Jln. Suruh-Karanggede km 02, Reksosari RT011 RW001, Kec. Suruh, Kab. Semarang",
};

export const EVENT_DETAILS: IEventDetails = {
  day: "SABTU",
  date: "28",
  month: "MARET",
  year: "2026",
  events: [
    { name: "AKAD NIKAH", time: "Pukul 08.00 WIB" },
    { name: "RESEPSI", time: "Pukul 10.00 WIB" },
  ],
};

export const VENUE_ADDRESS =
  "Rumah Bapak Budi Santoso\nDK. Pesetran, Pringtutul RT002 RW003 Kec. Rowokele, Kab. Kebumen";

export const VENUE_MAP_URL = "https://maps.app.goo.gl/nYjBuQnBZKZmL6c1A?g_st=iw";

export const QURAN_VERSE = `"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tentram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."\n\nSungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.`;

export const QURAN_REFERENCE = "- QS. Ar-Rum (30):21 -";

export const BANK_ACCOUNT = {
  bank: "BCA",
  number: "7317318241",
  name: "a.n Triana Ajeng",
};

export const GIFT_ADDRESS =
  "DK. Pesetran, Pringtutul RT002 RW003, Kec. Rowokele, Kab. Kebumen";

export const GIFT_DESCRIPTION =
  "Doa restu Anda adalah karunia terindah bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkan melalui:";

export const PREWEDDING_IMAGES = [
  "/assets/prewedding/DSC_2890.jpeg",
  "/assets/prewedding/DSC_2895.jpeg",
  "/assets/prewedding/DSC_2907.jpeg",
  "/assets/prewedding/DSC_2964.jpeg",
  "/assets/prewedding/DSC_2979.jpeg",
  "/assets/prewedding/DSC_3030.jpeg",
];

export const BACKGROUND_MUSIC_URL = "/assets/music/background.mp3";

export const SAMPLE_WISHES: IWish[] = [
  {
    id: "1",
    name: "Sarah & Ahmad",
    message:
      "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
    createdAt: "2026-03-20",
  },
  {
    id: "2",
    name: "Keluarga Besar PT. Digital",
    message:
      "Barakallahu lakuma wa baraka alaikuma wa jama'a bainakuma fi khair. Selamat!",
    createdAt: "2026-03-21",
  },
  {
    id: "3",
    name: "Dina Amelia",
    message:
      "Semoga samawa dan selalu dalam lindungan Allah SWT. Aamiin.",
    createdAt: "2026-03-22",
  },
  {
    id: "4",
    name: "Budi & Siti",
    message:
      "Selamat menikah! Semoga langgeng sampai kakek nenek. Bahagia selalu untuk kalian berdua.",
    createdAt: "2026-03-23",
  },
  {
    id: "5",
    name: "Rini Wijayanti",
    message:
      "MasyaAllah, senang sekali melihat kalian bersatu. Semoga Allah selalu memberkahi rumah tangga kalian.",
    createdAt: "2026-03-24",
  },
];
