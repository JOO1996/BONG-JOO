/* 115万キロのフィルム — CALENDAR_DATA (V21)
   CALENDAR 섹션(2026-09 ~ 2026-12)이 이 객체만 보고 달력을 그립니다.
   - months: 달별 1개 블록. title(소문자 제목), month(1~12),
     hearts(같이 보낸 날), days(날짜 숫자 -> 그날의 미디어 배열; 첫 항목이 셀 썸네일이자 라이트박스 첫 장).
   - type "image": hi(라이트박스용, max 1080px, q85) + thumb(320x320, q84)
   - V17: 영상 항목은 전부 삭제했습니다. days에 사진(image) 항목만 넣습니다.
   - 해(2026)의 요일 계산은 월요일 시작 그리드(mon..sun)입니다.
   - V13: 9/28(IMG_8074) 사진 삭제, 중복 캡션(2026 SEP 등) 삭제, 월 이동은 9 10 11 12 버튼으로만.
   - V17: 캘린더 영상 전부 삭제(9/19 IMG_3460, 9/26 SODA_812113627). 이제 모든 날짜는 사진만 있습니다.
     9/19 = 1장(0919-01), 9/26 = 2장(0926-01, 0926-02).
   - V18: 10월(october recap) 52장 반영. 하트 11일 2, 3, 4, 5, 9, 10, 15, 17, 18, 24, 25.
   - V19/V20: 12월 31일 칸은 앱이 브라우저 저장소(IndexedDB, bong-joo-dec31-photos)에서
     찍은 사진을 읽어 그립니다. calendar-data의 12월 days에는 31일 항목이 없습니다(비워 둠).
   - V21: 10월에 10/29(1029-01), 10/30 두 장 추가(하트 변화 없음, 54장) -> V25에서 10/30 사진 삭제(10월 53장).
     11월(november recap) 34장, 하트 11일 7, 8, 15, 18, 19, 20, 21, 22, 27, 28, 29.
     12월(december recap) 25장, 하트 12일 5, 6, 11, 12, 13, 18, 19, 24, 25, 26, 27, 31 (V44: 12/2 제거, 12/31 추가).
     12/18 세 장(1218-01, 1218-02 인생네컷 4컷, 1218-03), 12/24 두 장(1224-01, 1226-01 단체 거울샷),
     12/26 한 장(1226-02).
     12월 31일은 calendar-data에 넣지 않고 앱의 카메라 하이라이트 칸으로 둡니다.
   - V22: 단체 거울샷 1226-01(IMG_8264)을 12/26 -> 12/24로 이동(12/24 두 장, 12/26 한 장). 12월 25장 유지.
   - V25: 10/30 사진 삭제(10월 53장, 사진 날 13일). 10/30 칸은 빈 칸입니다. 10/29 사진은 유지. */
