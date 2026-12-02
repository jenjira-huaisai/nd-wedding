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
