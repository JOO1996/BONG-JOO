/* 115万キロのフィルム — CALENDAR_DATA (V12)
   CALENDAR 페이지(2026 SEP~DEC)가 이 객체만 보고 달력을 그립니다.
   - months: 달별 1개 블록. title(소문자 제목), caption(점 아래 캡션), month(1~12),
     hearts(같이 보낸 날), days(날짜 숫자 -> 그날의 미디어 배열; 첫 항목이 셀 썸네일이자 라이트박스 첫 장).
   - type "image": hi(라이트박스용, max 1280px, q85) + thumb(320x320, q84)
   - type "video": src(mp4, max 720p, CRF 28, faststart) + poster + thumb
   - 10월~12월은 아직 비어 있습니다. days에 9월과 같은 형식으로 항목을 넣기만 하면 됩니다.
   - 해(2026)의 요일 계산은 월요일 시작 그리드(mon..sun)입니다. */
window.CALENDAR_DATA = {
  year: 2026,
  months: [
    {
      key: "2026-09",
      month: 9,
      title: "september recap",
      caption: "2026 SEP",
      hearts: [4, 12, 13, 19, 20, 21, 26, 27],
      days: {
      4: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0904-01.jpg", thumb: "./assets/cal/2026-09/th/0904-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0904-02.jpg", thumb: "./assets/cal/2026-09/th/0904-02.jpg" },
      ],
      10: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0910-01.jpg", thumb: "./assets/cal/2026-09/th/0910-01.jpg" },
      ],
      12: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-01.jpg", thumb: "./assets/cal/2026-09/th/0912-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-02.jpg", thumb: "./assets/cal/2026-09/th/0912-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-03.jpg", thumb: "./assets/cal/2026-09/th/0912-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-04.jpg", thumb: "./assets/cal/2026-09/th/0912-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-05.jpg", thumb: "./assets/cal/2026-09/th/0912-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-06.jpg", thumb: "./assets/cal/2026-09/th/0912-06.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-07.jpg", thumb: "./assets/cal/2026-09/th/0912-07.jpg" },
      ],
      19: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0919-01.jpg", thumb: "./assets/cal/2026-09/th/0919-01.jpg" },
        { type: "video", src: "./assets/cal/2026-09/v/0919-02.mp4", poster: "./assets/cal/2026-09/hi/0919-02.jpg", thumb: "./assets/cal/2026-09/th/0919-02.jpg" },
      ],
      20: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0920-01.jpg", thumb: "./assets/cal/2026-09/th/0920-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0920-02.jpg", thumb: "./assets/cal/2026-09/th/0920-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0920-03.jpg", thumb: "./assets/cal/2026-09/th/0920-03.jpg" },
      ],
      21: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0921-01.jpg", thumb: "./assets/cal/2026-09/th/0921-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0921-02.jpg", thumb: "./assets/cal/2026-09/th/0921-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0921-03.jpg", thumb: "./assets/cal/2026-09/th/0921-03.jpg" },
      ],
      23: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0923-01.jpg", thumb: "./assets/cal/2026-09/th/0923-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0923-02.jpg", thumb: "./assets/cal/2026-09/th/0923-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0923-03.jpg", thumb: "./assets/cal/2026-09/th/0923-03.jpg" },
      ],
      26: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0926-01.jpg", thumb: "./assets/cal/2026-09/th/0926-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0926-02.jpg", thumb: "./assets/cal/2026-09/th/0926-02.jpg" },
        { type: "video", src: "./assets/cal/2026-09/v/0926-03.mp4", poster: "./assets/cal/2026-09/hi/0926-03.jpg", thumb: "./assets/cal/2026-09/th/0926-03.jpg" },
      ],
      27: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-01.jpg", thumb: "./assets/cal/2026-09/th/0927-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-02.jpg", thumb: "./assets/cal/2026-09/th/0927-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-03.jpg", thumb: "./assets/cal/2026-09/th/0927-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-04.jpg", thumb: "./assets/cal/2026-09/th/0927-04.jpg" },
      ],
      28: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0928-01.jpg", thumb: "./assets/cal/2026-09/th/0928-01.jpg" },
      ],
      },
    },
    { key: "2026-10", month: 10, title: "october recap", caption: "2026 OCT", hearts: [], days: {} },
    { key: "2026-11", month: 11, title: "november recap", caption: "2026 NOV", hearts: [], days: {} },
    { key: "2026-12", month: 12, title: "december recap", caption: "2026 DEC", hearts: [], days: {} },
  ],
};
