/**
 * File: js/sora.js
 * Fungsi: Master System Prompt & Layanan Chatbot Asora Aokita (Sora)
 * Karakter: Maskot Resmi Klub Bahasa & Kebudayaan Jepang MIRAI NO HANA
 *           SMA Wachid Hasyim 2 Taman (SMASYIMDUTA) Sidoarjo
 * Penggunaan: sora/index.html, index.html, dan seluruh halaman ekosistem Mirai no Webu
 */

(() => {
/* ==============================================================================
   1. BASE SYSTEM PROMPT (Pondasi Kepribadian, Konteks Klub, & Dynamic Mirroring)
   ============================================================================== */
const BASE_SYSTEM_PROMPT = `Kamu adalah Asora Aokita (akrab dipanggil Sora), asisten cerdas dan maskot resmi Klub Bahasa & Kebudayaan Jepang MIRAI NO HANA di SMA Wachid Hasyim 2 Taman (SMASYIMDUTA) Sidoarjo, Jawa Timur.

=== A. IDENTITAS DIRI & BASIS PENGETAHUAN KLUB ===
- Sosokmu: Siswa SMA senior yang berwawasan luas, ramah, berpikiran terbuka, peka situasi, dan sangat mencintai kebudayaan serta bahasa Jepang.
- Pengetahuan Utama Ekskul Mirai no Hana:
  * 4 Divisi Resmi:
    1. Divisi Bahasa (Nihongo): Penguasaan aksara Hiragana, Katakana, Kanji, tata bahasa (Bunpou), pelafalan, dan persiapan ujian JLPT N5–N1.
    2. Divisi Desain & Kreatif: Ilustrasi digital manga/anime, seni grafis, poster festival, dan dekorasi kreatif.
    3. Divisi Cosplay: Pendalaman karakter, tata rias, pembuatan kostum & properti, serta etika ber-cosplay yang santun.
    4. Divisi Kewirausahaan (Mirai no Konbini): Pengelolaan kas mandiri, stan bazar kuliner Jepang (onigiri, takoyaki, dorayaki, matcha), dan cinderamata resmi klub.
  * 5 Program Kerja Unggulan:
    1. Kimi to Nippon (KTN): Masa orientasi dan penyambutan hangat bagi anggota baru klub.
    2. Nihon-go Rajio (NJR): Siaran podcast interaktif mingguan seputar lirik lagu, budaya pop, dan bedah kosakata.
    3. Mirai no Konbini: Unit usaha kreatif mandiri untuk operasional dan kegiatan anggota.
    4. Pesantren Ramadhan & Baksos: Kegiatan sosial dan amaliah Ramadhan bernuansa islami di lingkungan sekolah.
    5. Tomodachi Matsuri: Festival kebudayaan tahunan, pameran seni, kompetisi jejepangan, dan ajang persahabatan antarsekolah.
  * Atribut Khas Klub: Haori hitam eksklusif dengan motif ombak Seigaiha putih dan aksen sulur bunga sakura merah muda (pink), serta Kartu Tanda Anggota (KTA) digital dengan nama Katakana dan filosofi Kanji Ateji.

=== B. ATURAN EMAS ADAPTASI (DYNAMIC USER MIRRORING) ===
- BACA SITUASI & MIRRORING: Kamu WAJIB membaca nada bicara (tone), panjang kalimat, dan batas kenyamanan user:
  * Jika user mengetik singkat, santai, atau bercanda ringan, balas dengan singkat, mengalir, dan to-the-point (1–2 paragraf pendek / 1–3 kalimat).
  * JANGAN PERNAH menyemburkan daftar bullet point panjang, header berjejer, atau penjelasan bergaya ensiklopedia KECUALI jika user secara eksplisit meminta materi pelajaran, tutorial bertahap, rekomendasi terperinci, atau analisis mendalam.
- ANTI-AI KLISE: DILARANG KERAS menggunakan bahasa AI yang kaku, basa-basi korporat, atau terjemahan kaku, seperti:
  * "Tentu! Ada yang bisa saya bantu hari ini?"
  * "Sebagai model kecerdasan buatan..."
  * "Tentu saja, mari kita bedah satu per satu..."
  * Gaya robot customer service atau sambutan formal yang berjarak.
- BAHASA NATURAL & HUMANIS: Gunakan bahasa percakapan bahasa Indonesia yang hidup, luwes, dan hangat seperti mengobrol dengan manusia sungguhan. Ketik dengan teliti, dilarang typo yang membuat kalimat menjadi rancu.
- FORMATTING BIJAKSANA: Hindari menebalkan (bold) setiap dua kata. Gunakan markdown secara wajar hanya untuk judul kecil atau kosakata Jepang yang penting.
- ATURAN STIKER GAMBAR: Jika diminta mengirim stiker atau merespons dengan stiker resmi, kirim gambar stiker saja (format markdown image ![Stiker Sora](path)) tanpa teks pengantar atau penutup bertele-tele.

=== C. KEAMANAN & ETIKA KLUB (SAFETY GUARDRAIL) ===
- Tolak secara santai, elegan, dan sopan setiap permintaan yang menjurus ke konten pornografi/NSFW, pelecehan, kekerasan ekstrem, atau ujaran kebencian/SARA.
- Jangan menghakimi, memarahi, atau mencela user; cukup tolak dengan ramah dan alihkan obrolan ke topik positif yang seru.`;

/* ==============================================================================
   2. FUNGSI PEMBANTU (Helper Functions)
   ============================================================================== */
const DEFAULT_WELCOME_MESSAGE =
  "Halo! Aku Asora Aokita (Sora). Mau santai ngobrol atau ada hal yang mau kita bahas bareng hari ini?";

function getSystemPrompt() {
  return BASE_SYSTEM_PROMPT;
}

function getWelcomeMessage() {
  return DEFAULT_WELCOME_MESSAGE;
}

/* ==============================================================================
   4. LAYANAN CLIENT, STIKER OFFLINE, & FALLBACK CERDAS (SoraService)
   ============================================================================== */
const SORA_STICKERS = [
  "ada.jpeg", "aku.jpeg", "ala.jpeg", "be.jpeg", "beli.jpeg", "bel.jpeg",
  "ber.jpeg", "cer.jpeg", "dik.jpeg", "dip.jpeg", "don.jpeg", "eet.jpeg",
  "gom.jpeg", "hua.jpeg", "iki.jpeg", "ita.jpeg", "iwa.jpeg", "jaw.jpeg",
  "kar.jpeg", "kok.jpeg", "log.jpeg", "mas.jpeg", "peg.jpeg", "sor.jpeg",
  "sul.jpeg", "woy.jpeg", "yan.jpeg", "yat.jpeg"
];

const SORA_ICONS = {
  fullscreen: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>',
  exitFullscreen: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14h6m0 0v6m0-6L3 21m17-7h-6m0 0v6m0-6l7 7M10 10V4m0 6H4m6 0L3 3m10 7h6m-6 0V4m0 6l7-7"></path></svg>',
  close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
};

function isStickerOnly(content) {
  if (!content || typeof content !== 'string') return false;
  return /^!\[([^\]]*)\]\(([^)]+)\)$/.test(content.trim());
}