window.CALENDAR_DATA = {
  year: 2026,
  months: [
    {
      key: "2026-09",
      month: 9,
      title: "september recap",
      // V37 (#43991): 9/24 was NOT a day together — removed 24 (10 days: 4, 5, 11, 12, 13, 19, 20, 21, 26, 27)
      hearts: [4, 5, 11, 12, 13, 19, 20, 21, 26, 27],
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
      // V36 (#43700): final confirmed hearts (added 29, 30, 31)
      // V38 (#44031): 10/11 was also a day together -> added 11 (15 days: 2, 3, 4, 5, 9, 10, 11, 15, 17, 18, 24, 25, 29, 30, 31)
      hearts: [2, 3, 4, 5, 9, 10, 11, 15, 17, 18, 24, 25, 29, 30, 31],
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
      29: [
        { type: "image", hi: "./assets/cal/2026-10/hi/1029-01.jpg", thumb: "./assets/cal/2026-10/th/1029-01.jpg" },
      ],
      },
    },
    {
      key: "2026-11",
      month: 11,
      title: "november recap",
      // V36 (#43700): final confirmed hearts (added 1)
      hearts: [1, 7, 8, 15, 18, 19, 20, 21, 22, 27, 28, 29],
      days: {
      7: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1107-01.jpg", thumb: "./assets/cal/2026-11/th/1107-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1107-02.jpg", thumb: "./assets/cal/2026-11/th/1107-02.jpg" },
      ],
      8: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1108-01.jpg", thumb: "./assets/cal/2026-11/th/1108-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1108-02.jpg", thumb: "./assets/cal/2026-11/th/1108-02.jpg" },
      ],
      15: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1115-01.jpg", thumb: "./assets/cal/2026-11/th/1115-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1115-02.jpg", thumb: "./assets/cal/2026-11/th/1115-02.jpg" },
      ],
      18: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1118-01.jpg", thumb: "./assets/cal/2026-11/th/1118-01.jpg" },
      ],
      19: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1119-01.jpg", thumb: "./assets/cal/2026-11/th/1119-01.jpg" },
      ],
      20: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1120-01.jpg", thumb: "./assets/cal/2026-11/th/1120-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1120-02.jpg", thumb: "./assets/cal/2026-11/th/1120-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1120-03.jpg", thumb: "./assets/cal/2026-11/th/1120-03.jpg" },
      ],
      21: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1121-01.jpg", thumb: "./assets/cal/2026-11/th/1121-01.jpg" },
      ],
      22: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1122-01.jpg", thumb: "./assets/cal/2026-11/th/1122-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1122-02.jpg", thumb: "./assets/cal/2026-11/th/1122-02.jpg" },
      ],
      27: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1127-01.jpg", thumb: "./assets/cal/2026-11/th/1127-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1127-02.jpg", thumb: "./assets/cal/2026-11/th/1127-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1127-03.jpg", thumb: "./assets/cal/2026-11/th/1127-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1127-04.jpg", thumb: "./assets/cal/2026-11/th/1127-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1127-05.jpg", thumb: "./assets/cal/2026-11/th/1127-05.jpg" },
      ],
      28: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1128-01.jpg", thumb: "./assets/cal/2026-11/th/1128-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1128-02.jpg", thumb: "./assets/cal/2026-11/th/1128-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1128-03.jpg", thumb: "./assets/cal/2026-11/th/1128-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1128-04.jpg", thumb: "./assets/cal/2026-11/th/1128-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1128-05.jpg", thumb: "./assets/cal/2026-11/th/1128-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1128-06.jpg", thumb: "./assets/cal/2026-11/th/1128-06.jpg" },
      ],
      29: [
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-01.jpg", thumb: "./assets/cal/2026-11/th/1129-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-02.jpg", thumb: "./assets/cal/2026-11/th/1129-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-03.jpg", thumb: "./assets/cal/2026-11/th/1129-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-04.jpg", thumb: "./assets/cal/2026-11/th/1129-04.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-05.jpg", thumb: "./assets/cal/2026-11/th/1129-05.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-06.jpg", thumb: "./assets/cal/2026-11/th/1129-06.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-07.jpg", thumb: "./assets/cal/2026-11/th/1129-07.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-08.jpg", thumb: "./assets/cal/2026-11/th/1129-08.jpg" },
        { type: "image", hi: "./assets/cal/2026-11/hi/1129-09.jpg", thumb: "./assets/cal/2026-11/th/1129-09.jpg" },
      ],
      },
    },
    {
      key: "2026-12",
      month: 12,
      title: "december recap",
      // V36 (#43700): final confirmed hearts (added 2)
      // V44 (#44680/#44748): 12/2 was NOT a day together -> removed 2; 12/31 (today) added -> 12 days: 5, 6, 11, 12, 13, 18, 19, 24, 25, 26, 27, 31; 4-month total 10+15+12+12 = 49
      hearts: [5, 6, 11, 12, 13, 18, 19, 24, 25, 26, 27, 31],
      days: {
      5: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1205-01.jpg", thumb: "./assets/cal/2026-12/th/1205-01.jpg" },
      ],
      6: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1206-01.jpg", thumb: "./assets/cal/2026-12/th/1206-01.jpg" },
      ],
      11: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1211-01.jpg", thumb: "./assets/cal/2026-12/th/1211-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1211-02.jpg", thumb: "./assets/cal/2026-12/th/1211-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1211-03.jpg", thumb: "./assets/cal/2026-12/th/1211-03.jpg" },
      ],
      12: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1212-01.jpg", thumb: "./assets/cal/2026-12/th/1212-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1212-02.jpg", thumb: "./assets/cal/2026-12/th/1212-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1212-03.jpg", thumb: "./assets/cal/2026-12/th/1212-03.jpg" },
      ],
      13: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1213-01.jpg", thumb: "./assets/cal/2026-12/th/1213-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1213-02.jpg", thumb: "./assets/cal/2026-12/th/1213-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1213-03.jpg", thumb: "./assets/cal/2026-12/th/1213-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1213-04.jpg", thumb: "./assets/cal/2026-12/th/1213-04.jpg" },
      ],
      18: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1218-01.jpg", thumb: "./assets/cal/2026-12/th/1218-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1218-02.jpg", thumb: "./assets/cal/2026-12/th/1218-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1218-03.jpg", thumb: "./assets/cal/2026-12/th/1218-03.jpg" },
      ],
      19: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1219-01.jpg", thumb: "./assets/cal/2026-12/th/1219-01.jpg" },
      ],
      24: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1224-01.jpg", thumb: "./assets/cal/2026-12/th/1224-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1226-01.jpg", thumb: "./assets/cal/2026-12/th/1226-01.jpg" },
      ],
      25: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1225-01.jpg", thumb: "./assets/cal/2026-12/th/1225-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1225-02.jpg", thumb: "./assets/cal/2026-12/th/1225-02.jpg" },
      ],
      26: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1226-02.jpg", thumb: "./assets/cal/2026-12/th/1226-02.jpg" },
      ],
      27: [
        { type: "image", hi: "./assets/cal/2026-12/hi/1227-01.jpg", thumb: "./assets/cal/2026-12/th/1227-01.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1227-02.jpg", thumb: "./assets/cal/2026-12/th/1227-02.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1227-03.jpg", thumb: "./assets/cal/2026-12/th/1227-03.jpg" },
        { type: "image", hi: "./assets/cal/2026-12/hi/1227-04.jpg", thumb: "./assets/cal/2026-12/th/1227-04.jpg" },
      ],
      },
    },
  ],
};
