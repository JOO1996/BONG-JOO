/* 115万キロのフィルム — CALENDAR_DATA (V19)
   CALENDAR 섹션(2026-09 ~ 2026-12)이 이 객체만 보고 달력을 그립니다.
   - months: 달별 1개 블록. title(소문자 제목), month(1~12),
     hearts(같이 보낸 날), days(날짜 숫자 -> 그날의 미디어 배열; 첫 항목이 셀 썸네일이자 라이트박스 첫 장).
   - type "image": hi(라이트박스용, max 1080px, q85) + thumb(320x320, q84)
   - V17: 영상 항목은 전부 삭제했습니다. days에 사진(image) 항목만 넣습니다.
   - 11월~12월은 아직 비어 있습니다. days에 9월과 10월과 같은 형식으로 항목을 넣기만 하면 됩니다.
   - 해(2026)의 요일 계산은 월요일 시작 그리드(mon..sun)입니다.
   - V13: 9/28(IMG_8074) 사진 삭제, 중복 캡션(2026 SEP 등) 삭제, 월 이동은 9 10 11 12 버튼으로만.
   - V17: 캘린더 영상 전부 삭제(9/19 IMG_3460, 9/26 SODA_812113627). 이제 모든 날짜는 사진만 있습니다.
     9/19 = 1장(0919-01), 9/26 = 2장(0926-01, 0926-02).
   - V18: 10월(october recap) 52장 반영(#40910, #40934 확정 매핑). 하트 11일
     2, 3, 4, 5, 9, 10, 15, 17, 18, 24, 25. 10/11(IMG_8149)은 사진 1장, 하트 없음.
     10/10 네 번째 사진(IMG_8147)과 10/11 사진(IMG_8149)은 인생네컷 가운데 두 장만 사용.
     영상 0개.
   - V19: 12월 31일 칸은 앱이 브라우저 저장소(IndexedDB, bong-joo-dec31-photos)에서
     찍은 사진을 읽어 그립니다. calendar-data의 12월 days는 비워 둡니다. */
