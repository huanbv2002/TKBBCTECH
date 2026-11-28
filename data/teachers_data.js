/* Cơ sở dữ liệu TKB Giảng viên toàn trường - Trường CĐ Kỹ Thuật Công Nghệ BR-VT */
const ALL_TEACHERS_DATABASE = 
{
  "BCTECH001": {
    "code": "BCTECH001",
    "name": "Phạm Thị Minh",
    "dept": "Cắt gọt kim loại (CGKL) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.MAI",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "rose",
        "id": "bctech001-1"
      },
      {
        "code": "TC26CGKL10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CGKL1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.203",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech001-2"
      },
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X4.MAI",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "rose",
        "id": "bctech001-3"
      },
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1X4.MAI",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech001-4"
      },
      {
        "code": "TC26CGKL16",
        "subject": "Cơ sở công nghệ gia công kim loại",
        "className": "T26CGKL1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.203",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "blue",
        "id": "bctech001-5"
      },
      {
        "code": "TC26CGKL16",
        "subject": "Cơ sở công nghệ gia công kim loại",
        "className": "T26CGKL1 ...",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8
        ],
        "color": "blue",
        "id": "bctech001-6"
      },
      {
        "code": "TC26CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "T26CGKL2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X5.301(NGUOI)",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech001-7"
      },
      {
        "code": "TC26CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "T26CGKL2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech001-8"
      },
      {
        "code": "TC26CGKL10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CGKL2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech001-9"
      },
      {
        "code": "TC26CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "T26CGKL2",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech001-10"
      },
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech001-11"
      },
      {
        "code": "TC26CGKL10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CGKL2",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech001-12"
      },
      {
        "code": "TC25CGKL09",
        "subject": "Cơ kỹ thuật",
        "className": "T25CGKL2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "color": "teal",
        "id": "bctech001-13"
      },
      {
        "code": "TC26CGKL10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CGKL1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.203",
        "weeks": [
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech001-14"
      },
      {
        "code": "TC26CGKL16",
        "subject": "Cơ sở công nghệ gia công kim loại",
        "className": "T26CGKL1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.203",
        "weeks": [
          3,
          4,
          5,
          6,
          7
        ],
        "color": "blue",
        "id": "bctech001-15"
      },
      {
        "code": "TC26CGKL10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CGKL1 ...",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech001-16"
      },
      {
        "code": "TC26CGKL11",
        "subject": "Vật liệu cơ khí",
        "className": "T26CGKL2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech001-17"
      },
      {
        "code": "TC26CGKL11",
        "subject": "Vật liệu cơ khí",
        "className": "T26CGKL2",
        "dow": 7,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech001-18"
      },
      {
        "code": "TC25CGKL09",
        "subject": "Cơ kỹ thuật",
        "className": "T25CGKL2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          4,
          5,
          6
        ],
        "color": "teal",
        "id": "bctech001-19"
      },
      {
        "code": "TC25CGKL09",
        "subject": "Cơ kỹ thuật",
        "className": "T25CGKL2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          7
        ],
        "color": "teal",
        "id": "bctech001-20"
      }
    ]
  },
  "BCTECH002": {
    "code": "BCTECH002",
    "name": "Nguyễn Quang Thu",
    "dept": "Cắt gọt kim loại (CGKL) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "CD25CGKL",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X5.101(TCNC)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech002-1"
      },
      {
        "code": "CD25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "CD25CGKL",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1X5.101(TCNC)",
        "weeks": [
          10
        ],
        "color": "orange",
        "id": "bctech002-2"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X5.101(PCNC)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "rose",
        "id": "bctech002-3"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X5.101(PCNC)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "rose",
        "id": "bctech002-4"
      },
      {
        "code": "CDLTCGKL15_2\n026",
        "subject": "Gia công trên máy tiện CNC (***)",
        "className": "CD26CGKL-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X5.101(TCNC)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech002-5"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT1",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "rose",
        "id": "bctech002-6"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "rose",
        "id": "bctech002-7"
      },
      {
        "code": "CDLTCGKL15_2\n026",
        "subject": "Gia công trên máy tiện CNC (***)",
        "className": "CD26CGKL-LT",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X5.101(TCNC)",
        "weeks": [
          17,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech002-8"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.101(PHAY)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "rose",
        "id": "bctech002-9"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X2.101(PHAY)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "rose",
        "id": "bctech002-10"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT2",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "rose",
        "id": "bctech002-11"
      },
      {
        "code": "CDLTCGKL15_2\n026",
        "subject": "Gia công trên máy tiện CNC (***)",
        "className": "CD26CGKL-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X5.101(TCNC)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech002-12"
      },
      {
        "code": "CD25CDT24",
        "subject": "Gia công trên máy CNC",
        "className": "CD25CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "color": "rose",
        "id": "bctech002-13"
      },
      {
        "code": "CD25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "CD25CGKL",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          10
        ],
        "color": "orange",
        "id": "bctech002-14"
      }
    ]
  },
  "BCTECH003": {
    "code": "BCTECH003",
    "name": "Nguyễn Chí Thức",
    "dept": "Cắt gọt kim loại (CGKL) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "CD25CGKL",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.NGUOI",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech003-1"
      },
      {
        "code": "CD25CGKL27",
        "subject": "Gia công trên máy phay 2",
        "className": "CD25CGKL",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X5.102(PHAY)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech003-2"
      },
      {
        "code": "CD25CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "CD25CGKL",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "1X4.NGUOI",
        "weeks": [
          17
        ],
        "color": "violet",
        "id": "bctech003-3"
      },
      {
        "code": "CD25CGKL27",
        "subject": "Gia công trên máy phay 2",
        "className": "CD25CGKL",
        "dow": 2,
        "periods": [
          10
        ],
        "room": "1X5.102(PHAY)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech003-4"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26CGKL2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.204",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech003-5"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26CGKL2",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech003-6"
      },
      {
        "code": "TC26CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "T26CGKL1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.NGUOI",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech003-7"
      },
      {
        "code": "CD25CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "CD25CGKL",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "violet",
        "id": "bctech003-8"
      },
      {
        "code": "CD25CGKL27",
        "subject": "Gia công trên máy phay 2",
        "className": "CD25CGKL",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech003-9"
      },
      {
        "code": "CD25CGKL27",
        "subject": "Gia công trên máy phay 2",
        "className": "CD25CGKL",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech003-10"
      },
      {
        "code": "CD25CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "CD25CGKL",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech003-11"
      },
      {
        "code": "TC26CGKL15",
        "subject": "Gia công nguội cơ bản",
        "className": "T26CGKL1 ...",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "violet",
        "id": "bctech003-12"
      }
    ]
  },
  "BCTECH004": {
    "code": "BCTECH004",
    "name": "Lê Phước Triều",
    "dept": "Cắt gọt kim loại (CGKL) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T25CDT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech004-1"
      },
      {
        "code": "TC25CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T25CDT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech004-2"
      },
      {
        "code": "TC25CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T25CDT2",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech004-3"
      },
      {
        "code": "TC25CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T25CDT2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech004-4"
      },
      {
        "code": "CDLTCTCK08_2\n026",
        "subject": "Vẽ AutoCad",
        "className": "CD26CTCK-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech004-5"
      },
      {
        "code": "CDLTCTCK08_2\n026",
        "subject": "Vẽ AutoCad",
        "className": "CD26CTCK-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech004-6"
      },
      {
        "code": "CDLTCTCK08_2\n026",
        "subject": "Vẽ AutoCad",
        "className": "CD26CTCK-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          15
        ],
        "color": "emerald",
        "id": "bctech004-7"
      }
    ]
  },
  "BCTECH005": {
    "code": "BCTECH005",
    "name": "Nguyễn Thị Bích",
    "dept": "Cắt gọt kim loại (CGKL) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CGKL16",
        "subject": "Cơ sở công nghệ gia công kim loại",
        "className": "T26CGKL2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech005-1"
      },
      {
        "code": "TC26CGKL16",
        "subject": "Cơ sở công nghệ gia công kim loại",
        "className": "T26CGKL2",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "blue",
        "id": "bctech005-2"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.101(TIEN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech005-3"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL2",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech005-4"
      },
      {
        "code": "TC25CGKL09",
        "subject": "Cơ kỹ thuật",
        "className": "T25CGKL1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.PLT",
        "weeks": [
          1,
          2,
          3,
          4
        ],
        "color": "teal",
        "id": "bctech005-5"
      },
      {
        "code": "TC25CGKL09",
        "subject": "Cơ kỹ thuật",
        "className": "T25CGKL1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X4.PLT",
        "weeks": [
          1,
          2,
          3
        ],
        "color": "teal",
        "id": "bctech005-6"
      },
      {
        "code": "TC25CGKL09",
        "subject": "Cơ kỹ thuật",
        "className": "T25CGKL1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1X4.PLT",
        "weeks": [
          4
        ],
        "color": "teal",
        "id": "bctech005-7"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X2.101(TIEN)",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech005-8"
      },
      {
        "code": "TC25CGKL09",
        "subject": "Cơ kỹ thuật",
        "className": "T25CGKL1 ...",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3
        ],
        "color": "teal",
        "id": "bctech005-9"
      }
    ]
  },
  "BCTECH006": {
    "code": "BCTECH006",
    "name": "Nguyễn Thanh Thảo",
    "dept": "Cắt gọt kim loại (CGKL) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "T25CGKL1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X4.TIEN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech006-1"
      },
      {
        "code": "TC25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "T25CGKL1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1X4.TIEN",
        "weeks": [
          10
        ],
        "color": "orange",
        "id": "bctech006-2"
      },
      {
        "code": "CDLTCGKL08_2\n026",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CGKL-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.107",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech006-3"
      },
      {
        "code": "CD25CGKL20",
        "subject": "Gia công trên máy phay CNC 1",
        "className": "CD25CGKL",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.PHAY",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech006-4"
      },
      {
        "code": "CDLTCGKL08_2\n026",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CGKL-LT",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech006-5"
      },
      {
        "code": "CD25CGKL20",
        "subject": "Gia công trên máy phay CNC 1",
        "className": "CD25CGKL",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X4.PHAY",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech006-6"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26CGKL1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.203",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "orange",
        "id": "bctech006-7"
      },
      {
        "code": "CD25CGKL20",
        "subject": "Gia công trên máy phay CNC 1",
        "className": "CD25CGKL",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech006-8"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26CGKL1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1B.203",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech006-9"
      },
      {
        "code": "TC25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "T25CGKL1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          10
        ],
        "color": "orange",
        "id": "bctech006-10"
      }
    ]
  },
  "BCTECH174": {
    "code": "BCTECH174",
    "name": "Đỗ Lê Minh Điền",
    "dept": "Cắt gọt kim loại (CGKL) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25LGT22",
        "subject": "Vận tải đường bộ, đường sắt, đường thủy, hàng không.",
        "className": "CD25LOG ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "color": "teal",
        "id": "bctech174-1"
      },
      {
        "code": "CD25LGT22",
        "subject": "Vận tải đường bộ, đường sắt, đường thủy, hàng không.",
        "className": "CD25LOG ...",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2A.401(HT)",
        "weeks": [
          14
        ],
        "color": "teal",
        "id": "bctech174-2"
      },
      {
        "code": "CD25LGT22",
        "subject": "Vận tải đường bộ, đường sắt, đường thủy, hàng không.",
        "className": "CD25LOG ...",
        "dow": 4,
        "periods": [
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "teal",
        "id": "bctech174-3"
      },
      {
        "code": "CD25LGT26",
        "subject": "Container đường biển",
        "className": "CD25LOG ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech174-4"
      },
      {
        "code": "CD25LGT26",
        "subject": "Container đường biển",
        "className": "CD25LOG ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.401(HT)",
        "weeks": [
          12
        ],
        "color": "teal",
        "id": "bctech174-5"
      },
      {
        "code": "CD25LGT26",
        "subject": "Container đường biển",
        "className": "CD25LOG ...",
        "dow": 5,
        "periods": [
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "teal",
        "id": "bctech174-6"
      },
      {
        "code": "CD25LGT26",
        "subject": "Container đường biển",
        "className": "CD25LOG ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech174-7"
      },
      {
        "code": "CD25LGT22",
        "subject": "Vận tải đường bộ, đường sắt, đường thủy, hàng không.",
        "className": "CD25LOG ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13
        ],
        "color": "teal",
        "id": "bctech174-8"
      }
    ]
  },
  "BCTECH008": {
    "code": "BCTECH008",
    "name": "Lê Hồng Bích",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 2,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "orange",
        "id": "bctech008-1"
      },
      {
        "code": "CD25CNOT25",
        "subject": "Sửa chữa - bảo dưỡng hộp số tự động ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 2,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech008-2"
      },
      {
        "code": "CD25CNOT21",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech008-3"
      },
      {
        "code": "CD25CNOT21",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          10
        ],
        "color": "blue",
        "id": "bctech008-4"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech008-5"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech008-6"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech008-7"
      },
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech008-8"
      },
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          17
        ],
        "color": "orange",
        "id": "bctech008-9"
      },
      {
        "code": "CD25CNOT25",
        "subject": "Sửa chữa - bảo dưỡng hộp số tự động ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech008-10"
      },
      {
        "code": "CD25CNOT25",
        "subject": "Sửa chữa - bảo dưỡng hộp số tự động ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech008-11"
      },
      {
        "code": "CD25CNOT21",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          10
        ],
        "color": "blue",
        "id": "bctech008-12"
      },
      {
        "code": "CDLTCNOT11",
        "subject": "Bảo dưỡng - Sửa chữa hộp số tự động ô tô",
        "className": "CD26CNOT2-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech008-13"
      },
      {
        "code": "CDLTCNOT11",
        "subject": "Bảo dưỡng - Sửa chữa hộp số tự động ô tô",
        "className": "CD26CNOT2-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.101(X.GAM)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "teal",
        "id": "bctech008-14"
      },
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          15,
          16
        ],
        "color": "orange",
        "id": "bctech008-15"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          10
        ],
        "color": "blue",
        "id": "bctech008-16"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT1 ...",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "violet",
        "id": "bctech008-17"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT1 ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech008-18"
      }
    ]
  },
  "BCTECH009": {
    "code": "BCTECH009",
    "name": "Nguyễn Thanh Liêm",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CNOT28",
        "subject": "Kỹ thuật lái xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.STRG",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech009-1"
      },
      {
        "code": "CD25CNOT28",
        "subject": "Kỹ thuật lái xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2.STRG",
        "weeks": [
          11
        ],
        "color": "blue",
        "id": "bctech009-2"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT3 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC1",
        "weeks": [
          11
        ],
        "color": "violet",
        "id": "bctech009-3"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech009-4"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech009-5"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT3 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "color": "violet",
        "id": "bctech009-6"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech009-7"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech009-8"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT3 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech009-9"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT3 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech009-10"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT4",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech009-11"
      },
      {
        "code": "CD23DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT3",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "rose",
        "id": "bctech009-12"
      },
      {
        "code": "CD23DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "rose",
        "id": "bctech009-13"
      },
      {
        "code": "CD23DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT3",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16,
          18
        ],
        "color": "rose",
        "id": "bctech009-14"
      },
      {
        "code": "CD23DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT2",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "rose",
        "id": "bctech009-15"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT4",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech009-16"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2.HTC2",
        "weeks": [
          11
        ],
        "color": "violet",
        "id": "bctech009-17"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT3 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "violet",
        "id": "bctech009-18"
      },
      {
        "code": "CDLTCNOT10",
        "subject": "Sửa chữa mạng truyền thông trên ô tô",
        "className": "CD26CNOT3-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech009-19"
      },
      {
        "code": "CDLTCNOT09",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT3-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "rose",
        "id": "bctech009-20"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT3 ...",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech009-21"
      },
      {
        "code": "CD25CNOT28",
        "subject": "Kỹ thuật lái xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "blue",
        "id": "bctech009-22"
      },
      {
        "code": "CD25CNOT28",
        "subject": "Kỹ thuật lái xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech009-23"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT3 ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech009-24"
      },
      {
        "code": "CDLTCNOT09",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT3-LT",
        "dow": 8,
        "periods": [
          11,
          12
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          19
        ],
        "color": "rose",
        "id": "bctech009-25"
      },
      {
        "code": "CDLTCNOT10",
        "subject": "Sửa chữa mạng truyền thông trên ô tô",
        "className": "CD26CNOT3-LT",
        "dow": 8,
        "periods": [
          13,
          14
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech009-26"
      }
    ]
  },
  "BCTECH010": {
    "code": "BCTECH010",
    "name": "Lê Văn Minh",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CNOT35",
        "subject": "Kỹ thuật đồng sơn xe ô tô (TC)",
        "className": "CD25CNOT3 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech010-1"
      },
      {
        "code": "CD25CNOT35",
        "subject": "Kỹ thuật đồng sơn xe ô tô (TC)",
        "className": "CD25CNOT3 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          11
        ],
        "color": "blue",
        "id": "bctech010-2"
      },
      {
        "code": "CD25CNOT35",
        "subject": "Kỹ thuật đồng sơn xe ô tô (TC)",
        "className": "CD25CNOT3 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "blue",
        "id": "bctech010-3"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT3",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "teal",
        "id": "bctech010-4"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "teal",
        "id": "bctech010-5"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT3",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech010-6"
      },
      {
        "code": "CD25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống nhiên liệu trên động cơ",
        "className": "CD25CNOT3 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech010-7"
      },
      {
        "code": "CD25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống nhiên liệu trên động cơ",
        "className": "CD25CNOT3 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech010-8"
      },
      {
        "code": "CD25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống nhiên liệu trên động cơ",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech010-9"
      }
    ]
  },
  "BCTECH011": {
    "code": "BCTECH011",
    "name": "Võ Đình Tâm",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          14,
          15,
          16,
          17
        ],
        "color": "rose",
        "id": "bctech011-1"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT4",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "rose",
        "id": "bctech011-2"
      },
      {
        "code": "CD25CNOT35",
        "subject": "Kỹ thuật đồng sơn xe ô tô (TC)",
        "className": "CD25CNOT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          12
        ],
        "color": "blue",
        "id": "bctech011-3"
      },
      {
        "code": "CD25CNOT35",
        "subject": "Kỹ thuật đồng sơn xe ô tô (TC)",
        "className": "CD25CNOT1 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          12
        ],
        "color": "blue",
        "id": "bctech011-4"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "rose",
        "id": "bctech011-5"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "rose",
        "id": "bctech011-6"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "rose",
        "id": "bctech011-7"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "rose",
        "id": "bctech011-8"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech011-9"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "rose",
        "id": "bctech011-10"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT4",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "rose",
        "id": "bctech011-11"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "rose",
        "id": "bctech011-12"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech011-13"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech011-14"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech011-15"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech011-16"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech011-17"
      },
      {
        "code": "CD25CNOT28",
        "subject": "Kỹ thuật lái xe ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1.STRG",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech011-18"
      },
      {
        "code": "CD25CNOT28",
        "subject": "Kỹ thuật lái xe ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1.STRG",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech011-19"
      },
      {
        "code": "CD25CNOT28",
        "subject": "Kỹ thuật lái xe ô tô",
        "className": "CD25CNOT1 ...",
        "dow": 6,
        "periods": [
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech011-20"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech011-21"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech011-22"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech011-23"
      },
      {
        "code": "CD25CNOT35",
        "subject": "Kỹ thuật đồng sơn xe ô tô (TC)",
        "className": "CD25CNOT1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech011-24"
      },
      {
        "code": "CD25CNOT23",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech011-25"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT2",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech011-26"
      },
      {
        "code": "CDLTCNOT09",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT2-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "rose",
        "id": "bctech011-27"
      },
      {
        "code": "CDLTCNOT09",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT2-LT",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          19
        ],
        "color": "rose",
        "id": "bctech011-28"
      },
      {
        "code": "CDLTCNOT10",
        "subject": "Sửa chữa mạng truyền thông trên ô tô",
        "className": "CD26CNOT2-LT",
        "dow": 8,
        "periods": [
          3,
          4
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech011-29"
      },
      {
        "code": "CDLTCNOT10",
        "subject": "Sửa chữa mạng truyền thông trên ô tô",
        "className": "CD26CNOT2-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X.ĐIOTO1",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech011-30"
      }
    ]
  },
  "BCTECH012": {
    "code": "BCTECH012",
    "name": "Vũ Quang Thoại",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT1",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech012-1"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech012-2"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT2",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech012-3"
      },
      {
        "code": "CD25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống nhiên liệu trên động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech012-4"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech012-5"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "teal",
        "id": "bctech012-6"
      },
      {
        "code": "CD25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống nhiên liệu trên động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech012-7"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech012-8"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech012-9"
      },
      {
        "code": "TC26CNOT16",
        "subject": "Bảo dưỡng sửa chữa động cơ đốt trong",
        "className": "T26CNOT2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.102(X.ĐCƠ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech012-10"
      },
      {
        "code": "CD25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống nhiên liệu trên động cơ",
        "className": "CD25CNOT1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech012-11"
      }
    ]
  },
  "BCTECH013": {
    "code": "BCTECH013",
    "name": "Nguyễn Bình Trị",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD23DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "rose",
        "id": "bctech013-1"
      },
      {
        "code": "CD23DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT1",
        "dow": 4,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "rose",
        "id": "bctech013-2"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech013-3"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech013-4"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech013-5"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech013-6"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech013-7"
      },
      {
        "code": "CDLTCNOT09",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT1-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "rose",
        "id": "bctech013-8"
      },
      {
        "code": "CDLTCNOT09",
        "subject": "Điện tử cơ bản",
        "className": "CD26CNOT1-LT",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          19
        ],
        "color": "rose",
        "id": "bctech013-9"
      },
      {
        "code": "CDLTCNOT10",
        "subject": "Sửa chữa mạng truyền thông trên ô tô",
        "className": "CD26CNOT1-LT",
        "dow": 8,
        "periods": [
          3,
          4
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech013-10"
      },
      {
        "code": "CDLTCNOT10",
        "subject": "Sửa chữa mạng truyền thông trên ô tô",
        "className": "CD26CNOT1-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech013-11"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT2",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech013-12"
      }
    ]
  },
  "BCTECH014": {
    "code": "BCTECH014",
    "name": "Chu Minh Cẩn",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26CTCK10",
        "subject": "Dung sai và lắp ghép",
        "className": "CD26CTCK1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.306",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "violet",
        "id": "bctech014-1"
      },
      {
        "code": "CD26CTCK10",
        "subject": "Dung sai và lắp ghép",
        "className": "CD26CTCK1",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "violet",
        "id": "bctech014-2"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT5",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech014-3"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT5",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          17
        ],
        "color": "blue",
        "id": "bctech014-4"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT5",
        "dow": 2,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "blue",
        "id": "bctech014-5"
      },
      {
        "code": "TC26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CNOT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1C.202",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "violet",
        "id": "bctech014-6"
      },
      {
        "code": "TC26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CNOT1 ...",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "violet",
        "id": "bctech014-7"
      },
      {
        "code": "CD26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "CD26CNOT1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech014-8"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech014-9"
      },
      {
        "code": "CD26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "CD26CNOT1",
        "dow": 3,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech014-10"
      },
      {
        "code": "TC26HAN10",
        "subject": "Vẽ Kỹ Thuật",
        "className": "T26HAN1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.109",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech014-11"
      },
      {
        "code": "TC26HAN09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "T26HAN2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.205",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech014-12"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech014-13"
      },
      {
        "code": "TC26HAN10",
        "subject": "Vẽ Kỹ Thuật",
        "className": "T26HAN1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "orange",
        "id": "bctech014-14"
      },
      {
        "code": "TC26HAN09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "T26HAN2",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech014-15"
      },
      {
        "code": "CD26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "CD26CNOT3 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech014-16"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT1",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech014-17"
      },
      {
        "code": "CD26CNOT15",
        "subject": "Cấu tạo ô tô",
        "className": "CD26CNOT1",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech014-18"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT5",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16
        ],
        "color": "blue",
        "id": "bctech014-19"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT5",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech014-20"
      },
      {
        "code": "TC25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển động cơ",
        "className": "T25CNOT5",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech014-21"
      },
      {
        "code": "CD26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "CD26CNOT3 ...",
        "dow": 8,
        "periods": [
          6
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech014-22"
      }
    ]
  },
  "BCTECH015": {
    "code": "BCTECH015",
    "name": "Huỳnh Minh Tuấn",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CNOT14",
        "subject": "Cấu tạo ô tô",
        "className": "T26CNOT3",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech015-1"
      },
      {
        "code": "TC26CNOT14",
        "subject": "Cấu tạo ô tô",
        "className": "T26CNOT3",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "violet",
        "id": "bctech015-2"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT4",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.202(ĐCO)",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech015-3"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT4",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech015-4"
      },
      {
        "code": "TC26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CNOT3",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "violet",
        "id": "bctech015-5"
      },
      {
        "code": "TC26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CNOT3",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "violet",
        "id": "bctech015-6"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT4",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech015-7"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT4",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech015-8"
      },
      {
        "code": "TC26CNOT14",
        "subject": "Cấu tạo ô tô",
        "className": "T26CNOT1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1C.202",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech015-9"
      },
      {
        "code": "TC26CNOT14",
        "subject": "Cấu tạo ô tô",
        "className": "T26CNOT1 ...",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "violet",
        "id": "bctech015-10"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT4",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech015-11"
      },
      {
        "code": "TC26HAN09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "T26HAN1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.210",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech015-12"
      },
      {
        "code": "TC26HAN09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "T26HAN1",
        "dow": 7,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech015-13"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT4",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech015-14"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT4",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech015-15"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT4",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech015-16"
      }
    ]
  },
  "BCTECH016": {
    "code": "BCTECH016",
    "name": "Lê Đình Giang",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CNOT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1C.202",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech016-1"
      },
      {
        "code": "CD26CNOT09",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CNOT1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech016-2"
      },
      {
        "code": "TC26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CNOT1 ...",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech016-3"
      },
      {
        "code": "CD26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "CD26CNOT1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "violet",
        "id": "bctech016-4"
      },
      {
        "code": "CD26CNOT09",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CNOT1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech016-5"
      },
      {
        "code": "CD26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "CD26CNOT1",
        "dow": 2,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "violet",
        "id": "bctech016-6"
      },
      {
        "code": "TC26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CNOT3",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech016-7"
      },
      {
        "code": "TC26CNOT10",
        "subject": "Dung sai lắp ghép và đo lường",
        "className": "T26CNOT3",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech016-8"
      },
      {
        "code": "CD26CNOT09",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CNOT3 ...",
        "dow": 3,
        "periods": [
          6
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech016-9"
      },
      {
        "code": "TC26HAN10",
        "subject": "Vẽ Kỹ Thuật",
        "className": "T26HAN2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.204",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech016-10"
      },
      {
        "code": "CD26HAN10",
        "subject": "Vẽ Kỹ Thuật",
        "className": "CD26HAN ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.303",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech016-11"
      },
      {
        "code": "CD26CNOT09",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CNOT3 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.HTC2",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech016-12"
      },
      {
        "code": "TC26HAN10",
        "subject": "Vẽ Kỹ Thuật",
        "className": "T26HAN2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "orange",
        "id": "bctech016-13"
      },
      {
        "code": "CD26CNOT09",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CNOT3 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.HTC2",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech016-14"
      },
      {
        "code": "CD26HAN10",
        "subject": "Vẽ Kỹ Thuật",
        "className": "CD26HAN ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.303",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech016-15"
      },
      {
        "code": "CD26CTCK10",
        "subject": "Dung sai và lắp ghép",
        "className": "CD26CTCK2",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10
        ],
        "color": "violet",
        "id": "bctech016-16"
      },
      {
        "code": "CD26CNOT09",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CNOT1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech016-17"
      },
      {
        "code": "CD26CNOT09",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CNOT1",
        "dow": 7,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech016-18"
      },
      {
        "code": "CD26CTCK10",
        "subject": "Dung sai và lắp ghép",
        "className": "CD26CTCK2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.202",
        "weeks": [
          6,
          7,
          8,
          9,
          10
        ],
        "color": "violet",
        "id": "bctech016-19"
      },
      {
        "code": "CD26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CTCK1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech016-20"
      },
      {
        "code": "CD26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CTCK1",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech016-21"
      }
    ]
  },
  "BCTECH017": {
    "code": "BCTECH017",
    "name": "Cao Huỳnh Minh Hiếu",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT5",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "rose",
        "id": "bctech017-1"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT5",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech017-2"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT5",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech017-3"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT5",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech017-4"
      },
      {
        "code": "CDLTCNOT08",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CNOT1-LT ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.108",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech017-5"
      },
      {
        "code": "CDLTCNOT08",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CNOT1-LT ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.107",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech017-6"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT5",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "rose",
        "id": "bctech017-7"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT5",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "rose",
        "id": "bctech017-8"
      },
      {
        "code": "CDLTCNOT08",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CNOT1-LT ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech017-9"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT5",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech017-10"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT5",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "rose",
        "id": "bctech017-11"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT5",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech017-12"
      },
      {
        "code": "TC23CNOT24",
        "subject": "Thực hành nâng cao",
        "className": "T25CNOT5",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X.ĐIOTO2(EV)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "rose",
        "id": "bctech017-13"
      },
      {
        "code": "CDLTCNOT11_2\n026",
        "subject": "Bảo dưỡng - Sửa chữa hộp số tự động ô tô",
        "className": "CD26CNOT1-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech017-14"
      },
      {
        "code": "CDLTCNOT11_2\n026",
        "subject": "Bảo dưỡng - Sửa chữa hộp số tự động ô tô",
        "className": "CD26CNOT1-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.103(X.ĐCƠ)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "teal",
        "id": "bctech017-15"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT5",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech017-16"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT5",
        "dow": 7,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "violet",
        "id": "bctech017-17"
      }
    ]
  },
  "BCTECH019": {
    "code": "BCTECH019",
    "name": "Ng Hữu Liêm Chánh",
    "dept": "Công nghệ ô tô (CNOT) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X1.GAM",
        "weeks": [
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech019-1"
      },
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech019-2"
      },
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech019-3"
      },
      {
        "code": "CD25CNOT25",
        "subject": "Sửa chữa - bảo dưỡng hộp số tự động ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X6.301(D.OTO)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech019-4"
      },
      {
        "code": "CDLTCNOT08",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CNOT3-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2A.202",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech019-5"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X1.GAM",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech019-6"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X1.GAM",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech019-7"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT2",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech019-8"
      },
      {
        "code": "TC25CNOT19",
        "subject": "Sửa chữa - bảo dưỡng hệ thống truyền lực trên ô tô",
        "className": "T25CNOT2",
        "dow": 6,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "violet",
        "id": "bctech019-9"
      },
      {
        "code": "TC25CNOT20",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "T25CNOT2",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech019-10"
      },
      {
        "code": "CD25CNOT21",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "blue",
        "id": "bctech019-11"
      },
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech019-12"
      },
      {
        "code": "CD25CNOT22",
        "subject": "Sửa chữa - bảo dưỡng hệ thống điều khiển trên xe ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15
        ],
        "color": "orange",
        "id": "bctech019-13"
      },
      {
        "code": "CD25CNOT21",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          1,
          2,
          3,
          4
        ],
        "color": "blue",
        "id": "bctech019-14"
      },
      {
        "code": "CD25CNOT21",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2X3.201(GAM)",
        "weeks": [
          5
        ],
        "color": "blue",
        "id": "bctech019-15"
      },
      {
        "code": "CD25CNOT25",
        "subject": "Sửa chữa - bảo dưỡng hộp số tự động ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "teal",
        "id": "bctech019-16"
      },
      {
        "code": "CD25CNOT25",
        "subject": "Sửa chữa - bảo dưỡng hộp số tự động ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          12,
          13,
          14
        ],
        "color": "teal",
        "id": "bctech019-17"
      },
      {
        "code": "CDLTCNOT11",
        "subject": "Bảo dưỡng - Sửa chữa hộp số tự động ô tô",
        "className": "CD26CNOT3-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "teal",
        "id": "bctech019-18"
      },
      {
        "code": "CD25CNOT21",
        "subject": "Sửa chữa - bảo dưỡng hệ thống di chuyển trên ô tô",
        "className": "CD25CNOT3 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          5
        ],
        "color": "blue",
        "id": "bctech019-19"
      },
      {
        "code": "CDLTCNOT08",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CNOT3-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech019-20"
      },
      {
        "code": "CDLTCNOT11",
        "subject": "Bảo dưỡng - Sửa chữa hộp số tự động ô tô",
        "className": "CD26CNOT3-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.101(ĐIOT1)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech019-21"
      },
      {
        "code": "CDLTCNOT08",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CNOT3-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech019-22"
      }
    ]
  },
  "BCTECH021": {
    "code": "BCTECH021",
    "name": "Nguyễn Văn Dũng",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CTCK",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.204",
        "weeks": [
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech021-1"
      },
      {
        "code": "CD26CTCK09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "CD26CTCK1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech021-2"
      },
      {
        "code": "CD26CTCK09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "CD26CTCK1 ...",
        "dow": 2,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech021-3"
      },
      {
        "code": "TC26CTCK11",
        "subject": "Vật liệu cơ khí",
        "className": "T26CTCK ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "emerald",
        "id": "bctech021-4"
      },
      {
        "code": "TC26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CTCK",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.204",
        "weeks": [
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech021-5"
      },
      {
        "code": "TC26CTCK11",
        "subject": "Vật liệu cơ khí",
        "className": "T26CTCK ...",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "emerald",
        "id": "bctech021-6"
      },
      {
        "code": "TC26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CTCK",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech021-7"
      },
      {
        "code": "CD26CTCK09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "CD26CTCK2",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2A.201",
        "weeks": [
          7,
          8,
          9,
          10,
          11
        ],
        "color": "blue",
        "id": "bctech021-8"
      },
      {
        "code": "CD26CTCK11",
        "subject": "Vật liệu cơ khí",
        "className": "CD26CTCK2",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2A.201",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech021-9"
      },
      {
        "code": "TC26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CTCK",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.205",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech021-10"
      },
      {
        "code": "TC26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CTCK",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.204",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech021-11"
      },
      {
        "code": "TC26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CTCK",
        "dow": 4,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech021-12"
      },
      {
        "code": "CD26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "CD26CNOT3 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "violet",
        "id": "bctech021-13"
      },
      {
        "code": "CD26CTCK11",
        "subject": "Vật liệu cơ khí",
        "className": "CD26CTCK2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech021-14"
      },
      {
        "code": "CD26CNOT08",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "CD26CNOT3 ...",
        "dow": 4,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "violet",
        "id": "bctech021-15"
      },
      {
        "code": "CD26CTCK09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "CD26CTCK2",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11
        ],
        "color": "blue",
        "id": "bctech021-16"
      },
      {
        "code": "CDLTOT07",
        "subject": "Cơ – ứng dụng",
        "className": "CD26CNOT2-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.107",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech021-17"
      },
      {
        "code": "CDLTOT07",
        "subject": "Cơ – ứng dụng",
        "className": "CD26CNOT3-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech021-18"
      },
      {
        "code": "CDLTOT07",
        "subject": "Cơ – ứng dụng",
        "className": "CD26CNOT3-LT",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "2A.203",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech021-19"
      },
      {
        "code": "CDLTOT07",
        "subject": "Cơ – ứng dụng",
        "className": "CD26CNOT1-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.107",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech021-20"
      },
      {
        "code": "CDLTOT07",
        "subject": "Cơ – ứng dụng",
        "className": "CD26CNOT1-LT",
        "dow": 7,
        "periods": [
          11,
          12
        ],
        "room": "1A.107",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech021-21"
      },
      {
        "code": "CDLTOT07",
        "subject": "Cơ – ứng dụng",
        "className": "CD26CNOT2-LT",
        "dow": 7,
        "periods": [
          13,
          14
        ],
        "room": "1A.107",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech021-22"
      },
      {
        "code": "CDLTOT07",
        "subject": "Cơ – ứng dụng",
        "className": "CD26CNOT1-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.108",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech021-23"
      }
    ]
  },
  "BCTECH022": {
    "code": "BCTECH022",
    "name": "Nguyễn Hàm Hòa",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CGKL2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          15,
          16,
          17,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech022-1"
      },
      {
        "code": "TC26CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CGKL2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech022-2"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech022-3"
      },
      {
        "code": "CDLTCGKL10_2\n026",
        "subject": "Gia công trên máy tiện nâng cao",
        "className": "CD26CGKL-LT",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          16,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech022-4"
      },
      {
        "code": "TC26CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CGKL2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech022-5"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech022-6"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech022-7"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL1",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech022-8"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL1",
        "dow": 5,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech022-9"
      },
      {
        "code": "CD25CGKL25",
        "subject": "Gia công trên máy tiện 2",
        "className": "CD25CGKL",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "teal",
        "id": "bctech022-10"
      },
      {
        "code": "TC26CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CGKL2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          15,
          16
        ],
        "color": "violet",
        "id": "bctech022-11"
      },
      {
        "code": "CD25CGKL25",
        "subject": "Gia công trên máy tiện 2",
        "className": "CD25CGKL",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "teal",
        "id": "bctech022-12"
      },
      {
        "code": "CD25CGKL25",
        "subject": "Gia công trên máy tiện 2",
        "className": "CD25CGKL",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          9
        ],
        "color": "teal",
        "id": "bctech022-13"
      },
      {
        "code": "TC26CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CGKL2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech022-14"
      },
      {
        "code": "TC25CGKL17",
        "subject": "Gia công trên máy tiện 1",
        "className": "T25CGKL1",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech022-15"
      },
      {
        "code": "TC26CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CGKL2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech022-16"
      },
      {
        "code": "TC26CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T26CGKL2",
        "dow": 7,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech022-17"
      },
      {
        "code": "CDLTCGKL10_2\n026",
        "subject": "Gia công trên máy tiện nâng cao",
        "className": "CD26CGKL-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech022-18"
      },
      {
        "code": "CD25CGKL25",
        "subject": "Gia công trên máy tiện 2",
        "className": "CD25CGKL",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "teal",
        "id": "bctech022-19"
      },
      {
        "code": "CDLTCGKL10_2\n026",
        "subject": "Gia công trên máy tiện nâng cao",
        "className": "CD26CGKL-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech022-20"
      },
      {
        "code": "CDLTCGKL10_2\n026",
        "subject": "Gia công trên máy tiện nâng cao",
        "className": "CD26CGKL-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X5.102(TIEN)",
        "weeks": [
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech022-21"
      }
    ]
  },
  "BCTECH024": {
    "code": "BCTECH024",
    "name": "Hồ Văn Ngữ",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          16,
          17
        ],
        "color": "blue",
        "id": "bctech024-1"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN2",
        "dow": 2,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech024-2"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN2",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech024-3"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X2.HAN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech024-4"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech024-5"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech024-6"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK1",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech024-7"
      },
      {
        "code": "TC25CTCK13",
        "subject": "Gia công các chi tiết bằng tay",
        "className": "T25CTCK1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.NGUOI",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "violet",
        "id": "bctech024-8"
      },
      {
        "code": "TC25CTCK13",
        "subject": "Gia công các chi tiết bằng tay",
        "className": "T25CTCK1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X4.NGUOI",
        "weeks": [
          11
        ],
        "color": "violet",
        "id": "bctech024-9"
      },
      {
        "code": "TC25CTCK13",
        "subject": "Gia công các chi tiết bằng tay",
        "className": "T25CTCK1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "violet",
        "id": "bctech024-10"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN1",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "1X2.HAN",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech024-11"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X2.HAN",
        "weeks": [
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech024-12"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech024-13"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech024-14"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech024-15"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK1",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "violet",
        "id": "bctech024-16"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN1",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech024-17"
      },
      {
        "code": "TC25CTCK13",
        "subject": "Gia công các chi tiết bằng tay",
        "className": "T25CTCK1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "violet",
        "id": "bctech024-18"
      }
    ]
  },
  "BCTECH025": {
    "code": "BCTECH025",
    "name": "Lê Đình Sen",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CTCK21",
        "subject": "Kỹ thuật đo lường lấy dấu, khai triển trong chế tạo thiết bị",
        "className": "CD25CTCK1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech025-1"
      },
      {
        "code": "CD25CTCK21",
        "subject": "Kỹ thuật đo lường lấy dấu, khai triển trong chế tạo thiết bị",
        "className": "CD25CTCK1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          11
        ],
        "color": "teal",
        "id": "bctech025-2"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "color": "teal",
        "id": "bctech025-3"
      },
      {
        "code": "CD25CTCK19",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "CD25CTCK2 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech025-4"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech025-5"
      },
      {
        "code": "CD25CTCK19",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "CD25CTCK2 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "emerald",
        "id": "bctech025-6"
      },
      {
        "code": "CD25CTCK19",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "CD25CTCK2 ...",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech025-7"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN2",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech025-8"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "violet",
        "id": "bctech025-9"
      },
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK2",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech025-10"
      },
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "emerald",
        "id": "bctech025-11"
      },
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK2",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech025-12"
      },
      {
        "code": "CD25CTCK21",
        "subject": "Kỹ thuật đo lường lấy dấu, khai triển trong chế tạo thiết bị",
        "className": "CD25CTCK1 ...",
        "dow": 6,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "teal",
        "id": "bctech025-13"
      },
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "emerald",
        "id": "bctech025-14"
      },
      {
        "code": "CDLTHAN10_20\n26",
        "subject": "Quy trình hàn",
        "className": "CD26HAN-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X3.HAN",
        "weeks": [
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech025-15"
      },
      {
        "code": "CD25CTCK19",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "CD25CTCK2 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.102(MAG)",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "emerald",
        "id": "bctech025-16"
      },
      {
        "code": "CDLTHAN10_20\n26",
        "subject": "Quy trình hàn",
        "className": "CD26HAN-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X3.HAN",
        "weeks": [
          16,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech025-17"
      },
      {
        "code": "CD25CTCK19",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "CD25CTCK2 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.102(MAG)",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "emerald",
        "id": "bctech025-18"
      },
      {
        "code": "CDLTHAN10_20\n26",
        "subject": "Quy trình hàn",
        "className": "CD26HAN-LT",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "1X3.HAN",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech025-19"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech025-20"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "violet",
        "id": "bctech025-21"
      },
      {
        "code": "CD26CTCK16",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK2",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech025-22"
      }
    ]
  },
  "BCTECH026": {
    "code": "BCTECH026",
    "name": "Nguyễn Công Tâm",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CTCK17",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "T25CTCK2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech026-1"
      },
      {
        "code": "TC25CTCK17",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "T25CTCK1",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech026-2"
      },
      {
        "code": "TC25CTCK17",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "T25CTCK2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech026-3"
      },
      {
        "code": "CD26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CTCK2",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2A.201",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech026-4"
      },
      {
        "code": "CD25CTCK18",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "CD25CTCK1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech026-5"
      },
      {
        "code": "CD25CTCK18",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "CD25CTCK1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech026-6"
      },
      {
        "code": "CD25CTCK18",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "CD25CTCK1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech026-7"
      },
      {
        "code": "CD26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CTCK2",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2A.201",
        "weeks": [
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech026-8"
      },
      {
        "code": "CD26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CTCK2",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "2A.201",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech026-9"
      },
      {
        "code": "TC25CTCK17",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "T25CTCK1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X2.HAN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech026-10"
      },
      {
        "code": "TC25CTCK17",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "T25CTCK1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X2.HAN",
        "weeks": [
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech026-11"
      },
      {
        "code": "CD26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CTCK2",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech026-12"
      },
      {
        "code": "CD26CTCK12",
        "subject": "Vẽ kỹ thuật",
        "className": "CD26CTCK2",
        "dow": 6,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech026-13"
      },
      {
        "code": "TC25CTCK17",
        "subject": "Chế tạo, lắp đặt ống công nghệ",
        "className": "T25CTCK2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech026-14"
      }
    ]
  },
  "BCTECH027": {
    "code": "BCTECH027",
    "name": "Lê Văn Tấn",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech027-1"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech027-2"
      },
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech027-3"
      },
      {
        "code": "CD26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "CD26HAN",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech027-4"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech027-5"
      },
      {
        "code": "CD26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "CD26HAN",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech027-6"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech027-7"
      },
      {
        "code": "CD26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "CD26HAN",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech027-8"
      },
      {
        "code": "CD26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "CD26HAN",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech027-9"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech027-10"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech027-11"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X2.102(PCNC)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech027-12"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech027-13"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X2.HAN",
        "weeks": [
          16,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech027-14"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech027-15"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech027-16"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech027-17"
      },
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech027-18"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X2.HAN",
        "weeks": [
          16,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech027-19"
      },
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech027-20"
      },
      {
        "code": "TC25HAN15",
        "subject": "Hàn TIG",
        "className": "T25HAN2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X3.101(CTCK)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech027-21"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X2.HAN",
        "weeks": [
          16,
          18
        ],
        "color": "violet",
        "id": "bctech027-22"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X2.HAN",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech027-23"
      },
      {
        "code": "CDLTCTCK09_2\n026",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "CD26CTCK-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X2.HAN",
        "weeks": [
          16,
          18
        ],
        "color": "violet",
        "id": "bctech027-24"
      }
    ]
  },
  "BCTECH028": {
    "code": "BCTECH028",
    "name": "Từ Thị Tuyết",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26CGKL11",
        "subject": "Vật liệu cơ khí",
        "className": "T26CGKL1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.PLT",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14
        ],
        "color": "emerald",
        "id": "bctech028-1"
      },
      {
        "code": "CD26CGKL11",
        "subject": "Vật liệu cơ khí",
        "className": "T26CGKL1 ...",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech028-2"
      },
      {
        "code": "TC26CGKL12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CGKL2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech028-3"
      },
      {
        "code": "TC26CGKL12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CGKL2",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "2X2.102(PLT)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech028-4"
      },
      {
        "code": "TC26CGKL12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CGKL2",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech028-5"
      },
      {
        "code": "CD25CGKL23",
        "subject": "Nguyên lý máy - chi tiết máy",
        "className": "CD25CGKL",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.PLT",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech028-6"
      },
      {
        "code": "CD25CGKL23",
        "subject": "Nguyên lý máy - chi tiết máy",
        "className": "CD25CGKL",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech028-7"
      },
      {
        "code": "CD25CGKL24",
        "subject": "Máy cắt kim loại",
        "className": "CD25CGKL",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X4.PLT",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech028-8"
      },
      {
        "code": "CD25CGKL24",
        "subject": "Máy cắt kim loại",
        "className": "CD25CGKL",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1X4.PLT",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech028-9"
      },
      {
        "code": "CD25CGKL24",
        "subject": "Máy cắt kim loại",
        "className": "CD25CGKL",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech028-10"
      },
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.101(TIEN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "rose",
        "id": "bctech028-11"
      },
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL2",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2X2.101(TIEN)",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech028-12"
      },
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL2",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech028-13"
      },
      {
        "code": "CDLTCGKL09_2\n026",
        "subject": "Máy cắt kim loại",
        "className": "CD26CGKL-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.TIEN",
        "weeks": [
          10,
          11,
          12,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech028-14"
      },
      {
        "code": "CDLTCGKL09_2\n026",
        "subject": "Máy cắt kim loại",
        "className": "CD26CGKL-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X4.TIEN",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech028-15"
      },
      {
        "code": "CDLTCGKL09_2\n026",
        "subject": "Máy cắt kim loại",
        "className": "CD26CGKL-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X4.TIEN",
        "weeks": [
          10,
          11,
          12,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech028-16"
      },
      {
        "code": "TC25CGKL21",
        "subject": "Gia công trên máy mài 1",
        "className": "T25CGKL2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "rose",
        "id": "bctech028-17"
      }
    ]
  },
  "BCTECH029": {
    "code": "BCTECH029",
    "name": "Lê Tiến Thành",
    "dept": "Chế tạo thiết bị Cơ khí (CTCK) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T25CGKL1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1C.202",
        "weeks": [
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech029-1"
      },
      {
        "code": "CD26CGKL13",
        "subject": "Vẽ Autocad",
        "className": "CD26CGKL",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech029-2"
      },
      {
        "code": "TC26CGKL12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CGKL1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X4.P-MAY",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech029-3"
      },
      {
        "code": "TC26CGKL12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CGKL1 ...",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "1X4.P-MAY",
        "weeks": [
          17
        ],
        "color": "orange",
        "id": "bctech029-4"
      },
      {
        "code": "TC26CGKL12",
        "subject": "Vẽ kỹ thuật",
        "className": "T26CGKL1 ...",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "orange",
        "id": "bctech029-5"
      },
      {
        "code": "TC25CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T25CGKL1 ...",
        "dow": 4,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech029-6"
      },
      {
        "code": "CD26CGKL13",
        "subject": "Vẽ Autocad",
        "className": "CD26CGKL",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X4.P-MAY",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech029-7"
      },
      {
        "code": "TC25CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T25CGKL1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1C.202",
        "weeks": [
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "violet",
        "id": "bctech029-8"
      },
      {
        "code": "TC25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "T25CGKL2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X2.102(TCNC)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech029-9"
      },
      {
        "code": "TC25CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T25CGKL2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "color": "violet",
        "id": "bctech029-10"
      },
      {
        "code": "TC25CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T25CGKL2",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.203",
        "weeks": [
          8
        ],
        "color": "violet",
        "id": "bctech029-11"
      },
      {
        "code": "TC25CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T25CGKL2",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8
        ],
        "color": "violet",
        "id": "bctech029-12"
      },
      {
        "code": "TC25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "T25CGKL2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X2.102(TCNC)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech029-13"
      },
      {
        "code": "TC25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "T25CGKL2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2X2.102(TCNC)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech029-14"
      },
      {
        "code": "TC25CGKL14",
        "subject": "Kỹ thuật an toàn lao động",
        "className": "T25CGKL2",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          5,
          6,
          7
        ],
        "color": "violet",
        "id": "bctech029-15"
      },
      {
        "code": "TC25CGKL18",
        "subject": "Gia công trên máy tiện CNC 1",
        "className": "T25CGKL2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech029-16"
      }
    ]
  },
  "BCTECH031": {
    "code": "BCTECH031",
    "name": "Trần Ngọc Thủy",
    "dept": "Hàn (HAN) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X3.HAN",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech031-1"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X3.HAN",
        "weeks": [
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech031-2"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN1",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech031-3"
      },
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X3.HAN",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech031-4"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN1",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech031-5"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X3.HAN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech031-6"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X3.HAN",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech031-7"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X3.HAN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech031-8"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X3.HAN",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech031-9"
      },
      {
        "code": "CDLTHAN08_20\n26",
        "subject": "Hàn MIG/MAG",
        "className": "CD26HAN-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X3.HAN",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech031-10"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X3.HAN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech031-11"
      },
      {
        "code": "CDLTHAN08_20\n26",
        "subject": "Hàn MIG/MAG",
        "className": "CD26HAN-LT",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech031-12"
      },
      {
        "code": "CDLTHAN08_20\n26",
        "subject": "Hàn MIG/MAG",
        "className": "CD26HAN-LT",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech031-13"
      },
      {
        "code": "CDLTHAN08_20\n26",
        "subject": "Hàn MIG/MAG",
        "className": "CD26HAN-LT",
        "dow": 5,
        "periods": [
          11,
          12
        ],
        "room": "1X3.HAN",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech031-14"
      },
      {
        "code": "CDLTHAN08_20\n26",
        "subject": "Hàn MIG/MAG",
        "className": "CD26HAN-LT",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech031-15"
      },
      {
        "code": "CDLTHAN08_20\n26",
        "subject": "Hàn MIG/MAG",
        "className": "CD26HAN-LT",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech031-16"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN1",
        "dow": 6,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech031-17"
      },
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech031-18"
      },
      {
        "code": "TC26HAN11",
        "subject": "Cơ sở công nghệ Chế tạo và gá lắp phôi hàn",
        "className": "T26HAN1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech031-19"
      },
      {
        "code": "TC25HAN13",
        "subject": "Hàn hồ quang nâng cao",
        "className": "T25HAN1",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X3.HAN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech031-20"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN1",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech031-21"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X3.HAN",
        "weeks": [
          9,
          10,
          12,
          13,
          14
        ],
        "color": "teal",
        "id": "bctech031-22"
      },
      {
        "code": "TC25HAN14",
        "subject": "Hàn MIG/MAG",
        "className": "T25HAN1",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X3.HAN",
        "weeks": [
          9,
          10,
          12,
          13,
          14
        ],
        "color": "teal",
        "id": "bctech031-23"
      }
    ]
  },
  "BCTECH203": {
    "code": "BCTECH203",
    "name": "Nguyễn Ngọc Sáng",
    "dept": "Hàn (HAN) - Cơ khí",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X2.HAN",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech203-1"
      },
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X3.HAN",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech203-2"
      },
      {
        "code": "TC25CTCK13",
        "subject": "Gia công các chi tiết bằng tay",
        "className": "T25CTCK2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech203-3"
      },
      {
        "code": "TC26CTCK14",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "T26CTCK",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech203-4"
      },
      {
        "code": "TC26CTCK14",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "T26CTCK",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X3.102(HAN)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech203-5"
      },
      {
        "code": "TC26CTCK14",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "T26CTCK",
        "dow": 6,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "violet",
        "id": "bctech203-6"
      },
      {
        "code": "T26NHKS12",
        "subject": "Bảo vệ môi trường sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CTCK1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech203-7"
      },
      {
        "code": "T26NHKS12",
        "subject": "Bảo vệ môi trường sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CTCK1 ...",
        "dow": 6,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "violet",
        "id": "bctech203-8"
      },
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK1",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech203-9"
      },
      {
        "code": "TC25CTCK16",
        "subject": "Chế tạo khung nhà công nghiệp",
        "className": "T25CTCK1",
        "dow": 7,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech203-10"
      },
      {
        "code": "TC26CTCK14",
        "subject": "Cắt khí và hàn điện cơ bản",
        "className": "T26CTCK",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech203-11"
      },
      {
        "code": "TC25CTCK13",
        "subject": "Gia công các chi tiết bằng tay",
        "className": "T25CTCK2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech203-12"
      },
      {
        "code": "TC25CTCK13",
        "subject": "Gia công các chi tiết bằng tay",
        "className": "T25CTCK2",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "violet",
        "id": "bctech203-13"
      }
    ]
  },
  "BCTECH034": {
    "code": "BCTECH034",
    "name": "Trần Phúc Minh Khoa",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25TKDH20",
        "subject": "Dựng phim với Adobe Premiere",
        "className": "CD25TKDH",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech034-1"
      },
      {
        "code": "CD22CNTT17",
        "subject": "Thiết kế hoạt hình Flash",
        "className": "CD25CNTT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech034-2"
      },
      {
        "code": "CD25TKDH20",
        "subject": "Dựng phim với Adobe Premiere",
        "className": "CD25TKDH",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech034-3"
      },
      {
        "code": "TC25TKDH16",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "T25TKDH1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech034-4"
      },
      {
        "code": "TC25TKDH16",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "T25TKDH1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech034-5"
      },
      {
        "code": "TC25TKDH16",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "T25TKDH1",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech034-6"
      },
      {
        "code": "CD25TKDH20",
        "subject": "Dựng phim với Adobe Premiere",
        "className": "CD25TKDH",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech034-7"
      },
      {
        "code": "CD25TKDH20",
        "subject": "Dựng phim với Adobe Premiere",
        "className": "CD25TKDH",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech034-8"
      },
      {
        "code": "CD22CNTT17",
        "subject": "Thiết kế hoạt hình Flash",
        "className": "CD25CNTT1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech034-9"
      },
      {
        "code": "CD22CNTT17",
        "subject": "Thiết kế hoạt hình Flash",
        "className": "CD25CNTT1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15
        ],
        "color": "teal",
        "id": "bctech034-10"
      }
    ]
  },
  "BCTECH039": {
    "code": "BCTECH039",
    "name": "Hoàng Thanh Bình",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CDT2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech039-1"
      },
      {
        "code": "TC26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26TKDH",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          17,
          18
        ],
        "color": "orange",
        "id": "bctech039-2"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CTCK2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "color": "emerald",
        "id": "bctech039-3"
      },
      {
        "code": "CD25CTCK27",
        "subject": "Tin học nâng cao",
        "className": "CD25CTCK1 ...",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech039-4"
      },
      {
        "code": "CD25CTCK27",
        "subject": "Tin học nâng cao",
        "className": "CD25CTCK1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech039-5"
      },
      {
        "code": "TC25TKDH21",
        "subject": "Tin học nâng cao",
        "className": "T25CDT2 ...",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech039-6"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          19
        ],
        "color": "orange",
        "id": "bctech039-7"
      },
      {
        "code": "TC26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26TKDH",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech039-8"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25DCN3",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech039-9"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25DCN3",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech039-10"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25DCN3",
        "dow": 3,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech039-11"
      },
      {
        "code": "TC26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26TKDH",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech039-12"
      },
      {
        "code": "TC26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26TKDH",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech039-13"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CDT2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech039-14"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CDT2",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech039-15"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech039-16"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CTCK1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "emerald",
        "id": "bctech039-17"
      },
      {
        "code": "CD25CTCK27",
        "subject": "Tin học nâng cao",
        "className": "CD25CTCK1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech039-18"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech039-19"
      },
      {
        "code": "TC25TKDH21",
        "subject": "Tin học nâng cao",
        "className": "T25CDT2 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech039-20"
      },
      {
        "code": "TC25TKDH21",
        "subject": "Tin học nâng cao",
        "className": "T25CDT2 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech039-21"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT2",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech039-22"
      },
      {
        "code": "TC26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26TKDH",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech039-23"
      },
      {
        "code": "TC26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26TKDH",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech039-24"
      }
    ]
  },
  "BCTECH040": {
    "code": "BCTECH040",
    "name": "Trần Thị Thùy Dung",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26TKDH13",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "rose",
        "id": "bctech040-1"
      },
      {
        "code": "CD26TKDH13",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          18
        ],
        "color": "rose",
        "id": "bctech040-2"
      },
      {
        "code": "CD26TKDH13",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "rose",
        "id": "bctech040-3"
      },
      {
        "code": "TC25TKDH15",
        "subject": "Thực tế tại trung tâm in ấn quảng cáo",
        "className": "T25TKDH1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "rose",
        "id": "bctech040-4"
      },
      {
        "code": "TC26TKDH13",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "T26TKDH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "rose",
        "id": "bctech040-5"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech040-6"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech040-7"
      },
      {
        "code": "TC26TKDH13",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "T26TKDH",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "rose",
        "id": "bctech040-8"
      },
      {
        "code": "CD26TKDH13",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "rose",
        "id": "bctech040-9"
      },
      {
        "code": "TC26TKDH13",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "T26TKDH",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "rose",
        "id": "bctech040-10"
      },
      {
        "code": "TC25TKDH15",
        "subject": "Thực tế tại trung tâm in ấn quảng cáo",
        "className": "T25TKDH1",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech040-11"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech040-12"
      }
    ]
  },
  "BCTECH041": {
    "code": "BCTECH041",
    "name": "Nguyễn Thị Hải Hà",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25TKDH21",
        "subject": "Tin học nâng cao",
        "className": "T25TKDH2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech041-1"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26DCN3-LT",
        "dow": 2,
        "periods": [
          13,
          14
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech041-2"
      },
      {
        "code": "CD25CNTT18",
        "subject": "Thiết kế web",
        "className": "CD25CNTT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech041-3"
      },
      {
        "code": "TC25TKDH21",
        "subject": "Tin học nâng cao",
        "className": "T25TKDH2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech041-4"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26DCN3-LT",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech041-5"
      },
      {
        "code": "CD25CNTT18",
        "subject": "Thiết kế web",
        "className": "CD25CNTT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech041-6"
      },
      {
        "code": "CD25CNTT18",
        "subject": "Thiết kế web",
        "className": "CD25CNTT1 ...",
        "dow": 5,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          17,
          18
        ],
        "color": "violet",
        "id": "bctech041-7"
      },
      {
        "code": "TC25TKDH21",
        "subject": "Tin học nâng cao",
        "className": "T25TKDH2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech041-8"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CNTT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech041-9"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CNTT1 ...",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech041-10"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CNTT1 ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech041-11"
      }
    ]
  },
  "BCTECH042": {
    "code": "BCTECH042",
    "name": "Lê Viết Huấn",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.T",
        "weeks": [
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech042-1"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.N",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-2"
      },
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.T",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech042-3"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.N",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-4"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26HAN-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X8.204.T",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech042-5"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26HAN-LT",
        "dow": 2,
        "periods": [
          11,
          12
        ],
        "room": "1X8.204.T",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-6"
      },
      {
        "code": "CDLTTKDH08_2\n026",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X8.204.T",
        "weeks": [
          20
        ],
        "color": "rose",
        "id": "bctech042-7"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.T",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-8"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.T",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-9"
      },
      {
        "code": "CD25CNOT31",
        "subject": "Tin học nâng cao",
        "className": "CD25CNOT1 ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech042-10"
      },
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT1",
        "dow": 3,
        "periods": [
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech042-11"
      },
      {
        "code": "CD25CNOT31",
        "subject": "Tin học nâng cao",
        "className": "CD25CNOT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.N",
        "weeks": [
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech042-12"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-13"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CTCK1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.T",
        "weeks": [
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech042-14"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CTCK1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.T",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech042-15"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-16"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CTCK1 ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech042-17"
      },
      {
        "code": "CDLTTKDH08_2\n026",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X8.204.T",
        "weeks": [
          20
        ],
        "color": "rose",
        "id": "bctech042-18"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN1",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech042-19"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CDT1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.T",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech042-20"
      },
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech042-21"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-22"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25HAN1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.N",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech042-23"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-24"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNOT1-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech042-25"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          14,
          15,
          16,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech042-26"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CDT1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          2,
          3,
          4,
          5
        ],
        "color": "emerald",
        "id": "bctech042-27"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML1",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech042-28"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CDT1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          2,
          3,
          4
        ],
        "color": "emerald",
        "id": "bctech042-29"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CDT1 ...",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          5
        ],
        "color": "emerald",
        "id": "bctech042-30"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNOT2-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech042-31"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNOT2-LT",
        "dow": 7,
        "periods": [
          11,
          12
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-32"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNOT1-LT",
        "dow": 7,
        "periods": [
          13,
          14
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-33"
      },
      {
        "code": "CDLTTKDH08_2\n026",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.T",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "rose",
        "id": "bctech042-34"
      },
      {
        "code": "CDLTTKDH08_2\n026",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.T",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "rose",
        "id": "bctech042-35"
      },
      {
        "code": "CDLTTKDH08_2\n026",
        "subject": "Xử lý và chỉnh sửa ảnh chuyên nghiệp",
        "className": "CD26TKDH-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1X8.204.T",
        "weeks": [
          20
        ],
        "color": "rose",
        "id": "bctech042-36"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML1",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech042-37"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNOT2-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech042-38"
      }
    ]
  },
  "BCTECH043": {
    "code": "BCTECH043",
    "name": "Trần T.Thanh Hương",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CNTT19",
        "subject": "Lập trình Windows Form (TC*)",
        "className": "T25CNTT1",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech043-1"
      },
      {
        "code": "TC25CNTT19",
        "subject": "Lập trình Windows Form (TC*)",
        "className": "T25CNTT1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech043-2"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT1",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech043-3"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech043-4"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech043-5"
      },
      {
        "code": "TC25CNTT19",
        "subject": "Lập trình Windows Form (TC*)",
        "className": "T25CNTT1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech043-6"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech043-7"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech043-8"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech043-9"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech043-10"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "blue",
        "id": "bctech043-11"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech043-12"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT1",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech043-13"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech043-14"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech043-15"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech043-16"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech043-17"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech043-18"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech043-19"
      },
      {
        "code": "CDLTCNTT08_2\n026",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13
        ],
        "room": "1A.308(LAB4)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech043-20"
      }
    ]
  },
  "BCTECH045": {
    "code": "BCTECH045",
    "name": "Nguyễn Văn Long",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT5",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech045-1"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CDT-LT",
        "dow": 3,
        "periods": [
          13,
          14
        ],
        "room": "DN",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech045-2"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT5",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech045-3"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT5",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech045-4"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CDT-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech045-5"
      }
    ]
  },
  "BCTECH046": {
    "code": "BCTECH046",
    "name": "Nguyễn Thị Mai",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML3",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech046-1"
      },
      {
        "code": "CD25TKDH18",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "CD25TKDH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech046-2"
      },
      {
        "code": "CD25TKDH18",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "CD25TKDH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech046-3"
      },
      {
        "code": "TC25TKDH16",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "T25TKDH2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech046-4"
      },
      {
        "code": "TC25TKDH16",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "T25TKDH2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech046-5"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26TKDH",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech046-6"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26TKDH",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech046-7"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26TKDH",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech046-8"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML3",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech046-9"
      },
      {
        "code": "CD25TKDH18",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "CD25TKDH",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech046-10"
      },
      {
        "code": "TC25TKDH16",
        "subject": "Thiết kế hoạt hình Adobe Animation",
        "className": "T25TKDH2",
        "dow": 7,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech046-11"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML3",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "color": "emerald",
        "id": "bctech046-12"
      }
    ]
  },
  "BCTECH047": {
    "code": "BCTECH047",
    "name": "Phùng Thị Nga",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT4 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech047-1"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT4 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech047-2"
      },
      {
        "code": "CDLTTKDH07_2\n026",
        "subject": "Tư duy thiết kế và phát triển ý tưởng",
        "className": "CD26TKDH-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech047-3"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT4 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech047-4"
      },
      {
        "code": "CD26CNTT11",
        "subject": "Cơ sở dữ liệu",
        "className": "CD26CNTT",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "emerald",
        "id": "bctech047-5"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT4 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech047-6"
      },
      {
        "code": "CD26CNTT11",
        "subject": "Cơ sở dữ liệu",
        "className": "CD26CNTT",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech047-7"
      },
      {
        "code": "CD26CNTT11",
        "subject": "Cơ sở dữ liệu",
        "className": "CD26CNTT",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech047-8"
      },
      {
        "code": "CD26TKDH10",
        "subject": "Tư duy thiết kế và phát triển ý tưởng",
        "className": "CD26TKDH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech047-9"
      },
      {
        "code": "CD25TKDH15",
        "subject": "Thiết kế dàn trang với Adobe InDesign",
        "className": "CD25TKDH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech047-10"
      },
      {
        "code": "CD26TKDH10",
        "subject": "Tư duy thiết kế và phát triển ý tưởng",
        "className": "CD26TKDH",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          17
        ],
        "color": "blue",
        "id": "bctech047-11"
      },
      {
        "code": "CD26TKDH10",
        "subject": "Tư duy thiết kế và phát triển ý tưởng",
        "className": "CD26TKDH",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "blue",
        "id": "bctech047-12"
      },
      {
        "code": "CD25TKDH15",
        "subject": "Thiết kế dàn trang với Adobe InDesign",
        "className": "CD25TKDH",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech047-13"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT4 ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech047-14"
      },
      {
        "code": "CD25TKDH15",
        "subject": "Thiết kế dàn trang với Adobe InDesign",
        "className": "CD25TKDH",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech047-15"
      },
      {
        "code": "TC25CNTT21",
        "subject": "Tin học nâng cao",
        "className": "T25CNTT2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech047-16"
      },
      {
        "code": "TC25CNTT21",
        "subject": "Tin học nâng cao",
        "className": "T25CNTT2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech047-17"
      },
      {
        "code": "CD25TKDH15",
        "subject": "Thiết kế dàn trang với Adobe InDesign",
        "className": "CD25TKDH",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech047-18"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT4 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech047-19"
      },
      {
        "code": "TC25TKDH15",
        "subject": "Thực tế tại trung tâm in ấn quảng cáo",
        "className": "T25TKDH2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "rose",
        "id": "bctech047-20"
      },
      {
        "code": "TC25TKDH15",
        "subject": "Thực tế tại trung tâm in ấn quảng cáo",
        "className": "T25TKDH2",
        "dow": 6,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16
        ],
        "color": "rose",
        "id": "bctech047-21"
      },
      {
        "code": "CDLTTKDH07_2\n026",
        "subject": "Tư duy thiết kế và phát triển ý tưởng",
        "className": "CD26TKDH-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech047-22"
      },
      {
        "code": "CDLTTKDH10_2\n026",
        "subject": "Thiết kế và dàn trang sách báo",
        "className": "CD26TKDH-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech047-23"
      },
      {
        "code": "CDLTTKDH10_2\n026",
        "subject": "Thiết kế và dàn trang sách báo",
        "className": "CD26TKDH-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech047-24"
      },
      {
        "code": "CDLTTKDH10_2\n026",
        "subject": "Thiết kế và dàn trang sách báo",
        "className": "CD26TKDH-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech047-25"
      },
      {
        "code": "CDLTTKDH10_2\n026",
        "subject": "Thiết kế và dàn trang sách báo",
        "className": "CD26TKDH-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech047-26"
      },
      {
        "code": "CDLTCNTT10_2\n026",
        "subject": "Cơ sở dữ liệu",
        "className": "CD26CNTT-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech047-27"
      },
      {
        "code": "CDLTCNTT10_2\n026",
        "subject": "Cơ sở dữ liệu",
        "className": "CD26CNTT-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech047-28"
      },
      {
        "code": "CDLTCNTT10_2\n026",
        "subject": "Cơ sở dữ liệu",
        "className": "CD26CNTT-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech047-29"
      },
      {
        "code": "CD25TKDH15",
        "subject": "Thiết kế dàn trang với Adobe InDesign",
        "className": "CD25TKDH",
        "dow": 8,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech047-30"
      },
      {
        "code": "TC25CNTT21",
        "subject": "Tin học nâng cao",
        "className": "T25CNTT2",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech047-31"
      }
    ]
  },
  "BCTECH049": {
    "code": "BCTECH049",
    "name": "Vũ Thị Tho",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26CNTT2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "emerald",
        "id": "bctech049-1"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26CNTT2",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech049-2"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26CNTT2",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech049-3"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CNOT3 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech049-4"
      },
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech049-5"
      },
      {
        "code": "CD26MC02",
        "subject": "Tin học",
        "className": "CD26TKDH",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech049-6"
      },
      {
        "code": "CD26MC02",
        "subject": "Tin học",
        "className": "CD26TKDH",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech049-7"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CNOT3 ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech049-8"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CNOT3 ...",
        "dow": 5,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech049-9"
      },
      {
        "code": "CD26MC02",
        "subject": "Tin học",
        "className": "CD26TKDH",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech049-10"
      },
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech049-11"
      },
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech049-12"
      },
      {
        "code": "TC25CNTT13",
        "subject": "Quản trị mạng",
        "className": "T25CNTT2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech049-13"
      }
    ]
  },
  "BCTECH050": {
    "code": "BCTECH050",
    "name": "Trần Lệ Thủy",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14
        ],
        "color": "emerald",
        "id": "bctech050-1"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech050-2"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1,
          2,
          3,
          18
        ],
        "color": "emerald",
        "id": "bctech050-3"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25TKDH",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech050-4"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25TKDH",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech050-5"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "emerald",
        "id": "bctech050-6"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech050-7"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "emerald",
        "id": "bctech050-8"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech050-9"
      },
      {
        "code": "CD25TKDH19",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "CD25TKDH",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech050-10"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25TKDH",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech050-11"
      },
      {
        "code": "CD25TKDH19",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "CD25TKDH",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.203(LAB2)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech050-12"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech050-13"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech050-14"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CBMA-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech050-15"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CBMA-LT",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech050-16"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech050-17"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH2",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech050-18"
      },
      {
        "code": "CD25TKDH19",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "CD25TKDH",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech050-19"
      },
      {
        "code": "CD25TKDH19",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "CD25TKDH",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech050-20"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH1",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "emerald",
        "id": "bctech050-21"
      },
      {
        "code": "TC25TKDH17",
        "subject": "Hiệu ứng âm thanh với Adobe Audition",
        "className": "T25TKDH1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          5,
          6,
          7,
          8
        ],
        "color": "emerald",
        "id": "bctech050-22"
      },
      {
        "code": "TC17DTC09",
        "subject": "Xử lý và phân tích dữ liệu cơ bản",
        "className": "T26CNTT2",
        "dow": 8,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech050-23"
      }
    ]
  },
  "BCTECH051": {
    "code": "BCTECH051",
    "name": "Nguyễn Bá Thủy",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          17
        ],
        "color": "blue",
        "id": "bctech051-1"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT2",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "blue",
        "id": "bctech051-2"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech051-3"
      },
      {
        "code": "TC26CNTT11",
        "subject": "Lập trình cơ bản",
        "className": "T26CNTT2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech051-4"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNOT3-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech051-5"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNOT3-LT",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech051-6"
      }
    ]
  },
  "BCTECH052": {
    "code": "BCTECH052",
    "name": "Phạm Đình Trịnh",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          19
        ],
        "color": "orange",
        "id": "bctech052-1"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-2"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNTT-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech052-3"
      },
      {
        "code": "CD26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26CNTT",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech052-4"
      },
      {
        "code": "CD26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26TKDH",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech052-5"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26DCN1-LT",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech052-6"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26CNTT1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.T",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "emerald",
        "id": "bctech052-7"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech052-8"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26CNTT1",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X8.204.T",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech052-9"
      },
      {
        "code": "CD26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26TKDH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-10"
      },
      {
        "code": "TC26MC02",
        "subject": "Tin học",
        "className": "T26CNTT1",
        "dow": 4,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech052-11"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNTT-LT",
        "dow": 4,
        "periods": [
          11,
          12
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech052-12"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CNTT-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech052-13"
      },
      {
        "code": "CD26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26CNTT",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech052-14"
      },
      {
        "code": "CD26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26CNTT",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-15"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-16"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26DCN1-LT",
        "dow": 5,
        "periods": [
          11,
          12
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech052-17"
      },
      {
        "code": "CD26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26TKDH",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-18"
      },
      {
        "code": "CD26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26TKDH",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-19"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CTCK-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech052-20"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CTCK-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech052-21"
      },
      {
        "code": "TC26CNTT09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "T26CNTT1",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-22"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CTCK-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech052-23"
      },
      {
        "code": "CD26TKDH09",
        "subject": "Lắp ráp và cài đặt máy tính",
        "className": "CD26TKDH",
        "dow": 8,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech052-24"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CTCK-LT",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech052-25"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26TKDH-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech052-26"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26TKDH-LT",
        "dow": 8,
        "periods": [
          11,
          12
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech052-27"
      }
    ]
  },
  "BCTECH053": {
    "code": "BCTECH053",
    "name": "Nguyễn P. Ái Hương",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CNTT19",
        "subject": "Lập trình Windows Form",
        "className": "CD25CNTT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech053-1"
      },
      {
        "code": "CD25CNTT19",
        "subject": "Lập trình Windows Form",
        "className": "CD25CNTT1 ...",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17,
          18
        ],
        "color": "blue",
        "id": "bctech053-2"
      },
      {
        "code": "TC25CNTT18",
        "subject": "Thiết kế web",
        "className": "T25CNTT2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech053-3"
      },
      {
        "code": "TC25CNTT18",
        "subject": "Thiết kế web",
        "className": "T25CNTT1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech053-4"
      },
      {
        "code": "CD25CNTT19",
        "subject": "Lập trình Windows Form",
        "className": "CD25CNTT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech053-5"
      },
      {
        "code": "TC25CNTT19",
        "subject": "Lập trình Windows Form (TC*)",
        "className": "T25CNTT2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech053-6"
      },
      {
        "code": "TC25CNTT18",
        "subject": "Thiết kế web",
        "className": "T25CNTT1",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech053-7"
      },
      {
        "code": "TC25CNTT18",
        "subject": "Thiết kế web",
        "className": "T25CNTT2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          6,
          7,
          8,
          9,
          10
        ],
        "color": "violet",
        "id": "bctech053-8"
      },
      {
        "code": "TC25CNTT19",
        "subject": "Lập trình Windows Form (TC*)",
        "className": "T25CNTT2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.302(LAB3)",
        "weeks": [
          2,
          3,
          4,
          5
        ],
        "color": "blue",
        "id": "bctech053-9"
      },
      {
        "code": "TC25CNTT18",
        "subject": "Thiết kế web",
        "className": "T25CNTT2",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech053-10"
      },
      {
        "code": "TC25CNTT19",
        "subject": "Lập trình Windows Form (TC*)",
        "className": "T25CNTT2",
        "dow": 8,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech053-11"
      },
      {
        "code": "TC25CNTT18",
        "subject": "Thiết kế web",
        "className": "T25CNTT1",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech053-12"
      }
    ]
  },
  "BCTECH056": {
    "code": "BCTECH056",
    "name": "Trịnh Quang Quất",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech056-1"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-2"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech056-3"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-4"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech056-5"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-6"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech056-7"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-8"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech056-9"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-10"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech056-11"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-12"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN3 ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech056-13"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech056-14"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-15"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.202(LAB1)",
        "weeks": [
          1
        ],
        "color": "emerald",
        "id": "bctech056-16"
      },
      {
        "code": "CD24CNTT25",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CNTT1 ...",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          3
        ],
        "color": "emerald",
        "id": "bctech056-17"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN3 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech056-18"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN3 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.303(LAB4)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech056-19"
      }
    ]
  },
  "BCTECH150": {
    "code": "BCTECH150",
    "name": "Nguyễn Thị Hằng",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "T26LOG ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech150-1"
      },
      {
        "code": "CD25LGT23",
        "subject": "Bảo quản hàng hóa",
        "className": "CD25LOG ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "orange",
        "id": "bctech150-2"
      },
      {
        "code": "CD26LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "T26LOG ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.401(HT)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech150-3"
      },
      {
        "code": "CD26LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "T26LOG ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.401(HT)",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech150-4"
      },
      {
        "code": "CD25LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "CD25LOG ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech150-5"
      },
      {
        "code": "CD25LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "CD25LOG ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.401(HT)",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech150-6"
      },
      {
        "code": "CD25LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "CD25LOG ...",
        "dow": 3,
        "periods": [
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech150-7"
      },
      {
        "code": "CD25LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "CD25LOG ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech150-8"
      },
      {
        "code": "CD25LGT23",
        "subject": "Bảo quản hàng hóa",
        "className": "CD25LOG ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech150-9"
      },
      {
        "code": "CD26LGT16",
        "subject": "Quản trị Chuỗi cung ứng",
        "className": "T26LOG ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech150-10"
      },
      {
        "code": "CD25LGT23",
        "subject": "Bảo quản hàng hóa",
        "className": "CD25LOG ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          8
        ],
        "color": "orange",
        "id": "bctech150-11"
      }
    ]
  },
  "BCTECH156": {
    "code": "BCTECH156",
    "name": "Trần Thị Hoa",
    "dept": "Công nghệ thông tin (CNTT) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25LGT14",
        "subject": "Vận tải đa phương thức",
        "className": "CD25LOG ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10
        ],
        "color": "violet",
        "id": "bctech156-1"
      },
      {
        "code": "CD25LGT14",
        "subject": "Vận tải đa phương thức",
        "className": "CD25LOG ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "violet",
        "id": "bctech156-2"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN2 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1C.202",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech156-3"
      },
      {
        "code": "CD25LGT14",
        "subject": "Vận tải đa phương thức",
        "className": "CD25LOG ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.401(HT)",
        "weeks": [
          12
        ],
        "color": "violet",
        "id": "bctech156-4"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN2 ...",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech156-5"
      },
      {
        "code": "CD25LGT14",
        "subject": "Vận tải đa phương thức",
        "className": "CD25LOG ...",
        "dow": 7,
        "periods": [
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "violet",
        "id": "bctech156-6"
      }
    ]
  },
  "BCTECH061": {
    "code": "BCTECH061",
    "name": "Lại Văn Duy",
    "dept": "Kế toán (KTDN) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech061-1"
      },
      {
        "code": "CD26MC02",
        "subject": "Tin học",
        "className": "CD26CNTT",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          7,
          8,
          9,
          10,
          11
        ],
        "color": "emerald",
        "id": "bctech061-2"
      },
      {
        "code": "TC25CNTT21",
        "subject": "Tin học nâng cao",
        "className": "T25CNTT1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          2,
          3,
          4,
          5
        ],
        "color": "emerald",
        "id": "bctech061-3"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.N",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech061-4"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-5"
      },
      {
        "code": "TC25CNTT21",
        "subject": "Tin học nâng cao",
        "className": "T25CNTT1",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech061-6"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech061-7"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-8"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech061-9"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26DCN2-LT",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech061-10"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech061-11"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-12"
      },
      {
        "code": "CD26MC02",
        "subject": "Tin học",
        "className": "CD26CNTT",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech061-13"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.N",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech061-14"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-15"
      },
      {
        "code": "TC25CNOT26",
        "subject": "Tin học nâng cao",
        "className": "T25CDT1 ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech061-16"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech061-17"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-18"
      },
      {
        "code": "TC25CNTT21",
        "subject": "Tin học nâng cao",
        "className": "T25CNTT1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech061-19"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-20"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CGKL-LT",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X8.204.T",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech061-21"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26DCN2-LT",
        "dow": 5,
        "periods": [
          11,
          12
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech061-22"
      },
      {
        "code": "CD26MC02",
        "subject": "Tin học",
        "className": "CD26CNTT",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "emerald",
        "id": "bctech061-23"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-24"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech061-25"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.309(LAB5)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech061-26"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CGKL ...",
        "dow": 6,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech061-27"
      },
      {
        "code": "CD25CDT29",
        "subject": "Tin học nâng cao",
        "className": "CD25CGKL ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.N",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech061-28"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26CGKL-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X8.204.N",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech061-29"
      },
      {
        "code": "TC25CNOT26",
        "subject": "Tin học nâng cao",
        "className": "T25CDT1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.N",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech061-30"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN2",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech061-31"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CNOT1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          11,
          12,
          13,
          14
        ],
        "color": "emerald",
        "id": "bctech061-32"
      },
      {
        "code": "TC25CNOT26",
        "subject": "Tin học nâng cao",
        "className": "T25CDT1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.N",
        "weeks": [
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech061-33"
      },
      {
        "code": "TC25CNOT26",
        "subject": "Tin học nâng cao",
        "className": "T25CDT1 ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.N",
        "weeks": [
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech061-34"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25DCN1 ...",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech061-35"
      }
    ]
  },
  "BCTECH062": {
    "code": "BCTECH062",
    "name": "Nguyễn T.Hoài Thu",
    "dept": "Kế toán (KTDN) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25LGT27",
        "subject": "Hệ thống thông tin logistics",
        "className": "CD25LOG",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech062-1"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN3 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.401(HT)",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech062-2"
      },
      {
        "code": "CD25LGT27",
        "subject": "Hệ thống thông tin logistics",
        "className": "CD25LOG",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.401(HT)",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech062-3"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN3 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech062-4"
      },
      {
        "code": "CD25LGT27",
        "subject": "Hệ thống thông tin logistics",
        "className": "CD25LOG",
        "dow": 2,
        "periods": [
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech062-5"
      },
      {
        "code": "CD25LGT27",
        "subject": "Hệ thống thông tin logistics",
        "className": "CD25LOG",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech062-6"
      }
    ]
  },
  "BCTECH063": {
    "code": "BCTECH063",
    "name": "Phạm Thị Trang",
    "dept": "Kế toán (KTDN) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26NHKS08",
        "subject": "Marketing nhà hàng, khách sạn (*)",
        "className": "T26NHKS",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.301",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "violet",
        "id": "bctech063-1"
      },
      {
        "code": "T26NHKS08",
        "subject": "Marketing nhà hàng, khách sạn (*)",
        "className": "T26NHKS",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "violet",
        "id": "bctech063-2"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CBMA2 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.403(LAB6)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech063-3"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CBMA2 ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech063-4"
      },
      {
        "code": "TC25DCN23",
        "subject": "Tin học nâng cao",
        "className": "T25CBMA2 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.402(LAB5)",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech063-5"
      }
    ]
  },
  "BCTECH158": {
    "code": "BCTECH158",
    "name": "Nguyễn Thị Thu Hà",
    "dept": "Kế toán (KTDN) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26MC09",
        "subject": "Quản trị học",
        "className": "T26LOG ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.401(HT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "color": "emerald",
        "id": "bctech158-1"
      },
      {
        "code": "TC26MC09",
        "subject": "Quản trị học",
        "className": "T26LOG ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          10
        ],
        "color": "emerald",
        "id": "bctech158-2"
      },
      {
        "code": "TC26MC09",
        "subject": "Quản trị học",
        "className": "T26LOG ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "emerald",
        "id": "bctech158-3"
      }
    ]
  },
  "BCTECH175": {
    "code": "BCTECH175",
    "name": "Bùi Thị Huệ",
    "dept": "Kế toán (KTDN) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25LGT19",
        "subject": "Quản trị Kho hàng trong Logistics",
        "className": "CD25LOG ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech175-1"
      },
      {
        "code": "CD25LGT19",
        "subject": "Quản trị Kho hàng trong Logistics",
        "className": "CD25LOG ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech175-2"
      },
      {
        "code": "CD25LGT19",
        "subject": "Quản trị Kho hàng trong Logistics",
        "className": "CD25LOG ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.401(HT)",
        "weeks": [
          12
        ],
        "color": "blue",
        "id": "bctech175-3"
      },
      {
        "code": "CD25LGT19",
        "subject": "Quản trị Kho hàng trong Logistics",
        "className": "CD25LOG ...",
        "dow": 6,
        "periods": [
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "blue",
        "id": "bctech175-4"
      }
    ]
  },
  "BCTECH201": {
    "code": "BCTECH201",
    "name": "Vũ Thị Mai",
    "dept": "Kế toán (KTDN) - Công nghệ thông tin",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26LGT10",
        "subject": "Nhập môn Logistics",
        "className": "T26LOG ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "rose",
        "id": "bctech201-1"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26LOG ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "orange",
        "id": "bctech201-2"
      },
      {
        "code": "TC26LGT10",
        "subject": "Nhập môn Logistics",
        "className": "T26LOG ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "rose",
        "id": "bctech201-3"
      },
      {
        "code": "TC26LGT10",
        "subject": "Nhập môn Logistics",
        "className": "T26LOG ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "rose",
        "id": "bctech201-4"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26LOG ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "orange",
        "id": "bctech201-5"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26LOG ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech201-6"
      }
    ]
  },
  "BCTECH023": {
    "code": "BCTECH023",
    "name": "Trần Trường Lam",
    "dept": "Cơ Điện tử (CDT) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CDT10",
        "subject": "Dung sai lắp ghép và đo lường kỹ thuật",
        "className": "T26CDT2 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech023-1"
      },
      {
        "code": "TC26CDT10",
        "subject": "Dung sai lắp ghép và đo lường kỹ thuật",
        "className": "T26CDT2 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech023-2"
      },
      {
        "code": "TC26CDT10",
        "subject": "Dung sai lắp ghép và đo lường kỹ thuật",
        "className": "T26CDT2 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech023-3"
      },
      {
        "code": "CD24CDT23",
        "subject": "Bảo trì hệ thống truyền động cơ khí",
        "className": "CD24CDT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN_RENZE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "violet",
        "id": "bctech023-4"
      },
      {
        "code": "CD24CDT32",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CDT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN_RENZE",
        "weeks": [
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech023-5"
      },
      {
        "code": "CD24CDT23",
        "subject": "Bảo trì hệ thống truyền động cơ khí",
        "className": "CD24CDT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN_RENZE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "violet",
        "id": "bctech023-6"
      },
      {
        "code": "CD24CDT32",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CDT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN_RENZE",
        "weeks": [
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech023-7"
      },
      {
        "code": "TC26CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T26CDT2 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech023-8"
      },
      {
        "code": "CDLTCDT08_20\n26",
        "subject": "Thiết kế cơ khí",
        "className": "CD26CDT-LT",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech023-9"
      },
      {
        "code": "CDLTCDT08_20\n26",
        "subject": "Thiết kế cơ khí",
        "className": "CD26CDT-LT",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech023-10"
      },
      {
        "code": "TC26CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T26CDT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.201(X.TĐH)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "emerald",
        "id": "bctech023-11"
      },
      {
        "code": "TC25CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T25CDT1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.201(X.TĐH)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "emerald",
        "id": "bctech023-12"
      },
      {
        "code": "TC26CDT10",
        "subject": "Dung sai lắp ghép và đo lường kỹ thuật",
        "className": "T26CDT1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.201(X.TĐH)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "blue",
        "id": "bctech023-13"
      },
      {
        "code": "TC25CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T25CDT1",
        "dow": 6,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "emerald",
        "id": "bctech023-14"
      },
      {
        "code": "TC25CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T25CDT1",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech023-15"
      },
      {
        "code": "TC26CDT10",
        "subject": "Dung sai lắp ghép và đo lường kỹ thuật",
        "className": "T26CDT1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          12,
          13
        ],
        "color": "blue",
        "id": "bctech023-16"
      },
      {
        "code": "TC26CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T26CDT1 ...",
        "dow": 7,
        "periods": [
          11,
          12
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech023-17"
      },
      {
        "code": "TC26CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T26CDT1 ...",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12
        ],
        "color": "emerald",
        "id": "bctech023-18"
      },
      {
        "code": "TC26CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T26CDT2 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech023-19"
      },
      {
        "code": "CD24CDT23",
        "subject": "Bảo trì hệ thống truyền động cơ khí",
        "className": "CD24CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN_RENZE",
        "weeks": [
          7
        ],
        "color": "violet",
        "id": "bctech023-20"
      },
      {
        "code": "CD24CDT23",
        "subject": "Bảo trì hệ thống truyền động cơ khí",
        "className": "CD24CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "DN_RENZE",
        "weeks": [
          8
        ],
        "color": "violet",
        "id": "bctech023-21"
      },
      {
        "code": "CD24CDT32",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN_RENZE",
        "weeks": [
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech023-22"
      },
      {
        "code": "CD24CDT32",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CDT2",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "DN_RENZE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech023-23"
      },
      {
        "code": "TC26CDT13",
        "subject": "Thiết kế cơ khí",
        "className": "T26CDT2 ...",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech023-24"
      },
      {
        "code": "CD24CDT23",
        "subject": "Bảo trì hệ thống truyền động cơ khí",
        "className": "CD24CDT2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN_RENZE",
        "weeks": [
          7
        ],
        "color": "violet",
        "id": "bctech023-25"
      },
      {
        "code": "CD24CDT32",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CDT2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN_RENZE",
        "weeks": [
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech023-26"
      }
    ]
  },
  "BCTECH064": {
    "code": "BCTECH064",
    "name": "Bùi Nha Trang",
    "dept": "Cơ Điện tử (CDT) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CDT12",
        "subject": "Đo lường điện - điện tử",
        "className": "T26CDT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "teal",
        "id": "bctech064-1"
      },
      {
        "code": "TC26CDT12",
        "subject": "Đo lường điện - điện tử",
        "className": "T26CDT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          14
        ],
        "color": "teal",
        "id": "bctech064-2"
      },
      {
        "code": "CD26DCN13",
        "subject": "Cung cấp điện",
        "className": "CD26DCN1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech064-3"
      },
      {
        "code": "CD26DCN13",
        "subject": "Cung cấp điện",
        "className": "CD26DCN1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech064-4"
      },
      {
        "code": "CD26DCN13",
        "subject": "Cung cấp điện",
        "className": "CD26DCN1 ...",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech064-5"
      },
      {
        "code": "CD25CDT25",
        "subject": "Điện tử ứng dụng",
        "className": "CD25CDT1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech064-6"
      },
      {
        "code": "CD25DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD25DCN1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "rose",
        "id": "bctech064-7"
      },
      {
        "code": "CD25DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD25DCN1 ...",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          15
        ],
        "color": "rose",
        "id": "bctech064-8"
      },
      {
        "code": "CD25DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD25DCN1 ...",
        "dow": 4,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "rose",
        "id": "bctech064-9"
      },
      {
        "code": "CD25DCN19",
        "subject": "KT cảm biến",
        "className": "CD25DCN1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech064-10"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech064-11"
      },
      {
        "code": "CD25DCN19",
        "subject": "KT cảm biến",
        "className": "CD25DCN1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech064-12"
      },
      {
        "code": "CD25DCN19",
        "subject": "KT cảm biến",
        "className": "CD25DCN1 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech064-13"
      },
      {
        "code": "T26DKTD09",
        "subject": "Mạch Điện*",
        "className": "CD26DKTD",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "orange",
        "id": "bctech064-14"
      },
      {
        "code": "T26DKTD09",
        "subject": "Mạch Điện*",
        "className": "CD26DKTD",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech064-15"
      },
      {
        "code": "T26DKTD09",
        "subject": "Mạch Điện*",
        "className": "CD26DKTD",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech064-16"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech064-17"
      },
      {
        "code": "CD26DCN10",
        "subject": "Mạch Điện",
        "className": "CD26DCN1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "orange",
        "id": "bctech064-18"
      },
      {
        "code": "CD26DCN10",
        "subject": "Mạch Điện",
        "className": "CD26DCN1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech064-19"
      },
      {
        "code": "CD26DCN10",
        "subject": "Mạch Điện",
        "className": "CD26DCN1 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech064-20"
      },
      {
        "code": "TC26CDT12",
        "subject": "Đo lường điện - điện tử",
        "className": "T26CDT1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "teal",
        "id": "bctech064-21"
      },
      {
        "code": "CD25CDT25",
        "subject": "Điện tử ứng dụng",
        "className": "CD25CDT1",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech064-22"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT1",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech064-23"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT1",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech064-24"
      }
    ]
  },
  "BCTECH065": {
    "code": "BCTECH065",
    "name": "Trần Quốc Anh",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech065-1"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech065-2"
      },
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech065-3"
      },
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN2",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17,
          18
        ],
        "color": "blue",
        "id": "bctech065-4"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11
        ],
        "color": "emerald",
        "id": "bctech065-5"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech065-6"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          4,
          5,
          6
        ],
        "color": "emerald",
        "id": "bctech065-7"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech065-8"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech065-9"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech065-10"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech065-11"
      }
    ]
  },
  "BCTECH066": {
    "code": "BCTECH066",
    "name": "Nguyễn Trọng Công",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML3",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech066-1"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "CD26KTML",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech066-2"
      },
      {
        "code": "CD26KTML09",
        "subject": "Đo lường điện lạnh",
        "className": "CD26KTML",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech066-3"
      },
      {
        "code": "CD26KTML09",
        "subject": "Đo lường điện lạnh",
        "className": "CD26KTML",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech066-4"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "CD26KTML",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech066-5"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML3",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech066-6"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech066-7"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML3",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech066-8"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML3",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech066-9"
      },
      {
        "code": "TC26MC08",
        "subject": "Đo lường điện lạnh",
        "className": "T26KTML3",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14
        ],
        "color": "orange",
        "id": "bctech066-10"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML3",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "color": "teal",
        "id": "bctech066-11"
      },
      {
        "code": "TC26MC08",
        "subject": "Đo lường điện lạnh",
        "className": "T26KTML3",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.301(ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech066-12"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "CD26KTML",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech066-13"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "CD26KTML",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech066-14"
      },
      {
        "code": "CD26KTML09",
        "subject": "Đo lường điện lạnh",
        "className": "CD26KTML",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11
        ],
        "color": "orange",
        "id": "bctech066-15"
      }
    ]
  },
  "BCTECH067": {
    "code": "BCTECH067",
    "name": "Lê Thị Diệp",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26DCN13",
        "subject": "Cung cấp điện",
        "className": "CD26DCN3 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "orange",
        "id": "bctech067-1"
      },
      {
        "code": "CD26DCN13",
        "subject": "Cung cấp điện",
        "className": "CD26DCN3 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2.HTC2",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech067-2"
      },
      {
        "code": "CD26DCN13",
        "subject": "Cung cấp điện",
        "className": "CD26DCN3 ...",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech067-3"
      },
      {
        "code": "TC26DCN10",
        "subject": "Mạch Điện",
        "className": "T26DCN3 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "orange",
        "id": "bctech067-4"
      },
      {
        "code": "TC26DCN10",
        "subject": "Mạch Điện",
        "className": "T26DCN3 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2.HTC2",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech067-5"
      },
      {
        "code": "TC26DCN10",
        "subject": "Mạch Điện",
        "className": "T26DCN3 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech067-6"
      },
      {
        "code": "CDLTDCN07_20\n26",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả*",
        "className": "CD26DCN3-LT ...",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech067-7"
      },
      {
        "code": "CDLTDCN07_20\n26",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả*",
        "className": "CD26DCN3-LT ...",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          19,
          20
        ],
        "color": "blue",
        "id": "bctech067-8"
      }
    ]
  },
  "BCTECH069": {
    "code": "BCTECH069",
    "name": "Võ Văn Giang",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25KTML15",
        "subject": "Trang bị điện lạnh cơ bản",
        "className": "T25KTML1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14
        ],
        "color": "violet",
        "id": "bctech069-1"
      },
      {
        "code": "TC25KTML15",
        "subject": "Trang bị điện lạnh cơ bản",
        "className": "T25KTML3",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.402(LĐĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech069-2"
      },
      {
        "code": "CDLTKTML09_2\n026",
        "subject": "Máy điện",
        "className": "CD26KTML-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech069-3"
      },
      {
        "code": "TC25KTML15",
        "subject": "Trang bị điện lạnh cơ bản",
        "className": "T25KTML2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.202(X.TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech069-4"
      },
      {
        "code": "TC25KTML15",
        "subject": "Trang bị điện lạnh cơ bản",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.202(X.TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech069-5"
      },
      {
        "code": "CDLTKTML09_2\n026",
        "subject": "Máy điện",
        "className": "CD26KTML-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech069-6"
      },
      {
        "code": "CDLTKTML09_2\n026",
        "subject": "Máy điện",
        "className": "CD26KTML-LT",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "1X6.102(X.MĐ)",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech069-7"
      },
      {
        "code": "TC25KTML15",
        "subject": "Trang bị điện lạnh cơ bản",
        "className": "T25KTML3",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "violet",
        "id": "bctech069-8"
      },
      {
        "code": "TC25KTML15",
        "subject": "Trang bị điện lạnh cơ bản",
        "className": "T25KTML2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14
        ],
        "color": "violet",
        "id": "bctech069-9"
      },
      {
        "code": "TC25KTML15",
        "subject": "Trang bị điện lạnh cơ bản",
        "className": "T25KTML3",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "violet",
        "id": "bctech069-10"
      }
    ]
  },
  "BCTECH070": {
    "code": "BCTECH070",
    "name": "Hứa Mạnh Hải",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26KTML13",
        "subject": "Điện cơ bản",
        "className": "CD26KTML",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.402(LĐĐ)",
        "weeks": [
          15,
          16
        ],
        "color": "orange",
        "id": "bctech070-1"
      },
      {
        "code": "CD26KTML13",
        "subject": "Điện cơ bản",
        "className": "CD26KTML",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.402(LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech070-2"
      }
    ]
  },
  "BCTECH071": {
    "code": "BCTECH071",
    "name": "Nguyễn Thị Hiên",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN3",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech071-1"
      },
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN3",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16,
          17
        ],
        "color": "blue",
        "id": "bctech071-2"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN4",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech071-3"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN4",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech071-4"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN4",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech071-5"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech071-6"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN3",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech071-7"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN4",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech071-8"
      },
      {
        "code": "CD25DCN26",
        "subject": "Truyền Động Điện",
        "className": "CD25DCN3",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech071-9"
      },
      {
        "code": "CD25DCN26",
        "subject": "Truyền Động Điện",
        "className": "CD25DCN3",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech071-10"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN3",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech071-11"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN3",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech071-12"
      },
      {
        "code": "CD25DCN26",
        "subject": "Truyền Động Điện",
        "className": "CD25DCN3",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech071-13"
      },
      {
        "code": "CDLTDCN10_20\n26",
        "subject": "Trang bị điện 1",
        "className": "CD26DCN3-LT",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech071-14"
      },
      {
        "code": "CD25CTCK22",
        "subject": "Lắp mạch điện đơn giản",
        "className": "CD25CTCK1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech071-15"
      },
      {
        "code": "CD25CTCK22",
        "subject": "Lắp mạch điện đơn giản",
        "className": "CD25CTCK1 ...",
        "dow": 6,
        "periods": [
          1,
          2
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech071-16"
      },
      {
        "code": "CD25CTCK22",
        "subject": "Lắp mạch điện đơn giản",
        "className": "CD25CTCK1 ...",
        "dow": 6,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech071-17"
      },
      {
        "code": "CDLTCDT09_20\n26",
        "subject": "Điện cơ bản",
        "className": "CD26CDT-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech071-18"
      },
      {
        "code": "CDLTDCN10_20\n26",
        "subject": "Trang bị điện 1",
        "className": "CD26DCN3-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X6.201(CCĐ)",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech071-19"
      },
      {
        "code": "CDLTCDT09_20\n26",
        "subject": "Điện cơ bản",
        "className": "CD26CDT-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech071-20"
      }
    ]
  },
  "BCTECH072": {
    "code": "BCTECH072",
    "name": "Nguyễn Văn Hoàng",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CDT11",
        "subject": "Kỹ thuật điện",
        "className": "T26CDT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech072-1"
      },
      {
        "code": "TC26CDT11",
        "subject": "Kỹ thuật điện",
        "className": "T26CDT1 ...",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech072-2"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.201(X.TĐH)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech072-3"
      },
      {
        "code": "CD25DCN18",
        "subject": "Điện khí nén",
        "className": "CD25DCN1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.203(X.ĐKN)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech072-4"
      },
      {
        "code": "CD25DCN18",
        "subject": "Điện khí nén",
        "className": "CD25DCN1 ...",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "1X8.203(X.ĐKN)",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech072-5"
      },
      {
        "code": "CD25DCN18",
        "subject": "Điện khí nén",
        "className": "CD25DCN1 ...",
        "dow": 3,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech072-6"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT1 ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech072-7"
      },
      {
        "code": "CD25DCN18",
        "subject": "Điện khí nén",
        "className": "CD25DCN3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech072-8"
      },
      {
        "code": "CD25DCN18",
        "subject": "Điện khí nén",
        "className": "CD25DCN3",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech072-9"
      },
      {
        "code": "CD25DCN18",
        "subject": "Điện khí nén",
        "className": "CD25DCN3",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech072-10"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.203(X.ĐKN)",
        "weeks": [
          9,
          10,
          12
        ],
        "color": "violet",
        "id": "bctech072-11"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT1 ...",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech072-12"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT1 ...",
        "dow": 8,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech072-13"
      }
    ]
  },
  "BCTECH073": {
    "code": "BCTECH073",
    "name": "Đinh Hùng",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN3",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech073-1"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech073-2"
      },
      {
        "code": "CD25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "CD25CDT2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          17,
          18
        ],
        "color": "violet",
        "id": "bctech073-3"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT2",
        "dow": 2,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "emerald",
        "id": "bctech073-4"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "violet",
        "id": "bctech073-5"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN3-LT",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech073-6"
      },
      {
        "code": "CD25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "CD25CDT2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech073-7"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT2",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          4,
          5,
          6,
          7,
          8
        ],
        "color": "emerald",
        "id": "bctech073-8"
      },
      {
        "code": "TC25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "T25CDT2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16
        ],
        "color": "violet",
        "id": "bctech073-9"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "emerald",
        "id": "bctech073-10"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT2",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "emerald",
        "id": "bctech073-11"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "emerald",
        "id": "bctech073-12"
      },
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN3",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech073-13"
      },
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN3",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech073-14"
      },
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN3",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech073-15"
      },
      {
        "code": "CD25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "CD25CDT2",
        "dow": 7,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "violet",
        "id": "bctech073-16"
      },
      {
        "code": "CD25CDT20",
        "subject": "Lắp đặt và bảo trì hệ thống khí nén-thủy lực",
        "className": "CD25CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15
        ],
        "color": "violet",
        "id": "bctech073-17"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN3-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.301(TĐH1)",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech073-18"
      }
    ]
  },
  "BCTECH074": {
    "code": "BCTECH074",
    "name": "Trương Xuân Linh",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN4",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech074-1"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN3 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech074-2"
      },
      {
        "code": "CDLTDCN09_20\n26",
        "subject": "Máy điện 1",
        "className": "CD26DCN3-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech074-3"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN3 ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech074-4"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN4",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech074-5"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN4",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech074-6"
      },
      {
        "code": "CDLTDCN09_20\n26",
        "subject": "Máy điện 1",
        "className": "CD26DCN3-LT",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech074-7"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN3 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech074-8"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN3 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech074-9"
      },
      {
        "code": "CDLTDCN09_20\n26",
        "subject": "Máy điện 1",
        "className": "CD26DCN3-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.202(MD)",
        "weeks": [
          10,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech074-10"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN4",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech074-11"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN4",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech074-12"
      }
    ]
  },
  "BCTECH075": {
    "code": "BCTECH075",
    "name": "Lê Văn Mai",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.202(X.TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech075-1"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.202(X.TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech075-2"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN2",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech075-3"
      },
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN4",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.201(DNC)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech075-4"
      },
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN4",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech075-5"
      },
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN3",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.201(DNC)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech075-6"
      },
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN3",
        "dow": 5,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech075-7"
      },
      {
        "code": "CD25CDT21",
        "subject": "PLC cơ bản",
        "className": "CD25CDT2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech075-8"
      },
      {
        "code": "CD25CDT21",
        "subject": "PLC cơ bản",
        "className": "CD25CDT2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech075-9"
      },
      {
        "code": "CD25CDT21",
        "subject": "PLC cơ bản",
        "className": "CD25CDT2",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech075-10"
      },
      {
        "code": "CD25CDT21",
        "subject": "PLC cơ bản",
        "className": "CD25CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech075-11"
      }
    ]
  },
  "BCTECH077": {
    "code": "BCTECH077",
    "name": "Hà Thị Thu Phương",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech077-1"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN2",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech077-2"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN2",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech077-3"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech077-4"
      },
      {
        "code": "CDLTDCN10_20\n26",
        "subject": "Trang bị điện 1",
        "className": "CD26DCN2-LT",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech077-5"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          3,
          4
        ],
        "color": "orange",
        "id": "bctech077-6"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech077-7"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech077-8"
      },
      {
        "code": "CDLTDCN10_20\n26",
        "subject": "Trang bị điện 1",
        "className": "CD26DCN1-LT",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          19,
          20
        ],
        "color": "teal",
        "id": "bctech077-9"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech077-10"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech077-11"
      },
      {
        "code": "CDLTDCN10_20\n26",
        "subject": "Trang bị điện 1",
        "className": "CD26DCN2-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech077-12"
      },
      {
        "code": "CDLTDCN10_20\n26",
        "subject": "Trang bị điện 1",
        "className": "CD26DCN1-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.203(X.TBĐ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech077-13"
      },
      {
        "code": "CDLTDCN10_20\n26",
        "subject": "Trang bị điện 1",
        "className": "CD26DCN2-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.201(X.LĐĐ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech077-14"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech077-15"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech077-16"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN1",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech077-17"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN1",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech077-18"
      }
    ]
  },
  "BCTECH078": {
    "code": "BCTECH078",
    "name": "Đào Danh Tài",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech078-1"
      },
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.203(X.TĐH)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech078-2"
      },
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN1",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17,
          18
        ],
        "color": "blue",
        "id": "bctech078-3"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech078-4"
      },
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech078-5"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech078-6"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech078-7"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech078-8"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN1",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech078-9"
      },
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech078-10"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN1",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "DN",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech078-11"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.203(X.TĐH)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech078-12"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN1",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X6.203(X.TĐH)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech078-13"
      },
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech078-14"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN1",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech078-15"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech078-16"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech078-17"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN1-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech078-18"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.203(X.TĐH)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech078-19"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN2",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X6.203(X.TĐH)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech078-20"
      },
      {
        "code": "CD25DCN17",
        "subject": "PLC cơ bản",
        "className": "CD25DCN1 ...",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech078-21"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN2",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech078-22"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN1-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech078-23"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech078-24"
      },
      {
        "code": "TC25CDT21",
        "subject": "PLC cơ bản",
        "className": "T25CDT1 ...",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech078-25"
      }
    ]
  },
  "BCTECH079": {
    "code": "BCTECH079",
    "name": "Đoàn Trung Tắng",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech079-1"
      },
      {
        "code": "T26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26DKTD",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech079-2"
      },
      {
        "code": "T26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26DKTD",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech079-3"
      },
      {
        "code": "CD26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26CDT1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech079-4"
      },
      {
        "code": "T26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26DKTD",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech079-5"
      },
      {
        "code": "CD26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26CDT1",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech079-6"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech079-7"
      },
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech079-8"
      },
      {
        "code": "CDLTDCN08_20\n26",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "CD26DCN1-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech079-9"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech079-10"
      },
      {
        "code": "CD25DCN21",
        "subject": "Kỹ thuật lắp đặt điện 2",
        "className": "CD25DCN1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "rose",
        "id": "bctech079-11"
      },
      {
        "code": "CD25DCN21",
        "subject": "Kỹ thuật lắp đặt điện 2",
        "className": "CD25DCN1 ...",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          16
        ],
        "color": "rose",
        "id": "bctech079-12"
      },
      {
        "code": "CD25DCN21",
        "subject": "Kỹ thuật lắp đặt điện 2",
        "className": "CD25DCN1 ...",
        "dow": 5,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "rose",
        "id": "bctech079-13"
      },
      {
        "code": "T26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26DKTD",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech079-14"
      },
      {
        "code": "CDLTDCN08_20\n26",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "CD26DCN2-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech079-15"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "orange",
        "id": "bctech079-16"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN1",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech079-17"
      },
      {
        "code": "CDLTDCN08_20\n26",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "CD26DCN1-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech079-18"
      },
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN2",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "blue",
        "id": "bctech079-19"
      },
      {
        "code": "CDLTDCN08_20\n26",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "CD26DCN2-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.105(X.LĐĐ)",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech079-20"
      }
    ]
  },
  "BCTECH080": {
    "code": "BCTECH080",
    "name": "Lê Văn Thịnh",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "T26KTML1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "rose",
        "id": "bctech080-1"
      },
      {
        "code": "TC26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "T26KTML1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech080-2"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          19
        ],
        "color": "violet",
        "id": "bctech080-3"
      },
      {
        "code": "TC26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "T26KTML1 ...",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech080-4"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech080-5"
      },
      {
        "code": "CD25KTML21",
        "subject": "Hệ thống máy lạnh thương nghiệp",
        "className": "CD25KTML",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "orange",
        "id": "bctech080-6"
      },
      {
        "code": "CD25KTML21",
        "subject": "Hệ thống máy lạnh thương nghiệp",
        "className": "CD25KTML",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech080-7"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML2",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech080-8"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML2",
        "dow": 4,
        "periods": [
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech080-9"
      },
      {
        "code": "TC26KTML12",
        "subject": "Cơ sở kỹ thuật điện",
        "className": "T26KTML1 ...",
        "dow": 4,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech080-10"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech080-11"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech080-12"
      },
      {
        "code": "CD25KTML21",
        "subject": "Hệ thống máy lạnh thương nghiệp",
        "className": "CD25KTML",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech080-13"
      },
      {
        "code": "TC26KTML12",
        "subject": "Cơ sở kỹ thuật điện",
        "className": "T26KTML1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "rose",
        "id": "bctech080-14"
      },
      {
        "code": "TC26KTML12",
        "subject": "Cơ sở kỹ thuật điện",
        "className": "T26KTML1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech080-15"
      },
      {
        "code": "CDLTKTML10_2\n026",
        "subject": "Kỹ thuật gia công và kết nối ống đồng (***)",
        "className": "CD26KTML-LT",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech080-16"
      },
      {
        "code": "CDLTKTML10_2\n026",
        "subject": "Kỹ thuật gia công và kết nối ống đồng (***)",
        "className": "CD26KTML-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech080-17"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML2",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech080-18"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech080-19"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML2",
        "dow": 7,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech080-20"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML2",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech080-21"
      },
      {
        "code": "CDLTKTML11_2\n026",
        "subject": "Máy lạnh dân dụng và thương nghiệp (***)",
        "className": "CD26KTML-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech080-22"
      },
      {
        "code": "CDLTKTML10_2\n026",
        "subject": "Kỹ thuật gia công và kết nối ống đồng (***)",
        "className": "CD26KTML-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech080-23"
      },
      {
        "code": "CDLTKTML11_2\n026",
        "subject": "Máy lạnh dân dụng và thương nghiệp (***)",
        "className": "CD26KTML-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech080-24"
      },
      {
        "code": "CDLTKTML10_2\n026",
        "subject": "Kỹ thuật gia công và kết nối ống đồng (***)",
        "className": "CD26KTML-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1X7.103(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech080-25"
      }
    ]
  },
  "BCTECH082": {
    "code": "BCTECH082",
    "name": "Trần Thị Thu",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN4",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.402(LĐĐ)",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech082-1"
      },
      {
        "code": "TC26DCN11",
        "subject": "Vẽ điện",
        "className": "T26DCN4",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18,
          19
        ],
        "color": "blue",
        "id": "bctech082-2"
      },
      {
        "code": "CD26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26CDT2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech082-3"
      },
      {
        "code": "CD26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26CDT2",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech082-4"
      },
      {
        "code": "CD26DKTD15",
        "subject": "Điện cơ bản",
        "className": "CD26CDT2",
        "dow": 2,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech082-5"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN3 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech082-6"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN3",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "emerald",
        "id": "bctech082-7"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN3",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech082-8"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN3",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech082-9"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN4",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "emerald",
        "id": "bctech082-10"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN4",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech082-11"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN4",
        "dow": 4,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech082-12"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN4",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "emerald",
        "id": "bctech082-13"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN4",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech082-14"
      },
      {
        "code": "CD26DCN12",
        "subject": "Đo lường điện",
        "className": "CD26DCN4",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "emerald",
        "id": "bctech082-15"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN3",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech082-16"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN3",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech082-17"
      },
      {
        "code": "TC26DCN12",
        "subject": "Đo lường điện",
        "className": "T26DCN3",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech082-18"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN3 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.401(TBĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech082-19"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN3 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech082-20"
      },
      {
        "code": "TC25DCN16",
        "subject": "Trang bị điện 1",
        "className": "T25DCN3 ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech082-21"
      }
    ]
  },
  "BCTECH083": {
    "code": "BCTECH083",
    "name": "Dương Ngọc Lan",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech083-1"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech083-2"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech083-3"
      },
      {
        "code": "T26DKTD14",
        "subject": "Đo lường điện",
        "className": "CD26DKTD",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech083-4"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech083-5"
      },
      {
        "code": "T26DKTD14",
        "subject": "Đo lường điện",
        "className": "CD26DKTD",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech083-6"
      },
      {
        "code": "T26DKTD14",
        "subject": "Đo lường điện",
        "className": "CD26DKTD",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "emerald",
        "id": "bctech083-7"
      },
      {
        "code": "CDLTDCN09_20\n26",
        "subject": "Máy điện 1",
        "className": "CD26DCN2-LT",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech083-8"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech083-9"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech083-10"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN2",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech083-11"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech083-12"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN2",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech083-13"
      },
      {
        "code": "CD26DCN15",
        "subject": "Máy điện 1",
        "className": "CD26DCN2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech083-14"
      },
      {
        "code": "TC25DCN15",
        "subject": "Máy điện 1",
        "className": "T25DCN2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech083-15"
      },
      {
        "code": "CDLTDCN09_20\n26",
        "subject": "Máy điện 1",
        "className": "CD26DCN2-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech083-16"
      },
      {
        "code": "CDLTDCN09_20\n26",
        "subject": "Máy điện 1",
        "className": "CD26DCN1-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech083-17"
      },
      {
        "code": "CDLTDCN09_20\n26",
        "subject": "Máy điện 1",
        "className": "CD26DCN1-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X6.103(X.MĐ)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech083-18"
      }
    ]
  },
  "BCTECH084": {
    "code": "BCTECH084",
    "name": "Trương Thiện Quân",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26DKTD08",
        "subject": "An toàn điện*",
        "className": "CD26DKTD",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech084-1"
      },
      {
        "code": "TC26CDT11",
        "subject": "Kỹ thuật điện",
        "className": "T26CDT2 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech084-2"
      },
      {
        "code": "TC26CDT11",
        "subject": "Kỹ thuật điện",
        "className": "T26CDT2 ...",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech084-3"
      },
      {
        "code": "T26DKTD08",
        "subject": "An toàn điện*",
        "className": "CD26DKTD",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech084-4"
      },
      {
        "code": "CDLTCDT10_20\n26",
        "subject": "Lập trình Vi điều khiển",
        "className": "CD26CDT-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "blue",
        "id": "bctech084-5"
      },
      {
        "code": "TC26DCN09",
        "subject": "An toàn điện",
        "className": "T26DCN1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.401(HT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech084-6"
      },
      {
        "code": "TC26DCN09",
        "subject": "An toàn điện",
        "className": "T26DCN1 ...",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech084-7"
      },
      {
        "code": "TC25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "T25CDT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.201(X.TĐH)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech084-8"
      },
      {
        "code": "TC25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "T25CDT1 ...",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "1X8.201(X.TĐH)",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech084-9"
      },
      {
        "code": "TC25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "T25CDT1 ...",
        "dow": 3,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech084-10"
      },
      {
        "code": "TC26CDT09",
        "subject": "An toàn lao động",
        "className": "T26CDT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.203(X.ĐKN)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech084-11"
      },
      {
        "code": "TC26CDT09",
        "subject": "An toàn lao động",
        "className": "T26CDT1 ...",
        "dow": 4,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech084-12"
      },
      {
        "code": "TC26CDT11",
        "subject": "Kỹ thuật điện",
        "className": "T26CDT2 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech084-13"
      },
      {
        "code": "TC26CDT11",
        "subject": "Kỹ thuật điện",
        "className": "T26CDT2 ...",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech084-14"
      },
      {
        "code": "CD26DCN09",
        "subject": "An toàn điện",
        "className": "CD26DCN1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1C.202",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech084-15"
      },
      {
        "code": "CD26DCN09",
        "subject": "An toàn điện",
        "className": "CD26DCN1 ...",
        "dow": 6,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech084-16"
      },
      {
        "code": "CDLTCDT10_20\n26",
        "subject": "Lập trình Vi điều khiển",
        "className": "CD26CDT-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech084-17"
      }
    ]
  },
  "BCTECH085": {
    "code": "BCTECH085",
    "name": "Lê Thanh Thịnh",
    "dept": "Điện công nghiệp (DCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN3",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech085-1"
      },
      {
        "code": "CDLTDCN07_20\n26",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả*",
        "className": "CD26DCN1-LT ...",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          19,
          20
        ],
        "color": "blue",
        "id": "bctech085-2"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN3",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech085-3"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech085-4"
      },
      {
        "code": "CD25DCN21",
        "subject": "Kỹ thuật lắp đặt điện 2",
        "className": "CD25DCN3",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "rose",
        "id": "bctech085-5"
      },
      {
        "code": "CD25DCN21",
        "subject": "Kỹ thuật lắp đặt điện 2",
        "className": "CD25DCN3",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          15
        ],
        "color": "rose",
        "id": "bctech085-6"
      },
      {
        "code": "CD25DCN21",
        "subject": "Kỹ thuật lắp đặt điện 2",
        "className": "CD25DCN3",
        "dow": 4,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "rose",
        "id": "bctech085-7"
      },
      {
        "code": "CDLTDCN08_20\n26",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "CD26DCN3-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech085-8"
      },
      {
        "code": "CDLTDCN08_20\n26",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "CD26DCN3-LT",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech085-9"
      },
      {
        "code": "CD25DCN26",
        "subject": "Truyền Động Điện",
        "className": "CD25DCN1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.104(X.ĐNC)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech085-10"
      },
      {
        "code": "CD25DCN26",
        "subject": "Truyền Động Điện",
        "className": "CD25DCN1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1X6.104(X.ĐNC)",
        "weeks": [
          12
        ],
        "color": "orange",
        "id": "bctech085-11"
      },
      {
        "code": "CD25DCN26",
        "subject": "Truyền Động Điện",
        "className": "CD25DCN1 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "orange",
        "id": "bctech085-12"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN3",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech085-13"
      },
      {
        "code": "TC26DCN14",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "T26DCN3",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech085-14"
      },
      {
        "code": "CDLTDCN08_20\n26",
        "subject": "Kỹ thuật lắp đặt điện 1",
        "className": "CD26DCN3-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.101(LĐĐ)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech085-15"
      },
      {
        "code": "CDLTDCN07_20\n26",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả*",
        "className": "CD26DCN1-LT ...",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech085-16"
      }
    ]
  },
  "BCTECH086": {
    "code": "BCTECH086",
    "name": "Lê Minh Tân",
    "dept": "Dien Tu Cong Nghiep (DTCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26DCN10",
        "subject": "Mạch Điện",
        "className": "T26DCN1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.401(HT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "orange",
        "id": "bctech086-1"
      },
      {
        "code": "TC26DCN10",
        "subject": "Mạch Điện",
        "className": "T26DCN1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.401(HT)",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech086-2"
      },
      {
        "code": "TC26DCN10",
        "subject": "Mạch Điện",
        "className": "T26DCN1 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech086-3"
      },
      {
        "code": "CD26CDT15",
        "subject": "Kỹ thuật cảm biến",
        "className": "CD26CDT1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.202(X.ĐT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "violet",
        "id": "bctech086-4"
      },
      {
        "code": "CD26CDT15",
        "subject": "Kỹ thuật cảm biến",
        "className": "CD26CDT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.302(TĐH2)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "violet",
        "id": "bctech086-5"
      },
      {
        "code": "TC26CDT12",
        "subject": "Đo lường điện - điện tử",
        "className": "T26CDT2 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "teal",
        "id": "bctech086-6"
      },
      {
        "code": "CD25DCN19",
        "subject": "KT cảm biến",
        "className": "CD25DCN3",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech086-7"
      },
      {
        "code": "CD25DCN19",
        "subject": "KT cảm biến",
        "className": "CD25DCN3",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech086-8"
      },
      {
        "code": "CD25DCN19",
        "subject": "KT cảm biến",
        "className": "CD25DCN3",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech086-9"
      },
      {
        "code": "CD26CDT15",
        "subject": "Kỹ thuật cảm biến",
        "className": "CD26CDT1",
        "dow": 7,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "violet",
        "id": "bctech086-10"
      },
      {
        "code": "CD26CDT15",
        "subject": "Kỹ thuật cảm biến",
        "className": "CD26CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14
        ],
        "color": "violet",
        "id": "bctech086-11"
      },
      {
        "code": "CD26CDT15",
        "subject": "Kỹ thuật cảm biến",
        "className": "CD26CDT1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          12
        ],
        "color": "violet",
        "id": "bctech086-12"
      },
      {
        "code": "TC26CDT12",
        "subject": "Đo lường điện - điện tử",
        "className": "T26CDT2 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "teal",
        "id": "bctech086-13"
      },
      {
        "code": "CD26CDT15",
        "subject": "Kỹ thuật cảm biến",
        "className": "CD26CDT2",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "violet",
        "id": "bctech086-14"
      }
    ]
  },
  "BCTECH087": {
    "code": "BCTECH087",
    "name": "Bùi Văn Vinh",
    "dept": "Dien Tu Cong Nghiep (DTCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "CD26KTML",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.302",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech087-1"
      },
      {
        "code": "CD26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "CD26KTML",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.302",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech087-2"
      },
      {
        "code": "CDLTKTML08_2\n026",
        "subject": "Điện tử ứng dụng trong hệ thống lạnh",
        "className": "CD26KTML-LT",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.204(X.ĐL)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech087-3"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.101(X.ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech087-4"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML1",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1X6.101(X.ĐL)",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech087-5"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML1",
        "dow": 3,
        "periods": [
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech087-6"
      },
      {
        "code": "CD25KTML24",
        "subject": "Điện tử ứng dụng trong hệ thống lạnh",
        "className": "CD25KTML",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.204(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech087-7"
      },
      {
        "code": "CD25KTML24",
        "subject": "Điện tử ứng dụng trong hệ thống lạnh",
        "className": "CD25KTML",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "1X7.204(X.ĐL)",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech087-8"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.101(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech087-9"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.101(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech087-10"
      },
      {
        "code": "CDLTKTML08_2\n026",
        "subject": "Điện tử ứng dụng trong hệ thống lạnh",
        "className": "CD26KTML-LT",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.204(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech087-11"
      },
      {
        "code": "TC26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "T26KTML1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.204(X.ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "orange",
        "id": "bctech087-12"
      },
      {
        "code": "TC26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "T26KTML1 ...",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "orange",
        "id": "bctech087-13"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.101(X.ĐL)",
        "weeks": [
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech087-14"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "1X6.101(X.ĐL)",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech087-15"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech087-16"
      },
      {
        "code": "TC25KTML18",
        "subject": "Hệ thống điều hoà không khí dân dụng",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech087-17"
      },
      {
        "code": "TC26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "T26KTML1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X7.204(X.ĐL)",
        "weeks": [
          9
        ],
        "color": "orange",
        "id": "bctech087-18"
      },
      {
        "code": "CD26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "CD26KTML",
        "dow": 7,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech087-19"
      },
      {
        "code": "CD25KTML24",
        "subject": "Điện tử ứng dụng trong hệ thống lạnh",
        "className": "CD25KTML",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech087-20"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML1",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech087-21"
      },
      {
        "code": "CDLTKTML08_2\n026",
        "subject": "Điện tử ứng dụng trong hệ thống lạnh",
        "className": "CD26KTML-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.204(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech087-22"
      }
    ]
  },
  "BCTECH088": {
    "code": "BCTECH088",
    "name": "Nguyễn T. Thu Hương",
    "dept": "Dien Tu Cong Nghiep (DTCN) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26DCN09",
        "subject": "An toàn điện",
        "className": "T26DCN3 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech088-1"
      },
      {
        "code": "TC26DCN09",
        "subject": "An toàn điện",
        "className": "T26DCN3 ...",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech088-2"
      },
      {
        "code": "CD25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "CD25CDT2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech088-3"
      },
      {
        "code": "CD25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "CD25CDT2",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech088-4"
      },
      {
        "code": "CD25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "CD25CDT2",
        "dow": 2,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech088-5"
      },
      {
        "code": "CD25DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD25DCN3",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "rose",
        "id": "bctech088-6"
      },
      {
        "code": "CD25DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD25DCN3",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          16
        ],
        "color": "rose",
        "id": "bctech088-7"
      },
      {
        "code": "CD25DCN20",
        "subject": "Điện tử cơ bản",
        "className": "CD25DCN3",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "rose",
        "id": "bctech088-8"
      },
      {
        "code": "CD25CDT25",
        "subject": "Điện tử ứng dụng",
        "className": "CD25CDT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech088-9"
      },
      {
        "code": "CD25CDT25",
        "subject": "Điện tử ứng dụng",
        "className": "CD25CDT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech088-10"
      },
      {
        "code": "CD25CDT25",
        "subject": "Điện tử ứng dụng",
        "className": "CD25CDT2",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "orange",
        "id": "bctech088-11"
      },
      {
        "code": "TC25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "T25CDT2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "color": "blue",
        "id": "bctech088-12"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech088-13"
      },
      {
        "code": "TC26CDT09",
        "subject": "An toàn lao động",
        "className": "T26CDT2 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.301",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech088-14"
      },
      {
        "code": "TC26CDT09",
        "subject": "An toàn lao động",
        "className": "T26CDT2 ...",
        "dow": 5,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech088-15"
      },
      {
        "code": "CD26DCN09",
        "subject": "An toàn điện",
        "className": "CD26DCN3 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2.HTC2",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech088-16"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X1.102(ĐT)",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech088-17"
      },
      {
        "code": "CD26DCN09",
        "subject": "An toàn điện",
        "className": "CD26DCN3 ...",
        "dow": 6,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "orange",
        "id": "bctech088-18"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech088-19"
      },
      {
        "code": "CD26CDT14",
        "subject": "Kỹ thuật điện tử",
        "className": "CD26CDT2",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech088-20"
      },
      {
        "code": "TC25CDT16",
        "subject": "Lập trình Vi điều khiển",
        "className": "T25CDT2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14
        ],
        "color": "blue",
        "id": "bctech088-21"
      }
    ]
  },
  "BCTECH090": {
    "code": "BCTECH090",
    "name": "Trần Văn Quốc",
    "dept": "Kỹ thuật máy lạnh & ĐH không khí (KTML) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25KTML19",
        "subject": "Hệ thống máy lạnh công nghiệp",
        "className": "CD25KTML",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.102(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech090-1"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech090-2"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "color": "blue",
        "id": "bctech090-3"
      },
      {
        "code": "CD25KTML19",
        "subject": "Hệ thống máy lạnh công nghiệp",
        "className": "CD25KTML",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.102(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech090-4"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech090-5"
      },
      {
        "code": "TC26MC08",
        "subject": "Đo lường điện lạnh",
        "className": "T26KTML1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.102(X.ĐL)",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech090-6"
      },
      {
        "code": "TC26MC08",
        "subject": "Đo lường điện lạnh",
        "className": "T26KTML1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          17,
          18
        ],
        "color": "orange",
        "id": "bctech090-7"
      },
      {
        "code": "TC25KTML26",
        "subject": "Tính toán thiết kế hệ thống điều hòa không khí dân dụng\n(TC*",
        "className": "T25KTML1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.102(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "color": "emerald",
        "id": "bctech090-8"
      },
      {
        "code": "TC25KTML26",
        "subject": "Tính toán thiết kế hệ thống điều hòa không khí dân dụng\n(TC*",
        "className": "T25KTML1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          2,
          3,
          4,
          5
        ],
        "color": "emerald",
        "id": "bctech090-9"
      },
      {
        "code": "TC25KTML26",
        "subject": "Tính toán thiết kế hệ thống điều hòa không khí dân dụng\n(TC*",
        "className": "T25KTML1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          6
        ],
        "color": "emerald",
        "id": "bctech090-10"
      },
      {
        "code": "CD25KTML19",
        "subject": "Hệ thống máy lạnh công nghiệp",
        "className": "CD25KTML",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "blue",
        "id": "bctech090-11"
      }
    ]
  },
  "BCTECH091": {
    "code": "BCTECH091",
    "name": "Nguyễn Cao Danh",
    "dept": "Kỹ thuật máy lạnh & ĐH không khí (KTML) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML3",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          19
        ],
        "color": "violet",
        "id": "bctech091-1"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML3",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech091-2"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML3",
        "dow": 5,
        "periods": [
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech091-3"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML3",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "blue",
        "id": "bctech091-4"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML3",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "blue",
        "id": "bctech091-5"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML3",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "blue",
        "id": "bctech091-6"
      },
      {
        "code": "TC17DTC03",
        "subject": "Kỹ thuật gia công và kết nối ống đồng",
        "className": "T26KTML3",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech091-7"
      }
    ]
  },
  "BCTECH204": {
    "code": "BCTECH204",
    "name": "Đỗ Hồng Kiên",
    "dept": "Kỹ thuật máy lạnh & ĐH không khí (KTML) - Điện",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech204-1"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "blue",
        "id": "bctech204-2"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech204-3"
      },
      {
        "code": "TC26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "T26KTML3",
        "dow": 3,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech204-4"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26KTML",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech204-5"
      },
      {
        "code": "CD26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "CD26KTML",
        "dow": 3,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech204-6"
      },
      {
        "code": "TC26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "T26KTML3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech204-7"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech204-8"
      },
      {
        "code": "TC26KTML11",
        "subject": "Cơ sở kỹ thuật nhiệt - lạnh và điều hoà không khí",
        "className": "T26KTML3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech204-9"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML3",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          10
        ],
        "color": "orange",
        "id": "bctech204-10"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML3",
        "dow": 4,
        "periods": [
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          10
        ],
        "color": "orange",
        "id": "bctech204-11"
      },
      {
        "code": "CD26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "CD26KTML",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "rose",
        "id": "bctech204-12"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26KTML",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech204-13"
      },
      {
        "code": "CD26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "CD26KTML",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech204-14"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26KTML",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech204-15"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26KTML",
        "dow": 4,
        "periods": [
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech204-16"
      },
      {
        "code": "TC26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "T26KTML3",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "rose",
        "id": "bctech204-17"
      },
      {
        "code": "TC26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "T26KTML3",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech204-18"
      },
      {
        "code": "TC25KTML26",
        "subject": "Tính toán thiết kế hệ thống điều hòa không khí dân dụng\n(TC*",
        "className": "T25KTML3",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2X4.201(ĐL)",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech204-19"
      },
      {
        "code": "TC25KTML20",
        "subject": "Hệ thống điều hoà không khí trung tâm.",
        "className": "T25KTML2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech204-20"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML1 ...",
        "dow": 6,
        "periods": [
          1,
          2
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech204-21"
      },
      {
        "code": "CDLTKTML07_2\n026",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả (*)",
        "className": "CD26KTML-LT",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "rose",
        "id": "bctech204-22"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML1 ...",
        "dow": 6,
        "periods": [
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech204-23"
      },
      {
        "code": "TC26KTML10",
        "subject": "An toàn điện lạnh",
        "className": "T26KTML3",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "rose",
        "id": "bctech204-24"
      },
      {
        "code": "CD25KTML22",
        "subject": "Tính toán thiết kế hệ thống lạnh công nghiệp",
        "className": "CD25KTML",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech204-25"
      },
      {
        "code": "CDLTKTML07_2\n026",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả (*)",
        "className": "CD26KTML-LT",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "rose",
        "id": "bctech204-26"
      },
      {
        "code": "CD25KTML22",
        "subject": "Tính toán thiết kế hệ thống lạnh công nghiệp",
        "className": "CD25KTML",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech204-27"
      },
      {
        "code": "CDLTKTML07_2\n026",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả (*)",
        "className": "CD26KTML-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "rose",
        "id": "bctech204-28"
      },
      {
        "code": "CDLTKTML07_2\n026",
        "subject": "Bảo vệ môi trường và sử dụng năng lượng hiệu quả (*)",
        "className": "CD26KTML-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X7.101(X.ĐL)",
        "weeks": [
          20
        ],
        "color": "rose",
        "id": "bctech204-29"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech204-30"
      },
      {
        "code": "TC15QTM24",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "T26KTML3",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9
        ],
        "color": "orange",
        "id": "bctech204-31"
      },
      {
        "code": "TC25KTML26",
        "subject": "Tính toán thiết kế hệ thống điều hòa không khí dân dụng\n(TC*",
        "className": "T25KTML3",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech204-32"
      },
      {
        "code": "TC25KTML26",
        "subject": "Tính toán thiết kế hệ thống điều hòa không khí dân dụng\n(TC*",
        "className": "T25KTML3",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech204-33"
      }
    ]
  },
  "BCTECH092": {
    "code": "BCTECH092",
    "name": "Nguyễn Thị Lương",
    "dept": "Kỹ thuật chế biến món ăn (CBMA) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CDLTCBMA15",
        "subject": "Nghiệp vụ nhà hàng",
        "className": "CD26CBMA-LT",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech092-1"
      },
      {
        "code": "CDLTCBMA15",
        "subject": "Nghiệp vụ nhà hàng",
        "className": "CD26CBMA-LT",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech092-2"
      },
      {
        "code": "T26NHKS18",
        "subject": "Nghiệp vụ lễ tân",
        "className": "T26NHKS",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.302",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech092-3"
      },
      {
        "code": "CDLTCBMA15",
        "subject": "Nghiệp vụ nhà hàng",
        "className": "CD26CBMA-LT",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech092-4"
      },
      {
        "code": "CDLTCBMA9",
        "subject": "Tổng quan về du lịch và khách sạn",
        "className": "CD26CBMA-LT",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech092-5"
      },
      {
        "code": "CDLTCBMA9",
        "subject": "Tổng quan về du lịch và khách sạn",
        "className": "CD26CBMA-LT",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech092-6"
      },
      {
        "code": "CDLTCBMA9",
        "subject": "Tổng quan về du lịch và khách sạn",
        "className": "CD26CBMA-LT",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech092-7"
      },
      {
        "code": "T26NHKS07",
        "subject": "Tổng quan về du lịch và khách sạn (*)",
        "className": "T26NHKS ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "color": "rose",
        "id": "bctech092-8"
      },
      {
        "code": "T26NHKS18",
        "subject": "Nghiệp vụ lễ tân",
        "className": "T26NHKS",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.306",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech092-9"
      },
      {
        "code": "T26NHKS18",
        "subject": "Nghiệp vụ lễ tân",
        "className": "T26NHKS",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech092-10"
      },
      {
        "code": "TC25CBMA28",
        "subject": "Tâm lý và kỹ năng giao tiếp ứng xử với khách du lịch\n(TC*)",
        "className": "T25CBMA1 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech092-11"
      },
      {
        "code": "TC25CBMA28",
        "subject": "Tâm lý và kỹ năng giao tiếp ứng xử với khách du lịch\n(TC*)",
        "className": "T25CBMA1 ...",
        "dow": 8,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "blue",
        "id": "bctech092-12"
      }
    ]
  },
  "BCTECH094": {
    "code": "BCTECH094",
    "name": "Trần Ngọc Minh",
    "dept": "Kỹ thuật chế biến món ăn (CBMA) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech094-1"
      },
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA2",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          16
        ],
        "color": "violet",
        "id": "bctech094-2"
      },
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA2",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "violet",
        "id": "bctech094-3"
      },
      {
        "code": "CD26CBMA16",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "CD26CBMA",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech094-4"
      },
      {
        "code": "CD26CBMA16",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "CD26CBMA",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech094-5"
      },
      {
        "code": "CD25CBMA23",
        "subject": "Chế biến món ăn Âu",
        "className": "CD25CBMA",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "DN",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech094-6"
      },
      {
        "code": "CD25CBMA23",
        "subject": "Chế biến món ăn Âu",
        "className": "CD25CBMA",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech094-7"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech094-8"
      },
      {
        "code": "TC26CBMA15",
        "subject": "Chế biến món ăn Việt 1",
        "className": "T26CBMA2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          3
        ],
        "color": "teal",
        "id": "bctech094-9"
      },
      {
        "code": "CD24CBMA26",
        "subject": "Chế biến các món ăn đãi tiệc",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          1
        ],
        "color": "orange",
        "id": "bctech094-10"
      },
      {
        "code": "CD25CBMA23",
        "subject": "Chế biến món ăn Âu",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          2
        ],
        "color": "blue",
        "id": "bctech094-11"
      },
      {
        "code": "CD24CBMA26",
        "subject": "Chế biến các món ăn đãi tiệc",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          15
        ],
        "color": "orange",
        "id": "bctech094-12"
      },
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.201(X.CT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech094-13"
      },
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA1",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "1B.201(X.CT)",
        "weeks": [
          15
        ],
        "color": "violet",
        "id": "bctech094-14"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech094-15"
      },
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA1",
        "dow": 4,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "violet",
        "id": "bctech094-16"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA2",
        "dow": 4,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech094-17"
      },
      {
        "code": "CD25CBMA23",
        "subject": "Chế biến món ăn Âu",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "blue",
        "id": "bctech094-18"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech094-19"
      },
      {
        "code": "CD25CBMA23",
        "subject": "Chế biến món ăn Âu",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "blue",
        "id": "bctech094-20"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech094-21"
      },
      {
        "code": "CD26CBMA16",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "CD26CBMA",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech094-22"
      },
      {
        "code": "CD24CBMA26",
        "subject": "Chế biến các món ăn đãi tiệc",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          1
        ],
        "color": "orange",
        "id": "bctech094-23"
      },
      {
        "code": "T26NHKS15",
        "subject": "Tổ chức phục vụ nhà hàng",
        "className": "T26NHKS",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.302",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech094-24"
      },
      {
        "code": "CD25CBMA23",
        "subject": "Chế biến món ăn Âu",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          2
        ],
        "color": "blue",
        "id": "bctech094-25"
      },
      {
        "code": "T26NHKS15",
        "subject": "Tổ chức phục vụ nhà hàng",
        "className": "T26NHKS",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.302",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech094-26"
      },
      {
        "code": "CD24CBMA26",
        "subject": "Chế biến các món ăn đãi tiệc",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          1
        ],
        "color": "orange",
        "id": "bctech094-27"
      },
      {
        "code": "CD25CBMA23",
        "subject": "Chế biến món ăn Âu",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          2
        ],
        "color": "blue",
        "id": "bctech094-28"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech094-29"
      },
      {
        "code": "CD24CBMA26",
        "subject": "Chế biến các món ăn đãi tiệc",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "DN",
        "weeks": [
          15
        ],
        "color": "orange",
        "id": "bctech094-30"
      },
      {
        "code": "CD24CBMA26",
        "subject": "Chế biến các món ăn đãi tiệc",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech094-31"
      },
      {
        "code": "T26NHKS15",
        "subject": "Tổ chức phục vụ nhà hàng",
        "className": "T26NHKS",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech094-32"
      },
      {
        "code": "TC26CBMA15",
        "subject": "Chế biến món ăn Việt 1",
        "className": "T26CBMA2",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "teal",
        "id": "bctech094-33"
      },
      {
        "code": "TC26CBMA15",
        "subject": "Chế biến món ăn Việt 1",
        "className": "T26CBMA2",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech094-34"
      },
      {
        "code": "TC26CBMA15",
        "subject": "Chế biến món ăn Việt 1",
        "className": "T26CBMA2",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech094-35"
      },
      {
        "code": "CD24CBMA26",
        "subject": "Chế biến các món ăn đãi tiệc",
        "className": "CD25CBMA",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech094-36"
      },
      {
        "code": "T26NHKS15",
        "subject": "Tổ chức phục vụ nhà hàng",
        "className": "T26NHKS",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech094-37"
      },
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA1",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          10,
          11,
          12,
          13,
          14
        ],
        "color": "violet",
        "id": "bctech094-38"
      },
      {
        "code": "TC25CBMA14",
        "subject": "Kỹ thuật cắt tỉa rau quả",
        "className": "T25CBMA2",
        "dow": 8,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech094-39"
      }
    ]
  },
  "BCTECH206": {
    "code": "BCTECH206",
    "name": "Nguyễn Thị Thu Huệ",
    "dept": "Kỹ thuật chế biến món ăn (CBMA) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26NHKS19",
        "subject": "Nghiệp vụ buồng phòng",
        "className": "T26NHKS",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "2A.304",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech206-1"
      },
      {
        "code": "T26NHKS19",
        "subject": "Nghiệp vụ buồng phòng",
        "className": "T26NHKS",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.304",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech206-2"
      },
      {
        "code": "T26NHKS19",
        "subject": "Nghiệp vụ buồng phòng",
        "className": "T26NHKS",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech206-3"
      },
      {
        "code": "TC26CBMA10",
        "subject": "Văn hóa ẩm thực",
        "className": "T26CBMA1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "blue",
        "id": "bctech206-4"
      },
      {
        "code": "TC26CBMA10",
        "subject": "Văn hóa ẩm thực",
        "className": "T26CBMA1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          9
        ],
        "color": "blue",
        "id": "bctech206-5"
      },
      {
        "code": "T26NHKS19",
        "subject": "Nghiệp vụ buồng phòng",
        "className": "T26NHKS",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.305",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech206-6"
      },
      {
        "code": "TC26CBMA10",
        "subject": "Văn hóa ẩm thực",
        "className": "T26CBMA1 ...",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "blue",
        "id": "bctech206-7"
      }
    ]
  },
  "BCTECH095": {
    "code": "BCTECH095",
    "name": "Luyện Thị Thu Huyền",
    "dept": "Chế biến thực phẩm (CBTP) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBTP18",
        "subject": "Công nghệ bảo quản và chế biến rau quả",
        "className": "T25CBTP",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          17,
          18
        ],
        "color": "teal",
        "id": "bctech095-1"
      },
      {
        "code": "TC25CBTP18",
        "subject": "Công nghệ bảo quản và chế biến rau quả",
        "className": "T25CBTP",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          17,
          18
        ],
        "color": "teal",
        "id": "bctech095-2"
      },
      {
        "code": "TC25CBTP18",
        "subject": "Công nghệ bảo quản và chế biến rau quả",
        "className": "T25CBTP",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech095-3"
      },
      {
        "code": "TC25CBTP18",
        "subject": "Công nghệ bảo quản và chế biến rau quả",
        "className": "T25CBTP",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech095-4"
      },
      {
        "code": "TC25CBTP18",
        "subject": "Công nghệ bảo quản và chế biến rau quả",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          8,
          9
        ],
        "color": "teal",
        "id": "bctech095-5"
      },
      {
        "code": "TC25CBTP18",
        "subject": "Công nghệ bảo quản và chế biến rau quả",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          8,
          9
        ],
        "color": "teal",
        "id": "bctech095-6"
      }
    ]
  },
  "BCTECH096": {
    "code": "BCTECH096",
    "name": "Đặng Thị Cương",
    "dept": "Chế biến thực phẩm (CBTP) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBTP15",
        "subject": "Kiểm tra chất lượng sản phẩm",
        "className": "T25CBTP",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech096-1"
      },
      {
        "code": "TC25CBTP19",
        "subject": "Kỹ thuật sản xuất nước giải khát",
        "className": "T25CBTP",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech096-2"
      },
      {
        "code": "TC25CBTP19",
        "subject": "Kỹ thuật sản xuất nước giải khát",
        "className": "T25CBTP",
        "dow": 3,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech096-3"
      },
      {
        "code": "TC25CBMA09",
        "subject": "Tổ chức nhà bếp và an toàn lao động trong nhà bếp",
        "className": "T25CBMA2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          12
        ],
        "color": "rose",
        "id": "bctech096-4"
      },
      {
        "code": "TC25CBMA09",
        "subject": "Tổ chức nhà bếp và an toàn lao động trong nhà bếp",
        "className": "T25CBMA2",
        "dow": 4,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "rose",
        "id": "bctech096-5"
      },
      {
        "code": "TC25CBTP19",
        "subject": "Kỹ thuật sản xuất nước giải khát",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "blue",
        "id": "bctech096-6"
      },
      {
        "code": "TC25CBMA09",
        "subject": "Tổ chức nhà bếp và an toàn lao động trong nhà bếp",
        "className": "T25CBMA2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.101(NVNH)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "rose",
        "id": "bctech096-7"
      },
      {
        "code": "TC23CBTP29",
        "subject": "Phụ gia thực phẩm (TC*)",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "rose",
        "id": "bctech096-8"
      },
      {
        "code": "TC23CBTP29",
        "subject": "Phụ gia thực phẩm (TC*)",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          17,
          18
        ],
        "color": "rose",
        "id": "bctech096-9"
      },
      {
        "code": "TC25CBMA09",
        "subject": "Tổ chức nhà bếp và an toàn lao động trong nhà bếp",
        "className": "T25CBMA1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.101(CBTP)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "rose",
        "id": "bctech096-10"
      },
      {
        "code": "TC25CBMA09",
        "subject": "Tổ chức nhà bếp và an toàn lao động trong nhà bếp",
        "className": "T25CBMA1",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "rose",
        "id": "bctech096-11"
      },
      {
        "code": "TC25CBMA11",
        "subject": "Sinh lý dinh dưỡng",
        "className": "T25CBMA1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech096-12"
      },
      {
        "code": "TC25CBMA11",
        "subject": "Sinh lý dinh dưỡng",
        "className": "T25CBMA1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech096-13"
      },
      {
        "code": "TC25CBMA11",
        "subject": "Sinh lý dinh dưỡng",
        "className": "T25CBMA1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech096-14"
      },
      {
        "code": "TC25CBMA11",
        "subject": "Sinh lý dinh dưỡng",
        "className": "T25CBMA1 ...",
        "dow": 7,
        "periods": [
          6
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech096-15"
      },
      {
        "code": "TC25CBTP15",
        "subject": "Kiểm tra chất lượng sản phẩm",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech096-16"
      },
      {
        "code": "TC25CBTP15",
        "subject": "Kiểm tra chất lượng sản phẩm",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          15
        ],
        "color": "teal",
        "id": "bctech096-17"
      },
      {
        "code": "TC25CBTP19",
        "subject": "Kỹ thuật sản xuất nước giải khát",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          6,
          7
        ],
        "color": "blue",
        "id": "bctech096-18"
      },
      {
        "code": "TC25CBTP15",
        "subject": "Kiểm tra chất lượng sản phẩm",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech096-19"
      },
      {
        "code": "TC25CBTP15",
        "subject": "Kiểm tra chất lượng sản phẩm",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          15
        ],
        "color": "teal",
        "id": "bctech096-20"
      },
      {
        "code": "TC25CBTP19",
        "subject": "Kỹ thuật sản xuất nước giải khát",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          6,
          7
        ],
        "color": "blue",
        "id": "bctech096-21"
      }
    ]
  },
  "BCTECH097": {
    "code": "BCTECH097",
    "name": "Trần Thị Khuyên",
    "dept": "Chế biến thực phẩm (CBTP) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech097-1"
      },
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA1",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          11
        ],
        "color": "blue",
        "id": "bctech097-2"
      },
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA1",
        "dow": 3,
        "periods": [
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "blue",
        "id": "bctech097-3"
      },
      {
        "code": "TC25CBTP21",
        "subject": "Vệ sinh an toàn thực phẩm",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.401(TNVS)",
        "weeks": [
          6,
          7,
          8
        ],
        "color": "teal",
        "id": "bctech097-4"
      },
      {
        "code": "TC25CBTP21",
        "subject": "Vệ sinh an toàn thực phẩm",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.401(TNVS)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "color": "teal",
        "id": "bctech097-5"
      },
      {
        "code": "TC25CBTP21",
        "subject": "Vệ sinh an toàn thực phẩm",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "2B.401(TNVS)",
        "weeks": [
          8
        ],
        "color": "teal",
        "id": "bctech097-6"
      },
      {
        "code": "TC25CBTP21",
        "subject": "Vệ sinh an toàn thực phẩm",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          8
        ],
        "color": "teal",
        "id": "bctech097-7"
      },
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech097-8"
      },
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA2",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          12
        ],
        "color": "blue",
        "id": "bctech097-9"
      },
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA2",
        "dow": 6,
        "periods": [
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "blue",
        "id": "bctech097-10"
      },
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA1",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech097-11"
      },
      {
        "code": "TC25CBMA17",
        "subject": "Chế biến bánh & mứt Việt",
        "className": "T25CBMA2",
        "dow": 7,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "blue",
        "id": "bctech097-12"
      }
    ]
  },
  "BCTECH098": {
    "code": "BCTECH098",
    "name": "Phan Văn Mẫn",
    "dept": "Chế biến thực phẩm (CBTP) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "CD26CBMA",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.305",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "emerald",
        "id": "bctech098-1"
      },
      {
        "code": "CD26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "CD26CBMA",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "2A.305",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech098-2"
      },
      {
        "code": "CD26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "CD26CBMA",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech098-3"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech098-4"
      },
      {
        "code": "CDLTCBMA7",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CBMA-LT",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.401(TNVS)",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech098-5"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.101(CBTP)",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech098-6"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech098-7"
      },
      {
        "code": "TC25CBTP16",
        "subject": "Công nghệ chế biến thịt, cá, trứng",
        "className": "T25CBTP",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "rose",
        "id": "bctech098-8"
      },
      {
        "code": "CDLTCBMA7",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CBMA-LT",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2B.401(TNVS)",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech098-9"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.101(CBTP)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech098-10"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA1",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "1B.101(CBTP)",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech098-11"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA1",
        "dow": 5,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech098-12"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech098-13"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA2",
        "dow": 6,
        "periods": [
          1,
          2
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech098-14"
      },
      {
        "code": "TC26CBMA12",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "T26CBMA2",
        "dow": 6,
        "periods": [
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech098-15"
      },
      {
        "code": "CDLTCBMA8",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "CD26CBMA-LT",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          15,
          16,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech098-16"
      },
      {
        "code": "TC25CBTP16",
        "subject": "Công nghệ chế biến thịt, cá, trứng",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          10,
          12,
          13,
          14
        ],
        "color": "rose",
        "id": "bctech098-17"
      },
      {
        "code": "CDLTCBMA8",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "CD26CBMA-LT",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech098-18"
      },
      {
        "code": "TC25CBTP16",
        "subject": "Công nghệ chế biến thịt, cá, trứng",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          10,
          12,
          13
        ],
        "color": "rose",
        "id": "bctech098-19"
      },
      {
        "code": "TC25CBTP16",
        "subject": "Công nghệ chế biến thịt, cá, trứng",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2B.301(CBTP)",
        "weeks": [
          14
        ],
        "color": "rose",
        "id": "bctech098-20"
      },
      {
        "code": "CDLTCBMA8",
        "subject": "Thương phẩm & an toàn thực phẩm",
        "className": "CD26CBMA-LT",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech098-21"
      },
      {
        "code": "TC25CBTP16",
        "subject": "Công nghệ chế biến thịt, cá, trứng",
        "className": "T25CBTP",
        "dow": 8,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          14
        ],
        "color": "rose",
        "id": "bctech098-22"
      }
    ]
  },
  "BCTECH099": {
    "code": "BCTECH099",
    "name": "Trần Thị Thúy",
    "dept": "May và Thiết kế thời trang (MTT) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          3
        ],
        "color": "blue",
        "id": "bctech099-1"
      },
      {
        "code": "TC26CBMA15",
        "subject": "Chế biến món ăn Việt 1",
        "className": "T26CBMA1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "teal",
        "id": "bctech099-2"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-3"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech099-4"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          3
        ],
        "color": "blue",
        "id": "bctech099-5"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-6"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech099-7"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech099-8"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 2,
        "periods": [
          6,
          7
        ],
        "room": "DN",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech099-9"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA1",
        "dow": 2,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech099-10"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.101(CBTP)",
        "weeks": [
          3
        ],
        "color": "blue",
        "id": "bctech099-11"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech099-12"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech099-13"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech099-14"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          3
        ],
        "color": "blue",
        "id": "bctech099-15"
      },
      {
        "code": "TC26CBMA15",
        "subject": "Chế biến món ăn Việt 1",
        "className": "T26CBMA1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "teal",
        "id": "bctech099-16"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-17"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech099-18"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          3
        ],
        "color": "blue",
        "id": "bctech099-19"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-20"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "DN",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech099-21"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech099-22"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          3
        ],
        "color": "blue",
        "id": "bctech099-23"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-24"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech099-25"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "DN",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "violet",
        "id": "bctech099-26"
      },
      {
        "code": "CD25CBMA25",
        "subject": "Chế biến các món ăn chay",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          3
        ],
        "color": "blue",
        "id": "bctech099-27"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-28"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech099-29"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "DN",
        "weeks": [
          16
        ],
        "color": "violet",
        "id": "bctech099-30"
      },
      {
        "code": "CD25CBMA18",
        "subject": "Chế biến món ăn Việt 2",
        "className": "CD25CBMA",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "DN",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "violet",
        "id": "bctech099-31"
      },
      {
        "code": "CD26CBMA17",
        "subject": "Chế biến món ăn Việt 1",
        "className": "CD26CBMA",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "teal",
        "id": "bctech099-32"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2B.201(CBMA)",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-33"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech099-34"
      },
      {
        "code": "CD26CBMA17",
        "subject": "Chế biến món ăn Việt 1",
        "className": "CD26CBMA",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.101(CBMA)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "teal",
        "id": "bctech099-35"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.102(X.B)",
        "weeks": [
          1
        ],
        "color": "emerald",
        "id": "bctech099-36"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech099-37"
      },
      {
        "code": "CD26CBMA17",
        "subject": "Chế biến món ăn Việt 1",
        "className": "CD26CBMA",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "teal",
        "id": "bctech099-38"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech099-39"
      },
      {
        "code": "TC26CBMA15",
        "subject": "Chế biến món ăn Việt 1",
        "className": "T26CBMA1",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          13
        ],
        "color": "teal",
        "id": "bctech099-40"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-41"
      },
      {
        "code": "CD25CBMA22",
        "subject": "Chế biến món ăn á",
        "className": "CD25CBMA",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech099-42"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-43"
      },
      {
        "code": "TC25CBMA20",
        "subject": "Chế biến món ăn á",
        "className": "T25CBMA1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1B.102(CBMA)",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech099-44"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          1,
          2
        ],
        "color": "emerald",
        "id": "bctech099-45"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          2
        ],
        "color": "emerald",
        "id": "bctech099-46"
      },
      {
        "code": "CD24CBMA34",
        "subject": "Đồ án tốt nghiệp",
        "className": "CD24CBMA1",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          1
        ],
        "color": "emerald",
        "id": "bctech099-47"
      }
    ]
  },
  "BCTECH100": {
    "code": "BCTECH100",
    "name": "Trần Thị Hằng",
    "dept": "May và Thiết kế thời trang (MTT) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26CTCK09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "T26CTCK",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.302",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "color": "blue",
        "id": "bctech100-1"
      },
      {
        "code": "TC26CTCK09",
        "subject": "Kỹ thuật an toàn và bảo hộ lao động",
        "className": "T26CTCK",
        "dow": 2,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9
        ],
        "color": "blue",
        "id": "bctech100-2"
      },
      {
        "code": "CD26DKTD11",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CTCK2",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech100-3"
      },
      {
        "code": "CD26DKTD11",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26CTCK2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech100-4"
      }
    ]
  },
  "BCTECH102": {
    "code": "BCTECH102",
    "name": "Hoàng Trần Hồng Nhã",
    "dept": "May và Thiết kế thời trang (MTT) - Du lịch",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "T26TKDH",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.303",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech102-1"
      },
      {
        "code": "TC26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "T26TKDH",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.303",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech102-2"
      },
      {
        "code": "CD26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "CD26TKDH",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2B.401(TNVS)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech102-3"
      },
      {
        "code": "CD26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "CD26TKDH",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2B.401(TNVS)",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech102-4"
      },
      {
        "code": "TC26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "T26TKDH",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech102-5"
      },
      {
        "code": "TC26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "T26TKDH",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.303",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech102-6"
      },
      {
        "code": "CD26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "CD26TKDH",
        "dow": 6,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech102-7"
      },
      {
        "code": "CD26TKDH11",
        "subject": "Mỹ thuật căn bản",
        "className": "CD26TKDH",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.306",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech102-8"
      }
    ]
  },
  "BCTECH104": {
    "code": "BCTECH104",
    "name": "Nguyễn Thị Bảo Anh",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH11 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "emerald",
        "id": "bctech104-1"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH10 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "2A.304",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech104-2"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH13",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech104-3"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH13",
        "dow": 2,
        "periods": [
          6
        ],
        "room": "2A.301",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech104-4"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH14",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech104-5"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH14",
        "dow": 2,
        "periods": [
          9
        ],
        "room": "2A.302",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech104-6"
      },
      {
        "code": "T25VH04.2",
        "subject": "Vật lý..",
        "className": "T26VH15",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.305",
        "weeks": [
          17,
          18,
          19,
          20
        ],
        "color": "rose",
        "id": "bctech104-7"
      },
      {
        "code": "T25VH04.2",
        "subject": "Vật lý..",
        "className": "T26VH15",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "rose",
        "id": "bctech104-8"
      },
      {
        "code": "T25VH04.2",
        "subject": "Vật lý..",
        "className": "T26VH15",
        "dow": 3,
        "periods": [
          9
        ],
        "room": "2A.305",
        "weeks": [
          20
        ],
        "color": "rose",
        "id": "bctech104-9"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH05 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.211",
        "weeks": [
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech104-10"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH04",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech104-11"
      },
      {
        "code": "T25VH04.2",
        "subject": "Vật lý..",
        "className": "T26VH15",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.304",
        "weeks": [
          17,
          18,
          19
        ],
        "color": "rose",
        "id": "bctech104-12"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH02",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech104-13"
      },
      {
        "code": "T25VH04.2",
        "subject": "Vật lý..",
        "className": "T26VH15",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "2A.304",
        "weeks": [
          17,
          18,
          19
        ],
        "color": "rose",
        "id": "bctech104-14"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH10 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.304",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech104-15"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH10 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.301",
        "weeks": [
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech104-16"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH11 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech104-17"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH14",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech104-18"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH13",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech104-19"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH05 ...",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech104-20"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH05 ...",
        "dow": 7,
        "periods": [
          3,
          4,
          5
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech104-21"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH02",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech104-22"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH02",
        "dow": 7,
        "periods": [
          6
        ],
        "room": "1A.108",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech104-23"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH04",
        "dow": 7,
        "periods": [
          7
        ],
        "room": "1A.109",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech104-24"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH04",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech104-25"
      }
    ]
  },
  "BCTECH105": {
    "code": "BCTECH105",
    "name": "Nguyễn Văn Hậu",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25TKDH1",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.405",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech105-1"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNTT1",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.405",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech105-2"
      },
      {
        "code": "TC25CDT25",
        "subject": "Tiếng anh nâng cao",
        "className": "T25CDT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.405",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech105-3"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25TKDH1",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech105-4"
      },
      {
        "code": "TC25CDT25",
        "subject": "Tiếng anh nâng cao",
        "className": "T25CDT1 ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech105-5"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25DCN2",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.405",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech105-6"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNTT1",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech105-7"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25DCN2",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech105-8"
      }
    ]
  },
  "BCTECH106": {
    "code": "BCTECH106",
    "name": "Phạm T. T Bình",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN2 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech106-1"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CNOT1-LT ...",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech106-2"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN1-LT ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          18,
          19
        ],
        "color": "orange",
        "id": "bctech106-3"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN2 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          18,
          19
        ],
        "color": "orange",
        "id": "bctech106-4"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DKTD ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech106-5"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN1-LT ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech106-6"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN2 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech106-7"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CNOT1-LT ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech106-8"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DKTD ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech106-9"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DKTD ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech106-10"
      }
    ]
  },
  "BCTECH107": {
    "code": "BCTECH107",
    "name": "Lê Trung Châu",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26CNOT1-LT ...",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          11,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech107-1"
      },
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26CNOT1-LT ...",
        "dow": 2,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.G.MEET",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech107-2"
      },
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26CGKL-LT ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          13
        ],
        "color": "blue",
        "id": "bctech107-3"
      },
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26CGKL-LT ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.G.MEET",
        "weeks": [
          14
        ],
        "color": "blue",
        "id": "bctech107-4"
      },
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26KTML1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          16,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech107-5"
      },
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26CNOT3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          5,
          6,
          7
        ],
        "color": "blue",
        "id": "bctech107-6"
      }
    ]
  },
  "BCTECH108": {
    "code": "BCTECH108",
    "name": "Ngô Văn Kiếp",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DKTD",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.209",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-1"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DKTD",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-2"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26KTML ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1C.202",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-3"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26KTML ...",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-4"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26HAN ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.401(HT)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-5"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26HAN ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-6"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CTCK1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2.HTC2",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-7"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CTCK1 ...",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech108-8"
      }
    ]
  },
  "BCTECH109": {
    "code": "BCTECH109",
    "name": "Trương Lệ Minh",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CNOT1 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.210",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech109-1"
      },
      {
        "code": "CD26ANH10",
        "subject": "Nghe – Nói 1 (Listening-Speaking 1)",
        "className": "CD26ANH",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.201",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "teal",
        "id": "bctech109-2"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CNOT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.210",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech109-3"
      },
      {
        "code": "CD26ANH10",
        "subject": "Nghe – Nói 1 (Listening-Speaking 1)",
        "className": "CD26ANH",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.201",
        "weeks": [
          14
        ],
        "color": "teal",
        "id": "bctech109-4"
      },
      {
        "code": "CD26ANH14",
        "subject": "Viết 1 (Writing 1)",
        "className": "CD26ANH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech109-5"
      },
      {
        "code": "CD26ANH14",
        "subject": "Viết 1 (Writing 1)",
        "className": "CD26ANH",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.203",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech109-6"
      },
      {
        "code": "CD25LGT08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25LOG ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.303",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech109-7"
      },
      {
        "code": "CD25LGT08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25LOG ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.303",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech109-8"
      },
      {
        "code": "CD25LGT08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25LOG ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech109-9"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25LOG ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech109-10"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25LOG ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech109-11"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CNOT1 ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech109-12"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25LOG ...",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech109-13"
      }
    ]
  },
  "BCTECH110": {
    "code": "BCTECH110",
    "name": "Ngô Thị Nhung",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNTT2 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.205",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech110-1"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN3",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.305",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech110-2"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNTT2 ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "color": "orange",
        "id": "bctech110-3"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN3",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.201",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech110-4"
      },
      {
        "code": "TC25CNTT08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25CNTT2 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.303",
        "weeks": [
          4,
          5,
          6,
          7,
          8
        ],
        "color": "orange",
        "id": "bctech110-5"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML3",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.204",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech110-6"
      },
      {
        "code": "TC25CNTT08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25CNTT2 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.303",
        "weeks": [
          9
        ],
        "color": "orange",
        "id": "bctech110-7"
      },
      {
        "code": "TC25CNTT08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25CNTT2 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          9
        ],
        "color": "orange",
        "id": "bctech110-8"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25KTML3",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech110-9"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML3",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.203",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech110-10"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML3",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech110-11"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN3",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech110-12"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25KTML3",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "color": "orange",
        "id": "bctech110-13"
      }
    ]
  },
  "BCTECH111": {
    "code": "BCTECH111",
    "name": "Nguyễn Văn Phước",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26KTML3 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2.STRG",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech111-1"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26CTCK ...",
        "dow": 4,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2.STRG",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech111-2"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26CNOT3",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2.STRG",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech111-3"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26HAN2 ...",
        "dow": 6,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2.STRG",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech111-4"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26DCN3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2.STRG",
        "weeks": [
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech111-5"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26CNTT2 ...",
        "dow": 7,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2.STRG",
        "weeks": [
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech111-6"
      }
    ]
  },
  "BCTECH112": {
    "code": "BCTECH112",
    "name": "Trần Thị Kim Thảo",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26ANH08",
        "subject": "Ngữ âm thực hành (*) (Pronunciation)",
        "className": "CD26ANH",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.303",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "rose",
        "id": "bctech112-1"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25HAN1",
        "dow": 2,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech112-2"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.209",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech112-3"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CGKL",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1B.203",
        "weeks": [
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech112-4"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CGKL",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.208",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech112-5"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CGKL",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech112-6"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25HAN1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.209",
        "weeks": [
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech112-7"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25HAN1",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.209",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech112-8"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25HAN1",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech112-9"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CGKL",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.208",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech112-10"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CTCK1 ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech112-11"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25HAN1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.208",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech112-12"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.211",
        "weeks": [
          6,
          7,
          8
        ],
        "color": "orange",
        "id": "bctech112-13"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CTCK1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.401(HT)",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech112-14"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN1 ...",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech112-15"
      }
    ]
  },
  "BCTECH113": {
    "code": "BCTECH113",
    "name": "Nguyễn Xuân Thủy",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26CGKL1 ...",
        "dow": 5,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1.STRG",
        "weeks": [
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech113-1"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26DCN2 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1.STRG",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech113-2"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26CNOT1 ...",
        "dow": 6,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1.STRG",
        "weeks": [
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech113-3"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26DCN1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1.STRG",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech113-4"
      },
      {
        "code": "TC26MC06",
        "subject": "Giáo dục thể chất",
        "className": "T26CNTT1 ...",
        "dow": 7,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1.STRG",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech113-5"
      }
    ]
  },
  "BCTECH114": {
    "code": "BCTECH114",
    "name": "Nguyễn T.Hồng Vũ",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26CNOT2 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech114-1"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN3 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech114-2"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN3 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech114-3"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26CDT2 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech114-4"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CDT-LT ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech114-5"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26CDT2 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech114-6"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CDT-LT ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech114-7"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26CNOT2 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech114-8"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26CDT2 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          16,
          18
        ],
        "color": "orange",
        "id": "bctech114-9"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CBMA-LT ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech114-10"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CDT-LT ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech114-11"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26CNOT2 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          18,
          19
        ],
        "color": "orange",
        "id": "bctech114-12"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CBMA-LT ...",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech114-13"
      },
      {
        "code": "CD26MC03",
        "subject": "Giáo dục chính trị",
        "className": "CD26DCN3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech114-14"
      },
      {
        "code": "CDLTMH01",
        "subject": "Giáo dục chính trị",
        "className": "CD26CBMA-LT ...",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "orange",
        "id": "bctech114-15"
      }
    ]
  },
  "BCTECH115": {
    "code": "BCTECH115",
    "name": "Trần Quốc Tuấn",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26CDT-LT ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          11,
          13,
          14
        ],
        "color": "blue",
        "id": "bctech115-1"
      },
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26CDT-LT ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.G.MEET",
        "weeks": [
          15
        ],
        "color": "blue",
        "id": "bctech115-2"
      },
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26HAN2 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech115-3"
      },
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26DCN1-LT ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          13
        ],
        "color": "blue",
        "id": "bctech115-4"
      },
      {
        "code": "CDLTMH02",
        "subject": "Pháp luật",
        "className": "CD26DCN1-LT ...",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.G.MEET",
        "weeks": [
          14
        ],
        "color": "blue",
        "id": "bctech115-5"
      },
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26HAN2 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          18,
          19
        ],
        "color": "blue",
        "id": "bctech115-6"
      },
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26DCN3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          5,
          6,
          7
        ],
        "color": "blue",
        "id": "bctech115-7"
      }
    ]
  },
  "BCTECH116": {
    "code": "BCTECH116",
    "name": "Lê Thị Thúy Hằng",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25HAN2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.306",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech116-1"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CTCK1 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.203",
        "weeks": [
          17,
          18
        ],
        "color": "orange",
        "id": "bctech116-2"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26DCN1-LT ...",
        "dow": 2,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech116-3"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26DCN1-LT ...",
        "dow": 2,
        "periods": [
          11,
          12
        ],
        "room": "P.G.MEET",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech116-4"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25HAN2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.304",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech116-5"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25HAN2",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.304",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech116-6"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25HAN2",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech116-7"
      },
      {
        "code": "TC25CBMA08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CBMA2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2A.303",
        "weeks": [
          9,
          10,
          11,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech116-8"
      },
      {
        "code": "TC25CBMA08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CBMA2",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.303",
        "weeks": [
          15
        ],
        "color": "orange",
        "id": "bctech116-9"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CDT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.303",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech116-10"
      },
      {
        "code": "TC25CBMA08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CBMA2",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          15
        ],
        "color": "orange",
        "id": "bctech116-11"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CTCK1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech116-12"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CBMA2",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.302",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech116-13"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CDT2",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.302",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech116-14"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CBMA2",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech116-15"
      },
      {
        "code": "CD26ANH09",
        "subject": "Ngữ pháp 1 (Grammar 1)",
        "className": "CD26ANH",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.203",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "orange",
        "id": "bctech116-16"
      },
      {
        "code": "CD26ANH09",
        "subject": "Ngữ pháp 1 (Grammar 1)",
        "className": "CD26ANH",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          14
        ],
        "color": "orange",
        "id": "bctech116-17"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25HAN2",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech116-18"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CDT2",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech116-19"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CTCK1 ...",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech116-20"
      }
    ]
  },
  "BCTECH118": {
    "code": "BCTECH118",
    "name": "Nguyễn Thị Lan Anh",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CBMA1",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.209",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech118-1"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN2 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.408",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech118-2"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN2 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.108",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech118-3"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25DCN1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.208",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech118-4"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25DCN1",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.208",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech118-5"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26CNOT1-LT ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech118-6"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26CNOT1-LT ...",
        "dow": 3,
        "periods": [
          11,
          12
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech118-7"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25DCN1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.208",
        "weeks": [
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech118-8"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25DCN1",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.208",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech118-9"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25DCN1",
        "dow": 4,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech118-10"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25KTML1",
        "dow": 4,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech118-11"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25KTML1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech118-12"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML1",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.109",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech118-13"
      },
      {
        "code": "TC25CBMA08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CBMA1",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.107",
        "weeks": [
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech118-14"
      },
      {
        "code": "TC25CBMA08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CBMA1",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.107",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech118-15"
      },
      {
        "code": "TC25CBMA08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CBMA1",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech118-16"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.209",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech118-17"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT3 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech118-18"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CGKL1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "orange",
        "id": "bctech118-19"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML1",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech118-20"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT3 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech118-21"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CGKL1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          6
        ],
        "color": "orange",
        "id": "bctech118-22"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT3 ...",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech118-23"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CGKL1 ...",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          6
        ],
        "color": "orange",
        "id": "bctech118-24"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CBMA1",
        "dow": 6,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "orange",
        "id": "bctech118-25"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25DCN1",
        "dow": 7,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech118-26"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML1",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech118-27"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML1",
        "dow": 8,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech118-28"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25DCN2 ...",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech118-29"
      }
    ]
  },
  "BCTECH119": {
    "code": "BCTECH119",
    "name": "Nguyễn Thị Lan",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech119-1"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.208",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "orange",
        "id": "bctech119-2"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML2",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.208",
        "weeks": [
          6
        ],
        "color": "orange",
        "id": "bctech119-3"
      },
      {
        "code": "TC25KTML08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25KTML2",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          6
        ],
        "color": "orange",
        "id": "bctech119-4"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech119-5"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech119-6"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT2",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech119-7"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNOT2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.405",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech119-8"
      },
      {
        "code": "TC25CDT08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CDT1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.209",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech119-9"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25KTML2",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.110",
        "weeks": [
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech119-10"
      },
      {
        "code": "TC25CDT08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CDT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.108",
        "weeks": [
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech119-11"
      },
      {
        "code": "TC25CDT08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CDT1 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.108",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech119-12"
      },
      {
        "code": "TC25CDT08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CDT1 ...",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech119-13"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25KTML2",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech119-14"
      },
      {
        "code": "TC25TKDH08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25TKDH1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1A.211",
        "weeks": [
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech119-15"
      },
      {
        "code": "TC25TKDH08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25TKDH1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.211",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech119-16"
      },
      {
        "code": "TC25TKDH08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25TKDH1 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech119-17"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25KTML2",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.110",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech119-18"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26HAN-LT ...",
        "dow": 6,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech119-19"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26HAN-LT ...",
        "dow": 7,
        "periods": [
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          20
        ],
        "color": "orange",
        "id": "bctech119-20"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNOT2",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech119-21"
      }
    ]
  },
  "BCTECH177": {
    "code": "BCTECH177",
    "name": "Lê Thị Thu Thúy",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26CNOT1 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "blue",
        "id": "bctech177-1"
      },
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26CNOT1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          18,
          19
        ],
        "color": "blue",
        "id": "bctech177-2"
      },
      {
        "code": "TC26MC04",
        "subject": "Pháp luật",
        "className": "T26DCN1 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          16,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech177-3"
      }
    ]
  },
  "BCTECH181": {
    "code": "BCTECH181",
    "name": "Vòng Quốc Bảo",
    "dept": "Môn chung (MCH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CDT1 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.401(HT)",
        "weeks": [
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech181-1"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CDT1 ...",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech181-2"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN1 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1C.202",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech181-3"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN1 ...",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech181-4"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN1 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1C.202",
        "weeks": [
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech181-5"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN1 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech181-6"
      },
      {
        "code": "TC26KTML12",
        "subject": "Cơ sở kỹ thuật điện",
        "className": "T26KTML3 ...",
        "dow": 6,
        "periods": [
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "rose",
        "id": "bctech181-7"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CDT1 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.401(HT)",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech181-8"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CDT1 ...",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech181-9"
      },
      {
        "code": "TC26KTML12",
        "subject": "Cơ sở kỹ thuật điện",
        "className": "T26KTML3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.302",
        "weeks": [
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "rose",
        "id": "bctech181-10"
      },
      {
        "code": "TC26KTML12",
        "subject": "Cơ sở kỹ thuật điện",
        "className": "T26KTML3 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.302",
        "weeks": [
          16
        ],
        "color": "rose",
        "id": "bctech181-11"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26ANH ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.401(HT)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech181-12"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26ANH ...",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech181-13"
      }
    ]
  },
  "BCTECH122": {
    "code": "BCTECH122",
    "name": "Nguyễn Thị Hồng Ân",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH10 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.304",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech122-1"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH10 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.301",
        "weeks": [
          11,
          13
        ],
        "color": "teal",
        "id": "bctech122-2"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH11 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech122-3"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH14",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech122-4"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH13",
        "dow": 2,
        "periods": [
          7
        ],
        "room": "2A.301",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech122-5"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH14",
        "dow": 2,
        "periods": [
          8
        ],
        "room": "2A.302",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech122-6"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH13",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech122-7"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH10",
        "dow": 3,
        "periods": [
          6
        ],
        "room": "2A.202",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech122-8"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH10",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech122-9"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH09",
        "dow": 3,
        "periods": [
          7
        ],
        "room": "2A.201",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech122-10"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH09",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech122-11"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH09 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14
        ],
        "color": "teal",
        "id": "bctech122-12"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH11 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "teal",
        "id": "bctech122-13"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH10 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "2A.304",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech122-14"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH13",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech122-15"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH14",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech122-16"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH13 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.205",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech122-17"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH13 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.304",
        "weeks": [
          12,
          13
        ],
        "color": "teal",
        "id": "bctech122-18"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH12 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech122-19"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH09",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech122-20"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH10",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech122-21"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH12 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "teal",
        "id": "bctech122-22"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH13 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "2A.205",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech122-23"
      }
    ]
  },
  "BCTECH125": {
    "code": "BCTECH125",
    "name": "Nguyễn Thị ái Nhi",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNOT4",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech125-1"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CTCK2 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech125-2"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25TKDH",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.304",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech125-3"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26CDT-LT ...",
        "dow": 3,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.G.MEET",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech125-4"
      },
      {
        "code": "CDLTMH06",
        "subject": "Tiếng anh",
        "className": "CD26CDT-LT ...",
        "dow": 3,
        "periods": [
          11,
          12
        ],
        "room": "P.G.MEET",
        "weeks": [
          19
        ],
        "color": "orange",
        "id": "bctech125-5"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT4",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.302",
        "weeks": [
          1,
          2,
          3,
          4,
          5
        ],
        "color": "orange",
        "id": "bctech125-6"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT4",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.302",
        "weeks": [
          6
        ],
        "color": "orange",
        "id": "bctech125-7"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT4",
        "dow": 4,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          6
        ],
        "color": "orange",
        "id": "bctech125-8"
      },
      {
        "code": "CD26ANH12",
        "subject": "Đọc 1 (Reading 1) (*)",
        "className": "CD26ANH",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.303",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "rose",
        "id": "bctech125-9"
      },
      {
        "code": "CD26ANH12",
        "subject": "Đọc 1 (Reading 1) (*)",
        "className": "CD26ANH",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2A.303",
        "weeks": [
          19
        ],
        "color": "rose",
        "id": "bctech125-10"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNOT4",
        "dow": 5,
        "periods": [
          11,
          12,
          13
        ],
        "room": "P.ONLINE",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "orange",
        "id": "bctech125-11"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25TKDH",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.204",
        "weeks": [
          15,
          16,
          18
        ],
        "color": "orange",
        "id": "bctech125-12"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CTCK2 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          6,
          7,
          8,
          9,
          10
        ],
        "color": "orange",
        "id": "bctech125-13"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CTCK2 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.201",
        "weeks": [
          12
        ],
        "color": "orange",
        "id": "bctech125-14"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CTCK2 ...",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "orange",
        "id": "bctech125-15"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CTCK2 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech125-16"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25TKDH",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech125-17"
      }
    ]
  },
  "BCTECH126": {
    "code": "BCTECH126",
    "name": "Nguyễn Thị Phương Thảo",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CDT08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CDT2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.301",
        "weeks": [
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech126-1"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CNOT3 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.302",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech126-2"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CNOT3 ...",
        "dow": 4,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "P.ONLINE",
        "weeks": [
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech126-3"
      },
      {
        "code": "TC25CDT25",
        "subject": "Tiếng anh nâng cao",
        "className": "T25CDT2 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech126-4"
      },
      {
        "code": "TC25CDT08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CDT2",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.204",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech126-5"
      },
      {
        "code": "TC25CDT08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CDT2",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech126-6"
      },
      {
        "code": "CD25MC01",
        "subject": "Tiếng Anh",
        "className": "CD25CNOT3 ...",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.204",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech126-7"
      },
      {
        "code": "TC25CDT25",
        "subject": "Tiếng anh nâng cao",
        "className": "T25CDT2 ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech126-8"
      }
    ]
  },
  "BCTECH127": {
    "code": "BCTECH127",
    "name": "Nguyễn Hải Yến",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH04 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech127-1"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH07",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.109",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-2"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH03 ...",
        "dow": 2,
        "periods": [
          3,
          4,
          5
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech127-3"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH03 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "1A.110",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech127-4"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH04",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-5"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH02",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-6"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH03 ...",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech127-7"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH04 ...",
        "dow": 3,
        "periods": [
          3,
          4,
          5
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech127-8"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH04 ...",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "1A.109",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech127-9"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH02",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-10"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH04",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-11"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH07 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech127-12"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH07 ...",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "1A.108",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech127-13"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH08",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-14"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH06 ...",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech127-15"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH06 ...",
        "dow": 4,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech127-16"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH02",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.108",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-17"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH06 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech127-18"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH06 ...",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "1A.107",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech127-19"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH04",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.109",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-20"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH07 ...",
        "dow": 5,
        "periods": [
          3,
          4
        ],
        "room": "1A.108",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech127-21"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH07 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech127-22"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH07",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-23"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH08",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-24"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH08",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.109",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech127-25"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH08",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-26"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH07",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech127-27"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH08 ...",
        "dow": 7,
        "periods": [
          1,
          2
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "teal",
        "id": "bctech127-28"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH02",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-29"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH08 ...",
        "dow": 7,
        "periods": [
          3,
          4,
          5
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "teal",
        "id": "bctech127-30"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH02",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-31"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH04",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-32"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH07",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "1A.109",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech127-33"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH04",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech127-34"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH08 ...",
        "dow": 8,
        "periods": [
          1
        ],
        "room": "2A.202",
        "weeks": [
          12
        ],
        "color": "teal",
        "id": "bctech127-35"
      }
    ]
  },
  "BCTECH128": {
    "code": "BCTECH128",
    "name": "Trần Võ Văn Đạt",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH13",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.301",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech128-1"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH12 ...",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech128-2"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH13 ...",
        "dow": 3,
        "periods": [
          3,
          4,
          5
        ],
        "room": "2A.205",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech128-3"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH13 ...",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "2A.205",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech128-4"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH10 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech128-5"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH10 ...",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "2A.301",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech128-6"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH14",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.302",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech128-7"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH11 ...",
        "dow": 3,
        "periods": [
          8,
          9
        ],
        "room": "2A.204",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech128-8"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH11 ...",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech128-9"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH13 ...",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "2A.303",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech128-10"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH12 ...",
        "dow": 4,
        "periods": [
          3,
          4,
          5
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech128-11"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH12 ...",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "2A.301",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech128-12"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH11 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech128-13"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH11 ...",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2A.204",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech128-14"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH10 ...",
        "dow": 4,
        "periods": [
          8,
          9
        ],
        "room": "2A.301",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech128-15"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH10 ...",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech128-16"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH14",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.302",
        "weeks": [
          19,
          20
        ],
        "color": "teal",
        "id": "bctech128-17"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH13",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.301",
        "weeks": [
          19,
          20
        ],
        "color": "teal",
        "id": "bctech128-18"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH13",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech128-19"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH14",
        "dow": 6,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech128-20"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH14",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech128-21"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH13",
        "dow": 7,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech128-22"
      }
    ]
  },
  "BCTECH129": {
    "code": "BCTECH129",
    "name": "Bùi Quang Đạt",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH02 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "emerald",
        "id": "bctech129-1"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH01 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech129-2"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH05",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech129-3"
      },
      {
        "code": "T25VH04.1",
        "subject": "Vật lý.",
        "className": "T26VH07",
        "dow": 2,
        "periods": [
          7
        ],
        "room": "1A.407",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech129-4"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH06",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech129-5"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH01 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "emerald",
        "id": "bctech129-6"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH02 ...",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech129-7"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH06",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech129-8"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH06",
        "dow": 3,
        "periods": [
          6
        ],
        "room": "1A.210",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech129-9"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH05",
        "dow": 3,
        "periods": [
          7
        ],
        "room": "1A.211",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech129-10"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH05",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech129-11"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH03",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech129-12"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH03",
        "dow": 4,
        "periods": [
          6
        ],
        "room": "1A.110",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech129-13"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH01",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech129-14"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH03 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech129-15"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH01",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.110",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech129-16"
      },
      {
        "code": "T25VH04.1",
        "subject": "Vật lý.",
        "className": "T26VH07",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech129-17"
      },
      {
        "code": "T25VH04.1",
        "subject": "Vật lý.",
        "className": "T26VH07",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech129-18"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH04 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech129-19"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH03 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech129-20"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH01",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech129-21"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH03",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech129-22"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH04 ...",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "1A.109",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech129-23"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH04 ...",
        "dow": 8,
        "periods": [
          3,
          4,
          5
        ],
        "room": "1A.109",
        "weeks": [
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech129-24"
      }
    ]
  },
  "BCTECH130": {
    "code": "BCTECH130",
    "name": "Phạm Thị Phương Thanh",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25DCN3 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.304",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech130-1"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT5",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          13,
          14,
          15,
          16,
          17
        ],
        "color": "orange",
        "id": "bctech130-2"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT5",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.201",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech130-3"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25CNOT5",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech130-4"
      },
      {
        "code": "TC25CBTP08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.305",
        "weeks": [
          10,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech130-5"
      },
      {
        "code": "TC25CBTP08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.305",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech130-6"
      },
      {
        "code": "TC25CBTP08",
        "subject": "Tiếng Anh chuyên ngành",
        "className": "T25CBTP",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          16
        ],
        "color": "orange",
        "id": "bctech130-7"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNOT5",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.306",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech130-8"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25DCN3 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "2A.201",
        "weeks": [
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech130-9"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25DCN3 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.201",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech130-10"
      },
      {
        "code": "TC25DCN08",
        "subject": "Tiếng anh chuyên ngành",
        "className": "T25DCN3 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "orange",
        "id": "bctech130-11"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25DCN3 ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3
        ],
        "room": "P.ONLINE",
        "weeks": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "orange",
        "id": "bctech130-12"
      },
      {
        "code": "TC25CBTP24",
        "subject": "Tiếng Anh nâng cao",
        "className": "T25CNOT5",
        "dow": 8,
        "periods": [
          6,
          7,
          8
        ],
        "room": "P.ONLINE",
        "weeks": [
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "orange",
        "id": "bctech130-13"
      }
    ]
  },
  "BCTECH131": {
    "code": "BCTECH131",
    "name": "Hồ Ngọc Lệ Thanh",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH05.1",
        "subject": "Hóa học.",
        "className": "T26VH16",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.304",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech131-1"
      },
      {
        "code": "T26VH05",
        "subject": "Hóa học",
        "className": "T26VH08",
        "dow": 2,
        "periods": [
          6
        ],
        "room": "1A.406",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech131-2"
      },
      {
        "code": "T25VH05.1",
        "subject": "Hóa học.",
        "className": "T26VH16",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.304",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech131-3"
      },
      {
        "code": "T26VH05",
        "subject": "Hóa học",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.306",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech131-4"
      },
      {
        "code": "T26VH05",
        "subject": "Hóa học",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          8
        ],
        "room": "2A.202",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech131-5"
      },
      {
        "code": "T25VH05.1",
        "subject": "Hóa học.",
        "className": "T26VH16",
        "dow": 3,
        "periods": [
          9
        ],
        "room": "2A.201",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech131-6"
      },
      {
        "code": "T26VH05",
        "subject": "Hóa học",
        "className": "T26VH08",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech131-7"
      },
      {
        "code": "T26VH05",
        "subject": "Hóa học",
        "className": "T26VH08",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech131-8"
      },
      {
        "code": "T26VH05",
        "subject": "Hóa học",
        "className": "T26VH17",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "2A.303",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech131-9"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH12 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "emerald",
        "id": "bctech131-10"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH13 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "2A.205",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech131-11"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH13 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "2A.304",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech131-12"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH13 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.205",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech131-13"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH12 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech131-14"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH13 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.202",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech131-15"
      }
    ]
  },
  "BCTECH132": {
    "code": "BCTECH132",
    "name": "Võ Thị Thu Thảo",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH12",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-1"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH11",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-2"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH09",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-3"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH09",
        "dow": 3,
        "periods": [
          6
        ],
        "room": "2A.201",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech132-4"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH10",
        "dow": 3,
        "periods": [
          7
        ],
        "room": "2A.202",
        "weeks": [
          17
        ],
        "color": "emerald",
        "id": "bctech132-5"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH10",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-6"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH08 ...",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2A.201",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "color": "emerald",
        "id": "bctech132-7"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH08 ...",
        "dow": 4,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "color": "emerald",
        "id": "bctech132-8"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH11",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-9"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH12",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-10"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH10",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-11"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH09",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech132-12"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH09 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.201",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "emerald",
        "id": "bctech132-13"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH12",
        "dow": 7,
        "periods": [
          9
        ],
        "room": "2A.205",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech132-14"
      },
      {
        "code": "T26VH04",
        "subject": "Vật lý",
        "className": "T26VH11",
        "dow": 7,
        "periods": [
          10
        ],
        "room": "2A.203",
        "weeks": [
          16
        ],
        "color": "emerald",
        "id": "bctech132-15"
      },
      {
        "code": "T25VH04",
        "subject": "Vật lý",
        "className": "T25VH08 ...",
        "dow": 8,
        "periods": [
          2
        ],
        "room": "2A.202",
        "weeks": [
          12
        ],
        "color": "emerald",
        "id": "bctech132-16"
      }
    ]
  },
  "BCTECH133": {
    "code": "BCTECH133",
    "name": "Dương Tiến Thảo",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH06 ...",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "emerald",
        "id": "bctech133-1"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH07 ...",
        "dow": 6,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech133-2"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH07 ...",
        "dow": 6,
        "periods": [
          8,
          9
        ],
        "room": "1A.108",
        "weeks": [
          12,
          13,
          14
        ],
        "color": "emerald",
        "id": "bctech133-3"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH06 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech133-4"
      },
      {
        "code": "T25VH05",
        "subject": "Hóa học",
        "className": "T25VH07 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "emerald",
        "id": "bctech133-5"
      }
    ]
  },
  "BCTECH136": {
    "code": "BCTECH136",
    "name": "Nguyễn Thị Yến",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH09 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-1"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH09 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "2A.202",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-2"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH08 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "2A.201",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-3"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH08 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "2A.201",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-4"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH09",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech136-5"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH10",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech136-6"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH13 ...",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "2A.205",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech136-7"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH12 ...",
        "dow": 3,
        "periods": [
          3,
          4,
          5
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-8"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH12 ...",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "2A.301",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-9"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH11 ...",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-10"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH11 ...",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "2A.204",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-11"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH10",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech136-12"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH10 ...",
        "dow": 3,
        "periods": [
          8,
          9
        ],
        "room": "2A.301",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-13"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH10 ...",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-14"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH12 ...",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "violet",
        "id": "bctech136-15"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH13 ...",
        "dow": 4,
        "periods": [
          3,
          4,
          5
        ],
        "room": "2A.303",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-16"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH13 ...",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "2A.303",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-17"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH10 ...",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.301",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-18"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH10 ...",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "2A.301",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-19"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH09",
        "dow": 4,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "2A.201",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech136-20"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH11 ...",
        "dow": 4,
        "periods": [
          8,
          9
        ],
        "room": "2A.204",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-21"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH11 ...",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "2A.204",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-22"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH08 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.201",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-23"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH08 ...",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "2A.201",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-24"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH09 ...",
        "dow": 5,
        "periods": [
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech136-25"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH09 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech136-26"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH10",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech136-27"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH09",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech136-28"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH09",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.201",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech136-29"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH10",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech136-30"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH10",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech136-31"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH09",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech136-32"
      }
    ]
  },
  "BCTECH137": {
    "code": "BCTECH137",
    "name": "Trần Minh Quân",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH05",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.211",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech137-1"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH06",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.210",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech137-2"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH06",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech137-3"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH05",
        "dow": 4,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech137-4"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH05",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech137-5"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH06",
        "dow": 5,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech137-6"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH06",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.210",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech137-7"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH05",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.211",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech137-8"
      }
    ]
  },
  "BCTECH140": {
    "code": "BCTECH140",
    "name": "Huỳnh Trí Dũng",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH03 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech140-1"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH01 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "1A.107",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech140-2"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH01",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-3"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH04 ...",
        "dow": 2,
        "periods": [
          3,
          4,
          5
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech140-4"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH02 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "1A.108",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech140-5"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH04 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "1A.109",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech140-6"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH01",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech140-7"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH03",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech140-8"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH04 ...",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech140-9"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH01 ...",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1A.107",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech140-10"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH03",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.110",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-11"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH03 ...",
        "dow": 3,
        "periods": [
          3,
          4,
          5
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech140-12"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH02 ...",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "1A.108",
        "weeks": [
          19
        ],
        "color": "teal",
        "id": "bctech140-13"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH03 ...",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "1A.110",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech140-14"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH03",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech140-15"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH01",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech140-16"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH07",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "teal",
        "id": "bctech140-17"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH07",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech140-18"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH08",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-19"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH08",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech140-20"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH01 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech140-21"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH01",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-22"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH02 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech140-23"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH01",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-24"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH08",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech140-25"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH02 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.407",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech140-26"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH03",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.110",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-27"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH01 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.406",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech140-28"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH03",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.110",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-29"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH08",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "1A.108",
        "weeks": [
          18,
          19
        ],
        "color": "teal",
        "id": "bctech140-30"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH07",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.109",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech140-31"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH07",
        "dow": 7,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          18,
          19
        ],
        "color": "teal",
        "id": "bctech140-32"
      }
    ]
  },
  "BCTECH143": {
    "code": "BCTECH143",
    "name": "Trần Thị Mỹ Hương",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH05 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "1A.211",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech143-1"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH05 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech143-2"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH02",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech143-3"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH04",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech143-4"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH05 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech143-5"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH05 ...",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1A.211",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech143-6"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH04",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech143-7"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH02",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech143-8"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH06 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech143-9"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH06 ...",
        "dow": 4,
        "periods": [
          1,
          2
        ],
        "room": "1A.107",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech143-10"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH07 ...",
        "dow": 4,
        "periods": [
          3,
          4
        ],
        "room": "1A.108",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech143-11"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH07 ...",
        "dow": 4,
        "periods": [
          4,
          5
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech143-12"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH04",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech143-13"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH04",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech143-14"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH07 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech143-15"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH07 ...",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "1A.108",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech143-16"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH06 ...",
        "dow": 5,
        "periods": [
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech143-17"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH06 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech143-18"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH02",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.108",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech143-19"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH04",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.109",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech143-20"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH02",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.108",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech143-21"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH02",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "1A.108",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech143-22"
      }
    ]
  },
  "BCTECH144": {
    "code": "BCTECH144",
    "name": "Lê Văn Thái",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH15",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-1"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH16",
        "dow": 3,
        "periods": [
          8
        ],
        "room": "2A.201",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech144-2"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.306",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-3"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          9
        ],
        "room": "2A.202",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech144-4"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH17",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.306",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-5"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH15",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "2A.304",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-6"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH12",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-7"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH12",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "2A.205",
        "weeks": [
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech144-8"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH12",
        "dow": 5,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2A.205",
        "weeks": [
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech144-9"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH11",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-10"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH16",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-11"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH16",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-12"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH11",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech144-13"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH12",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "2A.205",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech144-14"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH12",
        "dow": 7,
        "periods": [
          8
        ],
        "room": "2A.205",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech144-15"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH11",
        "dow": 7,
        "periods": [
          9
        ],
        "room": "2A.203",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech144-16"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH15",
        "dow": 7,
        "periods": [
          10
        ],
        "room": "2A.304",
        "weeks": [
          16
        ],
        "color": "teal",
        "id": "bctech144-17"
      }
    ]
  },
  "BCTECH180": {
    "code": "BCTECH180",
    "name": "Nguyễn Quang Cường",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH07",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-1"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH07",
        "dow": 2,
        "periods": [
          6
        ],
        "room": "1A.407",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech180-2"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH08",
        "dow": 2,
        "periods": [
          7
        ],
        "room": "1A.406",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech180-3"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH08",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-4"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH08",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.406",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-5"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH07",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "1A.407",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-6"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH02",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-7"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH02",
        "dow": 4,
        "periods": [
          6
        ],
        "room": "1A.108",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech180-8"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH04",
        "dow": 4,
        "periods": [
          7
        ],
        "room": "1A.109",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech180-9"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH04",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-10"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH04",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-11"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH02",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "1A.108",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech180-12"
      }
    ]
  },
  "BCTECH185": {
    "code": "BCTECH185",
    "name": "Trần Thị Thu Hiền",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH08 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.201",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech185-1"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH08 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "2A.201",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech185-2"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH16",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.305",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech185-3"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH09 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech185-4"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH09 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech185-5"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH15",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech185-6"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH17",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.306",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech185-7"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech185-8"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.306",
        "weeks": [
          18,
          19
        ],
        "color": "teal",
        "id": "bctech185-9"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          6,
          7
        ],
        "room": "2A.306",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech185-10"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH15",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.305",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech185-11"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH16",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech185-12"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH09 ...",
        "dow": 5,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.202",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech185-13"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH09 ...",
        "dow": 5,
        "periods": [
          1,
          2
        ],
        "room": "2A.202",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech185-14"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH08 ...",
        "dow": 5,
        "periods": [
          3,
          4
        ],
        "room": "2A.201",
        "weeks": [
          18
        ],
        "color": "teal",
        "id": "bctech185-15"
      },
      {
        "code": "T25VH01",
        "subject": "Toán",
        "className": "T25VH08 ...",
        "dow": 5,
        "periods": [
          4,
          5
        ],
        "room": "2A.201",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "teal",
        "id": "bctech185-16"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH16",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech185-17"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH15",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.304",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech185-18"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH17",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.304",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech185-19"
      }
    ]
  },
  "BCTECH191": {
    "code": "BCTECH191",
    "name": "Lê Đoàn Hoàng Anh",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH01 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "color": "teal",
        "id": "bctech191-1"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH02 ...",
        "dow": 2,
        "periods": [
          4,
          5
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech191-2"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH06",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-3"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH05",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-4"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH02 ...",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13
        ],
        "color": "teal",
        "id": "bctech191-5"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH01 ...",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech191-6"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH05",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-7"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH05",
        "dow": 3,
        "periods": [
          6
        ],
        "room": "1A.211",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech191-8"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH06",
        "dow": 3,
        "periods": [
          7
        ],
        "room": "1A.210",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech191-9"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH06",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-10"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH05 ...",
        "dow": 4,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech191-11"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH05 ...",
        "dow": 4,
        "periods": [
          4,
          5
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech191-12"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH01",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-13"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH03",
        "dow": 4,
        "periods": [
          7
        ],
        "room": "1A.110",
        "weeks": [
          17
        ],
        "color": "teal",
        "id": "bctech191-14"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH03",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-15"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH04 ...",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.109",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "teal",
        "id": "bctech191-16"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH03 ...",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13
        ],
        "color": "teal",
        "id": "bctech191-17"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH07 ...",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14
        ],
        "color": "teal",
        "id": "bctech191-18"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH06 ...",
        "dow": 6,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech191-19"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH06 ...",
        "dow": 6,
        "periods": [
          8,
          9
        ],
        "room": "1A.107",
        "weeks": [
          12,
          13,
          14
        ],
        "color": "teal",
        "id": "bctech191-20"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH07 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech191-21"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH05 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.211",
        "weeks": [
          12,
          13
        ],
        "color": "teal",
        "id": "bctech191-22"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH06 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "color": "teal",
        "id": "bctech191-23"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH03",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-24"
      },
      {
        "code": "T26VH03",
        "subject": "Lịch sử",
        "className": "T26VH01",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15
        ],
        "color": "teal",
        "id": "bctech191-25"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH03 ...",
        "dow": 8,
        "periods": [
          1,
          2
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "teal",
        "id": "bctech191-26"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH03 ...",
        "dow": 8,
        "periods": [
          3,
          4
        ],
        "room": "1A.110",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "color": "teal",
        "id": "bctech191-27"
      },
      {
        "code": "T25VH03",
        "subject": "Lịch sử",
        "className": "T25VH04 ...",
        "dow": 8,
        "periods": [
          6,
          7
        ],
        "room": "1A.109",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "teal",
        "id": "bctech191-28"
      }
    ]
  },
  "BCTECH192": {
    "code": "BCTECH192",
    "name": "Trần Văn Tuấn",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH11",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-1"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH10",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-2"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH09",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-3"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH09",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.201",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-4"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH11",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-5"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH12",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-6"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH12",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.205",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-7"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH12",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-8"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH11",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-9"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH09",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.201",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-10"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH10",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.202",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "teal",
        "id": "bctech192-11"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH10",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-12"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH11",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.203",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-13"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH12",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.205",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-14"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH11",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-15"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH12",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "2A.205",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-16"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH10",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-17"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH09",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "2A.201",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-18"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH09",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.201",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-19"
      },
      {
        "code": "T26VH01",
        "subject": "Toán",
        "className": "T26VH10",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "2A.202",
        "weeks": [
          20
        ],
        "color": "teal",
        "id": "bctech192-20"
      }
    ]
  },
  "BCTECH194": {
    "code": "BCTECH194",
    "name": "Nguyễn Thị Cẩm Tú",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH05 ...",
        "dow": 2,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech194-1"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH02 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "1A.108",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech194-2"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH05 ...",
        "dow": 2,
        "periods": [
          1,
          2
        ],
        "room": "1A.211",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech194-3"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH06",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.210",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-4"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25CNOT2 ...",
        "dow": 2,
        "periods": [
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech194-5"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH03",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-6"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH01",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-7"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH02 ...",
        "dow": 3,
        "periods": [
          1,
          2
        ],
        "room": "1A.108",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech194-8"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH01",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-9"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH05 ...",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "1A.211",
        "weeks": [
          18
        ],
        "color": "violet",
        "id": "bctech194-10"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25CNOT2 ...",
        "dow": 3,
        "periods": [
          3,
          4
        ],
        "room": "1A.107",
        "weeks": [
          19
        ],
        "color": "violet",
        "id": "bctech194-11"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH05 ...",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "1A.211",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17
        ],
        "color": "violet",
        "id": "bctech194-12"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH01",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.107",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-13"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH03",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "1A.110",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-14"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH03",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.110",
        "weeks": [
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-15"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH05",
        "dow": 4,
        "periods": [
          6,
          7
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-16"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH06",
        "dow": 4,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-17"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH06",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "1A.210",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-18"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH05",
        "dow": 5,
        "periods": [
          8,
          9,
          10
        ],
        "room": "1A.211",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech194-19"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH02 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.108",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "violet",
        "id": "bctech194-20"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH05",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.211",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-21"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25CNOT2 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "1A.107",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "violet",
        "id": "bctech194-22"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH03",
        "dow": 6,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.110",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-23"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH01",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "1A.110",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-24"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25CNOT2 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.406",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "violet",
        "id": "bctech194-25"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH05",
        "dow": 7,
        "periods": [
          1,
          2,
          3
        ],
        "room": "1A.211",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-26"
      },
      {
        "code": "T25VH02",
        "subject": "Ngữ văn",
        "className": "T25VH02 ...",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.407",
        "weeks": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "violet",
        "id": "bctech194-27"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH06",
        "dow": 7,
        "periods": [
          4,
          5
        ],
        "room": "1A.210",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-28"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH01",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1A.110",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-29"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH03",
        "dow": 7,
        "periods": [
          9,
          10
        ],
        "room": "1A.110",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech194-30"
      }
    ]
  },
  "BCTECH196": {
    "code": "BCTECH196",
    "name": "Thu Ngà-Xuân Khoát .",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CNOT2",
        "dow": 3,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.202",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech196-1"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26CNOT2",
        "dow": 3,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech196-2"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN4 ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3
        ],
        "room": "2A.401(HT)",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech196-3"
      },
      {
        "code": "CD26MC07",
        "subject": "Kỹ năng mềm",
        "className": "CD26DCN4 ...",
        "dow": 6,
        "periods": [
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "orange",
        "id": "bctech196-4"
      }
    ]
  },
  "BCTECH199": {
    "code": "BCTECH199",
    "name": "Trần Thị Cẩm Nuôi",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH14",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.302",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-1"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH11",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.203",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-2"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH12",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.204",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-3"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH11",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-4"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH12",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.204",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-5"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH11",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.203",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-6"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH12",
        "dow": 3,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-7"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH11",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-8"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH13",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.301",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-9"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH11",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.203",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-10"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH12",
        "dow": 4,
        "periods": [
          9,
          10
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-11"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH12",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.205",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech199-12"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH13",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.301",
        "weeks": [
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-13"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH14",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.302",
        "weeks": [
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-14"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH14",
        "dow": 6,
        "periods": [
          6,
          7
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-15"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH13",
        "dow": 6,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-16"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH13",
        "dow": 7,
        "periods": [
          6,
          7
        ],
        "room": "2A.301",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-17"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH14",
        "dow": 7,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2A.302",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech199-18"
      }
    ]
  },
  "BCTECH202": {
    "code": "BCTECH202",
    "name": "Lê Thị Ngọc Nhi",
    "dept": "Văn hóa (VH) - LTCB - VH",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH17",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.201",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech202-1"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH17",
        "dow": 2,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.306",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech202-2"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH15",
        "dow": 2,
        "periods": [
          9,
          10
        ],
        "room": "2A.205",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech202-3"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH15",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.305",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech202-4"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          8,
          9,
          10
        ],
        "room": "2A.306",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech202-5"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH17",
        "dow": 3,
        "periods": [
          9,
          10
        ],
        "room": "2A.306",
        "weeks": [
          18,
          19
        ],
        "color": "violet",
        "id": "bctech202-6"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH16",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.303",
        "weeks": [
          20
        ],
        "color": "violet",
        "id": "bctech202-7"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH16",
        "dow": 4,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech202-8"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH15",
        "dow": 5,
        "periods": [
          6,
          7,
          8
        ],
        "room": "2A.304",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech202-9"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH16",
        "dow": 5,
        "periods": [
          9,
          10
        ],
        "room": "2A.305",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech202-10"
      },
      {
        "code": "T26VH02",
        "subject": "Ngữ văn",
        "className": "T26VH17",
        "dow": 6,
        "periods": [
          9,
          10
        ],
        "room": "2A.304",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          12,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "violet",
        "id": "bctech202-11"
      }
    ]
  },
  "BCTECH171": {
    "code": "BCTECH171",
    "name": "Võ Văn Thuận",
    "dept": "Ban giám hiệu (VP) - Ban giám hiệu",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26DCN10",
        "subject": "Mạch Điện",
        "className": "CD26DCN3 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "2.HTC2",
        "weeks": [
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "orange",
        "id": "bctech171-1"
      },
      {
        "code": "CD26DCN10",
        "subject": "Mạch Điện",
        "className": "CD26DCN3 ...",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.G.MEET",
        "weeks": [
          9
        ],
        "color": "orange",
        "id": "bctech171-2"
      }
    ]
  },
  "BCTECH030": {
    "code": "BCTECH030",
    "name": "Trần Bình Minh",
    "dept": "Đào tạo (ĐT) - Đào tạo",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD25CTCK20",
        "subject": "Cắt phôi trên máy cắt Plasma CNC",
        "className": "CD25CTCK1 ...",
        "dow": 6,
        "periods": [
          8,
          9
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech030-1"
      },
      {
        "code": "CD25CTCK20",
        "subject": "Cắt phôi trên máy cắt Plasma CNC",
        "className": "CD25CTCK1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X2.PLASMA",
        "weeks": [
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech030-2"
      },
      {
        "code": "CD25CTCK20",
        "subject": "Cắt phôi trên máy cắt Plasma CNC",
        "className": "CD25CTCK1 ...",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X2.PLASMA",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech030-3"
      },
      {
        "code": "CD25CTCK20",
        "subject": "Cắt phôi trên máy cắt Plasma CNC",
        "className": "CD25CTCK1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X2.PLASMA",
        "weeks": [
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "emerald",
        "id": "bctech030-4"
      },
      {
        "code": "CD25CTCK20",
        "subject": "Cắt phôi trên máy cắt Plasma CNC",
        "className": "CD25CTCK1 ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1X2.PLASMA",
        "weeks": [
          18
        ],
        "color": "emerald",
        "id": "bctech030-5"
      },
      {
        "code": "CDLTHAN07_20\n26",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26HAN-LT ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech030-6"
      },
      {
        "code": "CDLTHAN07_20\n26",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26HAN-LT ...",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.G.MEET",
        "weeks": [
          15
        ],
        "color": "orange",
        "id": "bctech030-7"
      },
      {
        "code": "CDLTHAN07_20\n26",
        "subject": "Bảo vệ môi trường, sử dụng hiệu quả năng lượng và tài\nnguyên",
        "className": "CD26HAN-LT ...",
        "dow": 8,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "P.G.MEET",
        "weeks": [
          10,
          11,
          12,
          13,
          14
        ],
        "color": "orange",
        "id": "bctech030-8"
      }
    ]
  },
  "BCTECH044": {
    "code": "BCTECH044",
    "name": "Nguyễn Lâm",
    "dept": "Đào tạo (ĐT) - Đào tạo",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML2",
        "dow": 2,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech044-1"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML2",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.305(LAB1)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech044-2"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML2",
        "dow": 3,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech044-3"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML2",
        "dow": 3,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech044-4"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML2",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.306(LAB2)",
        "weeks": [
          16,
          17,
          18
        ],
        "color": "emerald",
        "id": "bctech044-5"
      },
      {
        "code": "TC25KTML23",
        "subject": "Tin học nâng cao",
        "className": "T25KTML2",
        "dow": 8,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          18
        ],
        "color": "emerald",
        "id": "bctech044-6"
      }
    ]
  },
  "BCTECH048": {
    "code": "BCTECH048",
    "name": "Phan Hữu Phước",
    "dept": "Đào tạo (ĐT) - Đào tạo",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26CNTT10",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech048-1"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26KTML-LT",
        "dow": 3,
        "periods": [
          13,
          14
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          19
        ],
        "color": "emerald",
        "id": "bctech048-2"
      },
      {
        "code": "CD26CNTT10",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT",
        "dow": 6,
        "periods": [
          1,
          2
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech048-3"
      },
      {
        "code": "CD26CNTT10",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech048-4"
      },
      {
        "code": "CD26CNTT10",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT",
        "dow": 6,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          9,
          10,
          12,
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech048-5"
      },
      {
        "code": "CDLTCNTT07_2\n026",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.204.T",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "blue",
        "id": "bctech048-6"
      },
      {
        "code": "CDLTCNTT07_2\n026",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X8.204.T",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech048-7"
      },
      {
        "code": "CDLTCNTT07_2\n026",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8
        ],
        "room": "1X8.204.T",
        "weeks": [
          20
        ],
        "color": "blue",
        "id": "bctech048-8"
      },
      {
        "code": "CDLTMH05",
        "subject": "Tin học",
        "className": "CD26KTML-LT",
        "dow": 7,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1A.307(LAB3)",
        "weeks": [
          11,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "emerald",
        "id": "bctech048-9"
      },
      {
        "code": "CDLTCNTT07_2\n026",
        "subject": "Lập trình cơ bản",
        "className": "CD26CNTT-LT",
        "dow": 8,
        "periods": [
          11,
          12,
          13,
          14
        ],
        "room": "1X8.204.T",
        "weeks": [
          11,
          12,
          13,
          14,
          15,
          16,
          18,
          19
        ],
        "color": "blue",
        "id": "bctech048-10"
      }
    ]
  },
  "BCTECH081": {
    "code": "BCTECH081",
    "name": "Hà Quốc Trung",
    "dept": "Đào tạo (ĐT) - Đào tạo",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN1",
        "dow": 4,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X8.201(X.TĐH)",
        "weeks": [
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "color": "blue",
        "id": "bctech081-1"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN2-LT",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech081-2"
      },
      {
        "code": "CD26DCN11",
        "subject": "Vẽ điện",
        "className": "CD26DCN1",
        "dow": 5,
        "periods": [
          6,
          7
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech081-3"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN2-LT",
        "dow": 5,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech081-4"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN2-LT",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          20
        ],
        "color": "emerald",
        "id": "bctech081-5"
      },
      {
        "code": "CDLTDCN11_20\n26",
        "subject": "PLC cơ bản",
        "className": "CD26DCN2-LT",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "1X6.201(X.TĐH)",
        "weeks": [
          10,
          11,
          14,
          15,
          16,
          18,
          19,
          20
        ],
        "color": "emerald",
        "id": "bctech081-6"
      },
      {
        "code": "CDLTCDT11_20\n26",
        "subject": "Lắp đặt và bảo trì hệ thống cơ điện tử 1",
        "className": "CD26CDT-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1X6.203(X.TĐH)",
        "weeks": [
          10,
          11,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech081-7"
      },
      {
        "code": "CDLTCDT11_20\n26",
        "subject": "Lắp đặt và bảo trì hệ thống cơ điện tử 1",
        "className": "CD26CDT-LT",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "1X6.203(X.TĐH)",
        "weeks": [
          18,
          19
        ],
        "color": "blue",
        "id": "bctech081-8"
      }
    ]
  },
  "BCTECH173": {
    "code": "BCTECH173",
    "name": "Bùi Thị Thu Ngà",
    "dept": "Đào tạo (ĐT) - Đào tạo",
    "startDate": "2026-09-07",
    "maxWeeks": 20,
    "schedule": [
      {
        "code": "CD26LGT13",
        "subject": "Marketing dịch vụ",
        "className": "CD26LOG",
        "dow": 2,
        "periods": [
          6,
          7,
          8,
          9
        ],
        "room": "1A.401(HT)",
        "weeks": [
          13,
          14,
          15,
          16
        ],
        "color": "blue",
        "id": "bctech173-1"
      },
      {
        "code": "CD26LGT13",
        "subject": "Marketing dịch vụ",
        "className": "CD26LOG",
        "dow": 5,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.401(HT)",
        "weeks": [
          13,
          14,
          15,
          16,
          18
        ],
        "color": "blue",
        "id": "bctech173-2"
      },
      {
        "code": "TC26LGT11",
        "subject": "Kinh tế Vi mô",
        "className": "T26LOG ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "2A.401(HT)",
        "weeks": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          12
        ],
        "color": "rose",
        "id": "bctech173-3"
      },
      {
        "code": "TC26LGT11",
        "subject": "Kinh tế Vi mô",
        "className": "T26LOG ...",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          11
        ],
        "color": "rose",
        "id": "bctech173-4"
      },
      {
        "code": "CD26LGT13",
        "subject": "Marketing dịch vụ",
        "className": "CD26LOG",
        "dow": 6,
        "periods": [
          1,
          2,
          3,
          4
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech173-5"
      },
      {
        "code": "CD26LGT13",
        "subject": "Marketing dịch vụ",
        "className": "CD26LOG",
        "dow": 7,
        "periods": [
          1,
          2,
          3,
          4,
          5
        ],
        "room": "P.ONLINE",
        "weeks": [
          18
        ],
        "color": "blue",
        "id": "bctech173-6"
      },
      {
        "code": "TC26LGT11",
        "subject": "Kinh tế Vi mô",
        "className": "T26LOG ...",
        "dow": 7,
        "periods": [
          6,
          7,
          8,
          9,
          10
        ],
        "room": "P.ONLINE",
        "weeks": [
          12
        ],
        "color": "rose",
        "id": "bctech173-7"
      }
    ]
  }
};