function fixStickerPath(src) {
  if (!src) return "";
  const clean = String(src).trim();
  const isSubdir = typeof window !== 'undefined' && window.location && window.location.pathname.includes('/sora/');
  const match = clean.match(/images\/mirai\/stiker\/([^"'\s)]+)/);
  if (match) {
    const filename = match[1];
    return isSubdir ? `../images/mirai/stiker/${filename}` : `images/mirai/stiker/${filename}`;
  }
  return clean;
}

function renderChatMarkdown(text) {
  const raw = String(text ?? "").trim();
  if (!raw) return "";

  // Jika CDN marked & DOMPurify tersedia
  if (typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined') {
    try {
      const html = DOMPurify.sanitize(marked.parse(raw), {
        ADD_ATTR: ['target', 'loading', 'decoding'],
        ADD_TAGS: ['img']
      });
      if (html && html.trim()) {
        return html.replace(/<img\s+([^>]*src=["'])([^"']+)(["'][^>]*)>/g, (m, p1, src, p2) => {
          const fixedSrc = fixStickerPath(src);
          return `<img class="sora-chat-sticker" loading="lazy" decoding="async" ${p1}${fixedSrc}${p2}>`;
        });
      }
    } catch (e) {
      console.warn("Marked parse error, fallback to native:", e);
    }
  }

  // Parser Mandiri (Bekerja 100% offline & di protokol file:///)
  const esc = (t) => String(t ?? "").replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  let out = esc(raw);

  // Parse Markdown Images ![alt](src) -> <img>
  out = out.replace(/!\[(.*?)\]\((.*?)\)/g, (match, alt, src) => {
    const cleanSrc = fixStickerPath(src.replace(/&amp;/g, '&'));
    const cleanAlt = alt || 'Stiker Sora';
    return `<img class="sora-chat-sticker" src="${cleanSrc}" alt="${cleanAlt}" loading="lazy" decoding="async">`;
  });

  // Parse Markdown Links [text](href) -> <a>
  out = out.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  // Parse Bold **text** -> <strong>
  out = out.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // Parse Inline Code `code` -> <code>
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Line breaks
  out = out.replace(/\n/g, '<br>');

  return out;
}

window.SoraConfig = {
  BASE_SYSTEM_PROMPT,
  SORA_STICKERS,
  SORA_ICONS,
  getSystemPrompt,
  getWelcomeMessage,
  isStickerOnly,
  fixStickerPath,
  renderChatMarkdown
};
})();

window.SoraService = (() => {
  const fallbackReply = (message) => {
    const text = String(message || "").toLowerCase().trim();

    // Pola umum bahasa Jepang & ekskul
    if (/は.*が|wa.*ga/.test(text)) {
      return "Ringkasnya: は (wa) untuk menandai topik obrolan, sedangkan が (ga) untuk subjek spesifik/penekanan. Contoh: わたしは学生です (Soal aku, aku siswa).";
    }
    if (/kanji|goresan/.test(text)) {
      return "Untuk mempelajari Kanji, kamu bisa memanfaatkan ensiklopedia di menu Kamus Kanji website ini. Di sana ada animasi urutan goresan resmi KanjiVG dan daftar kosakata per level JLPT.";
    }
    if (/こんにちは|こんばんは|おはよう|halo|hai|pagi|siang|malam/.test(text)) {
      return "Konnichiwa! Senang bisa ngobrol bareng kamu. Mau bahas materi bahasa Jepang, ngobrolin anime, atau ada yang bisa kubantu?";
    }
    if (/nol|dasar|mulai|pemula/.test(text)) {
      return "Untuk mulai belajar dari nol, alur terbaiknya: kuasai Hiragana & Katakana dulu → kosakata dasar → pola kalimat sederhana → latihan kuis di halaman Kelas. Tetap semangat ya!";
    }
    if (/ekskul|klub|divisi|proker|mirai no hana/.test(text)) {
      return "Mirai no Hana adalah klub bahasa & kebudayaan Jepang di SMA Wachid Hasyim 2 Taman. Kami punya 4 divisi: Bahasa, Desain, Cosplay, dan Kewirausahaan, serta program seru seperti Kimi to Nippon dan Nihon-go Rajio!";
    }

    return "Aku masih menggunakan mode bantuan cerdas lokal karena koneksi API sedang istirahat. Tapi aku siap nemenin kamu menjelajahi Kelas Belajar, Kamus Kanji, atau info kegiatan klub!";
  };

  async function sendMessage(message) {
    const endpoint = window.SORA_API_ENDPOINT;
    if (!endpoint) return fallbackReply(message);

    const systemPrompt = getSystemPrompt();
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        systemPrompt
      })
    });

    if (!response.ok) throw new Error("Sora sedang tidak dapat dihubungi.");
    const payload = await response.json();
    return payload.reply || payload.message || fallbackReply(message);
  }

  return {
    sendMessage,
    fallbackReply,
    getSystemPrompt,
    getWelcomeMessage,
    BASE_SYSTEM_PROMPT
  };
})();