window.CALENDAR_DATA = {
  year: 2026,
  months: [
    {
      key: "2026-09",
      month: 9,
      title: "september recap",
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
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-04.jpg", thumb: "./assets/cal/2026-09/th/0912-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-05.jpg", thumb: "./assets/cal/2026-09/th/0912-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-06.jpg", thumb: "./assets/cal/2026-09/th/0912-06.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0912-07.jpg", thumb: "./assets/cal/2026-09/th/0912-07.jpg" },
      ],
      19: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0919-01.jpg", thumb: "./assets/cal/2026-09/th/0919-01.jpg" },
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
      ],
      27: [
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-01.jpg", thumb: "./assets/cal/2026-09/th/0927-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-02.jpg", thumb: "./assets/cal/2026-09/th/0927-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-03.jpg", thumb: "./assets/cal/2026-09/th/0927-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-09/hi/0927-04.jpg", thumb: "./assets/cal/2026-09/th/0927-04.jpg" },
      ],
      },
    },
    {
      key: "2026-10",
      month: 10,
      title: "october recap",
      hearts: [2, 3, 4, 5, 9, 10, 15, 17, 18, 24, 25],
      days: {
      2: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1002-01.jpg", thumb: "./assets/cal/2026-10/th/1002-01.jpg" },
      ],
      3: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1003-01.jpg", thumb: "./assets/cal/2026-10/th/1003-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1003-02.jpg", thumb: "./assets/cal/2026-10/th/1003-02.jpg" },
      ],
      4: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1004-01.jpg", thumb: "./assets/cal/2026-10/th/1004-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1004-02.jpg", thumb: "./assets/cal/2026-10/th/1004-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1004-03.jpg", thumb: "./assets/cal/2026-10/th/1004-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1004-04.jpg", thumb: "./assets/cal/2026-10/th/1004-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1004-05.jpg", thumb: "./assets/cal/2026-10/th/1004-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1004-06.jpg", thumb: "./assets/cal/2026-10/th/1004-06.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1004-07.jpg", thumb: "./assets/cal/2026-10/th/1004-07.jpg" },
      ],
      5: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1005-01.jpg", thumb: "./assets/cal/2026-10/th/1005-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1005-02.jpg", thumb: "./assets/cal/2026-10/th/1005-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1005-03.jpg", thumb: "./assets/cal/2026-10/th/1005-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1005-04.jpg", thumb: "./assets/cal/2026-10/th/1005-04.jpg" },
      ],
      9: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1009-01.jpg", thumb: "./assets/cal/2026-10/th/1009-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1009-02.jpg", thumb: "./assets/cal/2026-10/th/1009-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1009-03.jpg", thumb: "./assets/cal/2026-10/th/1009-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1009-04.jpg", thumb: "./assets/cal/2026-10/th/1009-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1009-05.jpg", thumb: "./assets/cal/2026-10/th/1009-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1009-06.jpg", thumb: "./assets/cal/2026-10/th/1009-06.jpg" },
      ],
      10: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1010-01.jpg", thumb: "./assets/cal/2026-10/th/1010-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1010-02.jpg", thumb: "./assets/cal/2026-10/th/1010-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1010-03.jpg", thumb: "./assets/cal/2026-10/th/1010-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1010-04.jpg", thumb: "./assets/cal/2026-10/th/1010-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1010-05.jpg", thumb: "./assets/cal/2026-10/th/1010-05.jpg" },
      ],
      11: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1011-01.jpg", thumb: "./assets/cal/2026-10/th/1011-01.jpg" },
      ],
      15: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1015-01.jpg", thumb: "./assets/cal/2026-10/th/1015-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1015-02.jpg", thumb: "./assets/cal/2026-10/th/1015-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1015-03.jpg", thumb: "./assets/cal/2026-10/th/1015-03.jpg" },
      ],
      17: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1017-01.jpg", thumb: "./assets/cal/2026-10/th/1017-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1017-02.jpg", thumb: "./assets/cal/2026-10/th/1017-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1017-03.jpg", thumb: "./assets/cal/2026-10/th/1017-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1017-04.jpg", thumb: "./assets/cal/2026-10/th/1017-04.jpg" },
      ],
      18: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-01.jpg", thumb: "./assets/cal/2026-10/th/1018-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-02.jpg", thumb: "./assets/cal/2026-10/th/1018-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-03.jpg", thumb: "./assets/cal/2026-10/th/1018-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-04.jpg", thumb: "./assets/cal/2026-10/th/1018-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-05.jpg", thumb: "./assets/cal/2026-10/th/1018-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-06.jpg", thumb: "./assets/cal/2026-10/th/1018-06.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-07.jpg", thumb: "./assets/cal/2026-10/th/1018-07.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1018-08.jpg", thumb: "./assets/cal/2026-10/th/1018-08.jpg" },
      ],
      24: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1024-01.jpg", thumb: "./assets/cal/2026-10/th/1024-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1024-02.jpg", thumb: "./assets/cal/2026-10/th/1024-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1024-03.jpg", thumb: "./assets/cal/2026-10/th/1024-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1024-04.jpg", thumb: "./assets/cal/2026-10/th/1024-04.jpg" },
      ],
      25: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1025-01.jpg", thumb: "./assets/cal/2026-10/th/1025-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1025-02.jpg", thumb: "./assets/cal/2026-10/th/1025-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1025-03.jpg", thumb: "./assets/cal/2026-10/th/1025-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1025-04.jpg", thumb: "./assets/cal/2026-10/th/1025-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1025-05.jpg", thumb: "./assets/cal/2026-10/th/1025-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1025-06.jpg", thumb: "./assets/cal/2026-10/th/1025-06.jpg" },
        { type: "image", hi: "./assets/cal/2026-10/hi/1025-07.jpg", thumb: "./assets/cal/2026-10/th/1025-07.jpg" },
      ],
      },
    },
    { key: "2026-11", month: 11, title: "november recap", hearts: [], days: {} },
    { key: "2026-12", month: 12, title: "december recap", hearts: [], days: {} },
  ],
};
