// Edit this file to update links, date and media. Page text lives in index.html.
// All times are Thailand time (UTC+07:00), so the countdown is correct worldwide.
window.WEDDING_CONFIG = {
  // Countdown target: the first ceremony (แห่ขันหมาก 09.09 น.)
  weddingDate: "2027-01-02T09:09:00+07:00",
  // Used by the "เพิ่มลงปฏิทิน" (add to calendar) link
  calendarTitle: "งานมงคลสมรส ธิดาพร & วันชนะ",
  calendarEnd: "2027-01-02T14:00:00+07:00",

  address: "บ้านเลขที่ 16/1 ม.4 บ้านวังกะเบา ต.โคกสว่าง อ.ปลาปาก จ.นครพนม",

  // Paste the couple's pinned Google Maps share link here (e.g. https://maps.app.goo.gl/...).
  // Until then the button searches for the village name.
  googleMapsUrl: "",
  mapSearchQuery: "บ้านวังกะเบา ตำบลโคกสว่าง อำเภอปลาปาก นครพนม",
  // Optional inline map: Google Maps → Share → Embed a map → copy only the src="..." URL.
  googleMapsEmbedUrl: "",

  // Optional background music that starts when the guest opens the card.
  // Put an mp3 in assets/audio/ and set e.g. "assets/audio/song.mp3". Empty = no music button.
  musicFile: "",
  // Optional Spotify player section (use the EMBED URL: https://open.spotify.com/embed/track/...).
  spotifyEmbedUrl: "",

  // Song card in the "เพลงของเรา" section. songLink is optional: when empty, the card opens a Spotify search.
  songTitle: "Beautiful in White",
  songArtist: "Shane Filan",
  songLink: "https://open.spotify.com/track/0lUdYoSr8Hm3GL0HZld4ac?si=06589a105504444d",

  // Photo galleries. Each photo: the large file for the full-screen viewer (src), a small one for
  // the grid (thumb), its size in pixels (width, height, so the grid lays out before photos load)
  // and a short description (alt). The order here is the order on the page.
  // White T-shirt and blue jeans shoot
  casualGallery: [
    { src: "assets/images/casual/casual-01.webp", thumb: "assets/images/casual/thumbs/casual-01.webp", width: 936, height: 1300, alt: "ยืนคู่กันหน้ากำแพงต้นไม้ เจ้าสาวถือช่อดอกไม้" },
    { src: "assets/images/casual/casual-02.webp", thumb: "assets/images/casual/thumbs/casual-02.webp", width: 975, height: 1300, alt: "ยืนคู่กันในบ้านไม้สีส้มริมหน้าต่าง" },
    { src: "assets/images/casual/casual-03.webp", thumb: "assets/images/casual/thumbs/casual-03.webp", width: 890, height: 1300, alt: "เดินจับมือกันบนทางเดินในสวน" },
    { src: "assets/images/casual/casual-04.webp", thumb: "assets/images/casual/thumbs/casual-04.webp", width: 975, height: 1300, alt: "นั่งคู่กันอวดแหวนแต่งงานใต้ท้องฟ้าสีฟ้า" },
    { src: "assets/images/casual/casual-05.webp", thumb: "assets/images/casual/thumbs/casual-05.webp", width: 968, height: 1300, alt: "เจ้าสาวสวมผ้าคลุมผมหันหน้าเข้าหาเจ้าบ่าว" },
    { src: "assets/images/casual/casual-06.webp", thumb: "assets/images/casual/thumbs/casual-06.webp", width: 809, height: 1300, alt: "เจ้าสาวสวมผ้าคลุมผมจับมือเจ้าบ่าวหน้ากำแพงต้นไม้" },
    { src: "assets/images/casual/casual-07.webp", thumb: "assets/images/casual/thumbs/casual-07.webp", width: 975, height: 1300, alt: "ถือช่อดอกไม้ด้วยกันหน้ากำแพงต้นไม้" },
    { src: "assets/images/casual/casual-08.webp", thumb: "assets/images/casual/thumbs/casual-08.webp", width: 940, height: 1300, alt: "ยิ้มให้กล้องหน้ากำแพงต้นไม้" },
    { src: "assets/images/casual/casual-09.webp", thumb: "assets/images/casual/thumbs/casual-09.webp", width: 869, height: 1300, alt: "เจ้าสาวยื่นช่อดอกไม้มาข้างหน้า" },
    { src: "assets/images/casual/casual-10.webp", thumb: "assets/images/casual/thumbs/casual-10.webp", width: 997, height: 1300, alt: "ยืนคู่กันเต็มตัวหน้ากำแพงต้นไม้" },
    { src: "assets/images/casual/casual-11.webp", thumb: "assets/images/casual/thumbs/casual-11.webp", width: 845, height: 1300, alt: "ยืนเคียงกันเต็มตัว เจ้าสาวสวมผ้าคลุมผม" },
    { src: "assets/images/casual/casual-12.webp", thumb: "assets/images/casual/thumbs/casual-12.webp", width: 976, height: 1300, alt: "นั่งและยืนคู่กันในบ้านไม้สีส้ม" },
    { src: "assets/images/casual/casual-13.webp", thumb: "assets/images/casual/thumbs/casual-13.webp", width: 1000, height: 1250, alt: "นั่งคู่กันใต้ผ้าม่านสีขาวกับท้องฟ้าสีฟ้า" },
    { src: "assets/images/casual/casual-14.webp", thumb: "assets/images/casual/thumbs/casual-14.webp", width: 975, height: 1300, alt: "ยืนคู่กันในสวนส้ม" },
    { src: "assets/images/casual/casual-15.webp", thumb: "assets/images/casual/thumbs/casual-15.webp", width: 975, height: 1300, alt: "นั่งบนเสื่อในสวนส้ม เจ้าบ่าวชูผลส้ม" },
    { src: "assets/images/casual/casual-16.webp", thumb: "assets/images/casual/thumbs/casual-16.webp", width: 975, height: 1300, alt: "นั่งเอนตัวพักในสวนส้ม" },
    { src: "assets/images/casual/casual-17.webp", thumb: "assets/images/casual/thumbs/casual-17.webp", width: 932, height: 1300, alt: "ยืนกอดกันใต้ต้นส้ม" },
    { src: "assets/images/casual/casual-18.webp", thumb: "assets/images/casual/thumbs/casual-18.webp", width: 975, height: 1300, alt: "เดินจับมือกันในสวนใต้ท้องฟ้าสดใส" },
    { src: "assets/images/casual/casual-19.webp", thumb: "assets/images/casual/thumbs/casual-19.webp", width: 975, height: 1300, alt: "ยืนพิงกันในบ้านไม้สีส้ม" }
  ],

  // Thai wedding outfits
  weddingGallery: [
    { src: "assets/images/photo-01.webp", thumb: "assets/images/thumbs/photo-01.webp", width: 900, height: 1350, alt: "ธิดาพรและวันชนะยืนเคียงกันในระเบียงดอกไม้" },
    { src: "assets/images/photo-02.webp", thumb: "assets/images/thumbs/photo-02.webp", width: 560, height: 700, alt: "มือของคู่บ่าวสาวที่จับกัน" },
    { src: "assets/images/photo-03.webp", thumb: "assets/images/thumbs/photo-03.webp", width: 720, height: 900, alt: "เจ้าบ่าวจูบหน้าผากเจ้าสาว" },
    { src: "assets/images/photo-05.webp", thumb: "assets/images/thumbs/photo-05.webp", width: 1100, height: 733, alt: "เจ้าสาวเงยหน้ามองเจ้าบ่าว" },
    { src: "assets/images/photo-06.webp", thumb: "assets/images/thumbs/photo-06.webp", width: 900, height: 1350, alt: "เจ้าสาวนั่งบนเก้าอี้ เจ้าบ่าวยืนข้างกัน" },
    { src: "assets/images/photo-07.webp", thumb: "assets/images/thumbs/photo-07.webp", width: 1100, height: 733, alt: "คู่บ่าวสาวหน้าซุ้มประตูโค้ง" },
    { src: "assets/images/photo-08.webp", thumb: "assets/images/thumbs/photo-08.webp", width: 900, height: 1350, alt: "คู่บ่าวสาวเดินจับมือกันบนพื้นหินอ่อน" },
    { src: "assets/images/photo-09.webp", thumb: "assets/images/thumbs/photo-09.webp", width: 1100, height: 733, alt: "คู่บ่าวสาวยืนเคียงกัน" },
    { src: "assets/images/photo-10.webp", thumb: "assets/images/thumbs/photo-10.webp", width: 900, height: 1350, alt: "เจ้าสาวถือช่อดอกไม้เคียงข้างเจ้าบ่าว" }
  ]
};
