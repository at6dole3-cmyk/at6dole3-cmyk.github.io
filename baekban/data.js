/* 한끼백반 — 전국 8,000원 이하 1식 4찬+국 건강 백반 지도
 * 데이터 기준일: 2026-12-17
 * 좌표: 공공데이터 좌표 + Nominatim 역지오코딩 주소 대조(2026-12-17)
 * 가격·운영시간: 기관 홈페이지·공개 안내·행안부 착한가격업소 지정 현황(2026-09-30). 기관 사정으로 바뀔 수 있어 방문 전 확인 권장.
 * confirmed: 공식 페이지·공개 안내로 직접 확인한 항목. 착한가격업소 항목은 가격만 공공데이터로 확인됨.
 * hoursUnknown: 영업시간을 공개 자료로 확인하지 못한 항목(지금 식사가능 배지·필터에서 제외)
 */
window.BAEKBAN = {
  base: {
    lat: 37.3851,
    lng: 127.1235,
    name: '서현역'
  },
  updated: '2026-12-17',
  regions: [
    {
      id: 'all',
      name: '전체'
    },
    {
      id: 'bundang',
      name: '분당·성남',
      center: [37.39, 127.12],
      zoom: 12
    },
    {
      id: 'seoul',
      name: '서울',
      center: [37.545, 126.97],
      zoom: 11
    },
    {
      id: 'gyeonggi',
      name: '경기',
      center: [37.35, 127.05],
      zoom: 10
    },
    {
      id: 'incheon',
      name: '인천',
      center: [37.45, 126.7],
      zoom: 11
    },
    {
      id: 'gangwon',
      name: '강원',
      center: [37.75, 128.2],
      zoom: 9
    },
    {
      id: 'chungcheong',
      name: '대전·충청·세종',
      center: [36.45, 127.4],
      zoom: 9
    },
    {
      id: 'jeolla',
      name: '광주·전라',
      center: [35.5, 127.0],
      zoom: 9
    },
    {
      id: 'gyeongsang',
      name: '부산·대구·경상',
      center: [35.6, 128.5],
      zoom: 8
    },
    {
      id: 'jeju',
      name: '제주',
      center: [33.38, 126.55],
      zoom: 10
    }
  ],
  places: [
    {
      id: 'ak-bundang',
      name: 'AK플라자 분당 직원식당',
      region: 'bundang',
      sub: '서현현대프라자 B1 · 서현역 3분',
      cat: '직원식당',
      price: 6000,
      menus: [
        {
          n: '백반(외부인)',
          p: 6000
        },
        {
          n: '특식(그날 메뉴)',
          p: 7000
        }
      ],
      banchan: '자율배식 1식 4찬 + 국, 메인 1가지 배식',
      rice: '쌀밥·잡곡밥 번갈아',
      tags: ['4찬+국', '자율배식', '키오스크', '서현역 3분'],
      hours: '매일 11:00~14:00 (중식)',
      lunch: [660, 840],
      days: [
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      external: '누구나 11:00~14:00 · 입구 키오스크에서 외부인 식권 6,000원',
      closed: '백화점 휴점일 · 설·추석 당일',
      pay: '키오스크(카드)',
      parking: 'AK플라자 주차장(유료)',
      addr: '경기 성남시 분당구 황새울로360번길 35 서현현대프라자 지하 1층',
      lat: 37.3849272,
      lng: 127.1246695,
      confirmed: true,
      note: 'AK플라자 분당 1층 Gate 1로 나와 횡단보도 건너 첫 건물. 백화점과 건물이 달라 헷갈리니 지하 1층 별도 출입문을 찾으세요. 고메드갤러리아 앱에서 오늘 메뉴를 미리 볼 수 있습니다.'
    },
    {
      id: 'seohyeon-lib',
      name: '서현도서관 구내식당',
      region: 'bundang',
      sub: '중앙공원 옆 · 서현역 10분',
      cat: '도서관',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        },
        {
          n: '특식·돈까스',
          p: 7000
        }
      ],
      banchan: '1식 4찬 + 국, 매일 바뀌는 한식',
      rice: '쌀밥(잡곡 섞인 날 있음)',
      tags: ['4찬+국', '도서관', '키오스크', '주간 식단표'],
      hours: '중식 11:30~13:30 · 석식 17:30~19:00',
      lunch: [690, 810],
      days: [
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      external: '도서관을 쓰지 않아도 식당만 이용 가능 (외부인 환영)',
      closed: '매월 첫째·셋째 금요일(전체휴관) · 신정·설·추석 연휴',
      pay: '키오스크(카드)',
      parking: '도서관 주차장',
      addr: '경기 성남시 분당구 중앙공원로 77 서현도서관 지하 1층',
      lat: 37.3835533,
      lng: 127.1324319,
      confirmed: true,
      site: 'https://www.snlib.go.kr/sh/menu/12185/bbs/21101/bbsPostList.do',
      note: '주간 식단표가 매주 도서관 홈페이지(편의시설 > 구내식당 > 주간메뉴)에 올라옵니다. 매점에서 컵밥·라면도 팝니다.'
    },
    {
      id: 'jungang-lib',
      name: '성남중앙도서관 구내식당',
      region: 'bundang',
      sub: '야탑동 · 판교로',
      cat: '도서관',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        },
        {
          n: '돈까스',
          p: 7000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '도서관', '주차 편함'],
      hours: '중식 11:30~14:00 · 석식 17:00~18:40',
      lunch: [690, 840],
      days: [
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      external: '누구나 이용 가능 · 재료 소진 시 조기 마감',
      closed: '매월 첫째·셋째 월요일 · 신정·설·추석 연휴',
      pay: '카드·현금',
      parking: '도서관 주차장(2시간 무료)',
      addr: '경기 성남시 분당구 판교로 546 (야탑동) 성남중앙도서관',
      lat: 37.4040575,
      lng: 127.1347922,
      confirmed: true,
      note: '구내식당 문의 031-705-0547. 석식까지 운영해 저녁 약속 전에 들르기 좋습니다.'
    },
    {
      id: 'nlk',
      name: '국립중앙도서관 북레스토랑',
      region: 'seoul',
      sub: '서초 · 사서연수관 1층',
      cat: '도서관',
      price: 6500,
      menus: [
        {
          n: '중식 백반',
          p: 6500
        }
      ],
      banchan: '영양사 식단 · 메인 + 국 + 반찬 + 그린샐러드',
      rice: '쌀밥',
      tags: ['4찬+국', '영양사 식단', '샐러드', '키오스크'],
      hours: '중식 11:00~14:00 · 간편식 15:00~17:00',
      lunch: [660, 840],
      days: [1, 2, 3, 4, 5],
      external: '누구나 이용 가능 (사서연수관 1층)',
      closed: '주말·공휴일(확인 권장)',
      pay: '키오스크(카드)',
      parking: '도서관 주차장(유료)',
      addr: '서울 서초구 반포대로 201 국립중앙도서관 사서연수관 1층',
      lat: 37.497689,
      lng: 127.0028333,
      confirmed: true,
      note: '2026년 10월 새 단장 후 재개장. 같은 값에 샐러드까지 나오는 구성으로 서초 직장인에게 인기입니다.'
    },
    {
      id: 'assembly-lib',
      name: '국회도서관 구내식당',
      region: 'seoul',
      sub: '여의도 · 지하 1층',
      cat: '도서관',
      price: 5500,
      menus: [
        {
          n: '이용자 식권',
          p: 5500
        }
      ],
      banchan: '메인 1가지 배식 + 4찬·국 자율배식',
      rice: '쌀밥',
      tags: ['4찬+국', '가성비 최고', '주말 중식'],
      hours: '평일 중식 11:30~13:30 · 석식 17:30~19:00 / 주말 중식 11:30~13:00',
      lunch: [690, 810],
      days: [
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      external: '누구나 가능 · 도서관 출입 QR 등록 후 지하 1층 매점에서 식권 구매',
      closed: '매월 둘째·넷째 토요일',
      pay: '매점 식권(카드·현금)',
      parking: '국회 주차장(이용 제한)',
      addr: '서울 영등포구 의사당대로 1 국회도서관 지하 1층',
      lat: 37.5311396,
      lng: 126.9170175,
      confirmed: true,
      note: '처음 방문하면 1층 이용자 등록대에서 신분증으로 QR 출입증을 만들어야 합니다. 주간 식단표는 도서관 누리집 공지에 매주 올라옵니다.'
    },
    {
      id: 'yongsan-lib',
      name: '용산도서관 장가네밥상',
      region: 'seoul',
      sub: '용산 · 두텁바위로',
      cat: '도서관',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '정갈한 밑반찬 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '도서관', '혼밥 편함'],
      hours: '중식 11:30~14:00 (확인 권장)',
      lunch: [690, 840],
      days: [1, 2, 3, 4, 5, 6],
      external: '도서관 이용자·지역 주민 모두 가능',
      closed: '일요일·도서관 휴관일',
      pay: '카드·현금',
      parking: '도서관 주차장(소)',
      addr: '서울 용산구 두텁바위로 59 용산도서관',
      lat: 37.5461404,
      lng: 126.9787919,
      confirmed: false,
      note: '가격·운영시간은 도서관 사정으로 바뀔 수 있어 방문 전 전화 확인을 권합니다.'
    },
    {
      id: 'namsan-lib',
      name: '남산도서관 구내식당',
      region: 'seoul',
      sub: '용산 · 소월로',
      cat: '도서관',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '도서관', '산책 겸'],
      hours: '중식 11:30~14:00 (확인 권장)',
      lunch: [690, 840],
      days: [1, 2, 3, 4, 5, 6],
      external: '누구나 이용 가능',
      closed: '일요일·도서관 휴관일',
      pay: '카드·현금',
      parking: '도서관 주차장(유료)',
      addr: '서울 용산구 소월로 109 남산도서관',
      lat: 37.5530394,
      lng: 126.9814272,
      confirmed: false,
      note: '남산 중턱이라 대중교통보다 버스·도보 이용이 편합니다.'
    },
    {
      id: 'gangnam-post',
      name: '서울강남우체국 구내식당',
      region: 'seoul',
      sub: '대청역 · 12층',
      cat: '공공기관',
      price: 6500,
      menus: [
        {
          n: '백반',
          p: 6500
        }
      ],
      banchan: '1식 4찬 + 국 · 현미밥 선택 가능',
      rice: '현미밥·쌀밥',
      tags: ['4찬+국', '현미밥', '전망 좋음', '우체국'],
      hours: '외부인 중식 11:45~14:00',
      lunch: [705, 840],
      days: [1, 2, 3, 4, 5],
      external: '외부인 중식 11:45~14:00 (12층)',
      closed: '주말·공휴일',
      pay: '키오스크(카드)',
      parking: '건물 주차(유료)',
      addr: '서울 강남구 개포로 619 서울강남우체국 12층',
      lat: 37.4935177,
      lng: 127.0781285,
      confirmed: true,
      note: '12층 창가 자리에서 개포 일대가 내려다보입니다. 현미밥을 따로 담을 수 있어 중년 식사로 좋습니다.'
    },
    {
      id: 'gwanghwamun-post',
      name: '광화문우체국 구내식당',
      region: 'seoul',
      sub: '광화문 · 10층',
      cat: '공공기관',
      price: 5800,
      menus: [
        {
          n: '백반',
          p: 5800
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '초저가', '우체국'],
      hours: '외부인 12:00~12:45',
      lunch: [720, 765],
      days: [1, 2, 3, 4, 5],
      external: '외부인 전용 키오스크 · 12:00~12:45만 입장',
      closed: '주말·공휴일',
      pay: '키오스크(카드)',
      parking: '주차 어려움(대중교통 권장)',
      addr: '서울 종로구 종로 6 광화문우체국 10층',
      lat: 37.5698,
      lng: 126.9780682,
      confirmed: false,
      note: '입장 시간이 45분으로 짧습니다. 12시 직전에 도착하면 줄이 길어질 수 있습니다.'
    },
    {
      id: 'seongbuk-gu',
      name: '성북구청 구내식당',
      region: 'seoul',
      sub: '보문역 · 지하 1층',
      cat: '구청',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '1식 4찬 + 국 자율배식',
      rice: '쌀밥',
      tags: ['4찬+국', '구청', '자율배식'],
      hours: '외부인 12:10~13:00',
      lunch: [730, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:10~13:00',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '구청 주차장(유료)',
      addr: '서울 성북구 보문로 168 성북구청',
      lat: 37.589366,
      lng: 127.016743,
      confirmed: false,
      note: '구청 직원 식사가 끝나는 시간대라 메뉴가 떨어질 수 있습니다.'
    },
    {
      id: 'seongdong-gu',
      name: '성동구청 구내식당',
      region: 'seoul',
      sub: '왕십리 · 지하 1층',
      cat: '구청',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '구청'],
      hours: '외부인 12:10~13:00',
      lunch: [730, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:10~13:00',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '구청 주차장(유료)',
      addr: '서울 성동구 고산자로 270 성동구청',
      lat: 37.5634092,
      lng: 127.0369449,
      confirmed: false,
      note: '왕십리역에서 도보 5분. 주변 1만 원대 점심값을 생각하면 체감이 큰 곳입니다.'
    },
    {
      id: 'yeongdeungpo-gu',
      name: '영등포구청 구내식당',
      region: 'seoul',
      sub: '당산역 · 지하 1층',
      cat: '구청',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '구청'],
      hours: '외부인 12:30~13:30',
      lunch: [750, 810],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:30~13:30',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '구청 주차장(유료)',
      addr: '서울 영등포구 당산로 123 영등포구청',
      lat: 37.5262625,
      lng: 126.8959528,
      confirmed: false,
      note: '다른 구청보다 외부인 입장이 30분 늦습니다. 12시 30분을 맞춰 가세요.'
    },
    {
      id: 'geumcheon-gu',
      name: '금천구청 구내식당',
      region: 'seoul',
      sub: '시흥대로 · 지하 1층',
      cat: '구청',
      price: 5500,
      menus: [
        {
          n: '백반',
          p: 5500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '구청', '초저가'],
      hours: '외부인 12:10~13:00',
      lunch: [730, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:10~13:00',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '구청 주차장(유료)',
      addr: '서울 금천구 시흥대로73길 70 금천구청',
      lat: 37.4568163,
      lng: 126.8954085,
      confirmed: false,
      note: ''
    },
    {
      id: 'seodaemun-gu',
      name: '서대문구청 구내식당',
      region: 'seoul',
      sub: '연희로 · 지하 1층',
      cat: '구청',
      price: 4200,
      menus: [
        {
          n: '백반',
          p: 4200
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '구청', '전국 최저가'],
      hours: '외부인 12:10~13:00',
      lunch: [730, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:10~13:00',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '구청 주차장(유료)',
      addr: '서울 서대문구 연희로 248 서대문구청',
      lat: 37.5792607,
      lng: 126.9364946,
      confirmed: false,
      note: '4,200원은 이 지도에서 가장 낮은 값입니다. 조정될 수 있어 방문 전 확인을 권합니다.'
    },
    {
      id: 'cheongnyangni',
      name: '청량리역 구내식당',
      region: 'seoul',
      sub: '청량리역 4층',
      cat: '역',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '반찬 10가지 이상 · 생일상 메뉴도 있음',
      rice: '쌀밥·잡곡밥',
      tags: ['10찬+', '역 안', '든든함'],
      hours: '08:30~15:00 · 16:30~19:00',
      lunch: [510, 900],
      days: [
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      external: '역 이용객 누구나 · 현금·계좌이체만 가능',
      closed: '연중 운영(명절 당일 제외)',
      pay: '현금·계좌이체',
      parking: '역 주차장(유료)',
      addr: '서울 동대문구 왕산로 214 청량리역 4층',
      lat: 37.5809769,
      lng: 127.0469926,
      confirmed: false,
      note: '카드가 안 됩니다. 지갑에 현금을 챙기세요. 반찬 수가 많아 7,000원 값어치가 확실합니다.'
    },
    {
      id: 'oksu-st',
      name: '옥수역 구내식당',
      region: 'seoul',
      sub: '옥수역 안',
      cat: '역',
      price: 6500,
      menus: [
        {
          n: '백반',
          p: 6500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '역 안', '카드 가능'],
      hours: '조식·중식·석식 운영 (중식 11:30~14:00)',
      lunch: [690, 840],
      days: [1, 2, 3, 4, 5],
      external: '역 이용객 누구나 · 카드 결제 가능',
      closed: '주말·공휴일(확인 권장)',
      pay: '카드·현금',
      parking: '역 주차장(유료)',
      addr: '서울 성동구 독서당로 218 옥수역',
      lat: 37.5423618,
      lng: 127.014038,
      confirmed: false,
      note: '경의중앙선 갈아타는 길에 있어 아침·저녁 식사도 해결됩니다.'
    },
    {
      id: 'yongsan-st',
      name: '용산역 구내식당',
      region: 'seoul',
      sub: '용산역 안',
      cat: '역',
      price: 6500,
      menus: [
        {
          n: '백반',
          p: 6500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '역 안', '카드 가능'],
      hours: '조식·중식·석식 운영 (중식 11:30~14:00)',
      lunch: [690, 840],
      days: [1, 2, 3, 4, 5],
      external: '역 이용객 누구나 · 카드 결제 가능',
      closed: '주말·공휴일(확인 권장)',
      pay: '카드·현금',
      parking: '역 주차장(유료)',
      addr: '서울 용산구 한강대로23길 55 용산역',
      lat: 37.529557,
      lng: 126.9641567,
      confirmed: false,
      note: 'KTX 타기 전 든든한 한 끼로 좋습니다.'
    },
    {
      id: 'boramae',
      name: '보라매병원 구내식당',
      region: 'seoul',
      sub: '보라매공원 옆 · 지하 1층',
      cat: '병원',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '반찬 가짓수 많은 1식 4찬 + 국',
      rice: '쌀밥·잡곡밥',
      tags: ['4찬+국', '병원', '영양 균형'],
      hours: '중식 11:00~14:00 (12:00~12:30 혼잡)',
      lunch: [660, 840],
      days: [1, 2, 3, 4, 5],
      external: '내원객·방문객 누구나',
      closed: '주말·공휴일(확인 권장)',
      pay: '카드·현금',
      parking: '병원 주차장(유료)',
      addr: '서울 동작구 보라매로5길 20 서울특별시보라매병원 지하 1층',
      lat: 37.4932234,
      lng: 126.9244612,
      confirmed: false,
      note: '보라매공원 산책 후 들르기 좋습니다. 12시~12시30분은 직원·내원객으로 가장 붐빕니다.'
    },
    {
      id: 'kdic',
      name: '예금보험공사 구내식당',
      region: 'seoul',
      sub: '종로 · 청계천로',
      cat: '공공기관',
      price: 8000,
      menus: [
        {
          n: '백반(샐러드바 포함)',
          p: 8000
        }
      ],
      banchan: '잡곡밥 + 메인 + 국 + 샐러드바',
      rice: '잡곡밥',
      tags: ['4찬+국', '잡곡밥', '샐러드바'],
      hours: '외부인 12:10~13:00',
      lunch: [730, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:10~13:00',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '건물 주차(유료)',
      addr: '서울 중구 청계천로 30 예금보험공사',
      lat: 37.5685228,
      lng: 126.9807525,
      confirmed: false,
      note: '이 지도에서 가장 비싼 8,000원이지만 잡곡밥과 샐러드바가 붙어 구성이 가장 좋습니다.'
    },
    {
      id: 'sejin',
      name: '세진식당',
      region: 'seoul',
      sub: '동대문 전농동 · 착한가격 백반',
      cat: '동네백반',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '가정식 4찬 + 국, 매일 반찬이 바뀜',
      rice: '쌀밥',
      tags: ['4찬+국', '동네백반', '착한가격'],
      hours: '11:00~20:00 (재료 소진 시 마감)',
      lunch: [660, 900],
      days: [1, 2, 3, 4, 5, 6],
      external: '누구나 · 동네 주민 식당',
      closed: '일요일(확인 권장)',
      pay: '카드·현금',
      parking: '골목 주차 어려움',
      addr: '서울 동대문구 전농동 497-65',
      lat: 37.5769839,
      lng: 127.0478508,
      confirmed: false,
      note: '동대문구가 착한가격업소로 지정한 동네 백반집입니다. 영업시간은 집집마다 달라 전화 확인이 안전합니다.'
    },
    {
      id: 'chungcheongdo',
      name: '충청도식당',
      region: 'seoul',
      sub: '동대문 제기동 · 착한가격 백반',
      cat: '동네백반',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '된장찌개·제육 등 가정식 4찬',
      rice: '쌀밥',
      tags: ['4찬+국', '동네백반', '착한가격'],
      hours: '11:00~20:00 (재료 소진 시 마감)',
      lunch: [660, 900],
      days: [1, 2, 3, 4, 5, 6],
      external: '누구나 · 동네 주민 식당',
      closed: '일요일(확인 권장)',
      pay: '카드·현금',
      parking: '골목 주차 어려움',
      addr: '서울 동대문구 제기동 549',
      lat: 37.5820778,
      lng: 127.0420671,
      confirmed: false,
      note: ''
    },
    {
      id: 'myeongmul',
      name: '명물식당',
      region: 'seoul',
      sub: '동대문 답십리동 · 착한가격 백반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '가정식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '동네백반', '착한가격'],
      hours: '11:00~20:00 (재료 소진 시 마감)',
      lunch: [660, 900],
      days: [1, 2, 3, 4, 5, 6],
      external: '누구나 · 동네 주민 식당',
      closed: '일요일(확인 권장)',
      pay: '카드·현금',
      parking: '골목 주차 어려움',
      addr: '서울 동대문구 답십리동 66-18',
      lat: 37.5732174,
      lng: 127.0587224,
      confirmed: false,
      note: ''
    },
    {
      id: 'myeongseong',
      name: '명성식당',
      region: 'seoul',
      sub: '동대문 청량리동 · 착한가격 백반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '가정식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '동네백반', '착한가격'],
      hours: '11:00~20:00 (재료 소진 시 마감)',
      lunch: [660, 900],
      days: [1, 2, 3, 4, 5, 6],
      external: '누구나 · 동네 주민 식당',
      closed: '일요일(확인 권장)',
      pay: '카드·현금',
      parking: '골목 주차 어려움',
      addr: '서울 동대문구 청량리동 51-9',
      lat: 37.5837492,
      lng: 127.0486648,
      confirmed: false,
      note: '청량리역 구내식당과 가까워 비교해서 고르기 좋습니다.'
    },
    {
      id: 'keiti',
      name: '한국환경산업기술원 구내식당',
      region: 'incheon',
      sub: '인천 서구 · 환경로',
      cat: '공공기관',
      price: 6000,
      menus: [
        {
          n: '중식·석식',
          p: 6000
        },
        {
          n: '조식',
          p: 4300
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥·잡곡밥',
      tags: ['4찬+국', '지역주민 개방', '조식 4,300원'],
      hours: '조식 08:00~09:00 · 중식 11:30~13:30 · 석식 17:30~18:30 (확인 권장)',
      lunch: [690, 810],
      days: [1, 2, 3, 4, 5],
      external: '지역 주민에게 개방 (신분 확인 가능)',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '기관 주차장',
      addr: '인천광역시 서구 환경로 42 환경연구단지 한국환경산업기술원',
      lat: 37.5683,
      lng: 126.6425,
      confirmed: false,
      note: '청라국제도시 안에 있어 주차가 편합니다. 운영시간은 기관 사정으로 바뀔 수 있습니다.'
    },
    {
      id: 'krihs',
      name: '국토연구원 구내식당',
      region: 'chungcheong',
      sub: '세종 국책연구단지',
      cat: '공공기관',
      price: 5000,
      menus: [
        {
          n: '중식·석식',
          p: 5000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥·잡곡밥',
      tags: ['4찬+국', '초저가', '세종'],
      hours: '중식 11:30~13:30 · 석식 17:30~18:30 (확인 권장)',
      lunch: [690, 810],
      days: [1, 2, 3, 4, 5],
      external: '전 국민 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '연구단지 주차장',
      addr: '세종특별자치시 국책연구원로 5 국토연구원',
      lat: 36.4915488,
      lng: 127.3006621,
      confirmed: false,
      note: '5,000원은 전국에서도 드문 값입니다. 연구단지 안 여러 기관 식당을 비교해 보세요.'
    },
    {
      id: 'kdi',
      name: '한국개발연구원(KDI) 구내식당',
      region: 'chungcheong',
      sub: '세종 남세종로',
      cat: '공공기관',
      price: 5500,
      menus: [
        {
          n: '중식·석식',
          p: 5500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥·잡곡밥',
      tags: ['4찬+국', '초저가', '세종'],
      hours: '중식 11:30~13:30 (확인 권장)',
      lunch: [690, 810],
      days: [1, 2, 3, 4, 5],
      external: '전 국민 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '연구단지 주차장',
      addr: '세종특별자치시 남세종로 263 한국개발연구원',
      lat: 36.4811377,
      lng: 127.3098829,
      confirmed: false,
      note: ''
    },
    {
      id: 'ktax',
      name: '한국조세재정연구원 구내식당',
      region: 'chungcheong',
      sub: '세종 시청대로',
      cat: '공공기관',
      price: 5500,
      menus: [
        {
          n: '중식·석식',
          p: 5500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥·잡곡밥',
      tags: ['4찬+국', '초저가', '세종'],
      hours: '중식 11:30~13:30 (확인 권장)',
      lunch: [690, 810],
      days: [1, 2, 3, 4, 5],
      external: '전 국민 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '연구단지 주차장',
      addr: '세종특별자치시 시청대로 336 한국조세재정연구원',
      lat: 36.4925886,
      lng: 127.3012293,
      confirmed: false,
      note: ''
    },
    {
      id: 'seoul24',
      name: '24시서울식당',
      region: 'chungcheong',
      sub: '대전 동구 용전동',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '가정식 4찬 + 국, 우렁된장·고등어 등',
      rice: '쌀밥',
      tags: ['4찬+국', '동네백반', '착한가격', '늦게까지'],
      hours: '24시간 (재료 소진 시 메뉴 제한)',
      lunch: [0, 1439],
      days: [
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      external: '누구나 · 동네 주민 식당',
      closed: '연중 운영(확인 권장)',
      pay: '카드·현금',
      parking: '가게 앞 주차',
      addr: '대전광역시 동구 동서대로1695번길 53 (용전동)',
      lat: 36.3517939,
      lng: 127.4364884,
      confirmed: false,
      note: '대전역·복합터미널 근처라 이동 중 들르기 좋습니다. 값은 7,000~8,000원대로 오를 수 있습니다.'
    },
    {
      id: 'yongdugol',
      name: '용두골식당',
      region: 'chungcheong',
      sub: '대전 중구 용두동',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '가정식 4찬 + 국, 보리밥 선택',
      rice: '쌀밥·보리밥',
      tags: ['4찬+국', '동네백반', '보리밥'],
      hours: '11:00~20:00 (확인 권장)',
      lunch: [660, 900],
      days: [1, 2, 3, 4, 5, 6],
      external: '누구나 · 동네 주민 식당',
      closed: '일요일(확인 권장)',
      pay: '카드·현금',
      parking: '골목 주차',
      addr: '대전광역시 중구 용두동 97-24',
      lat: 36.3283607,
      lng: 127.40743,
      confirmed: false,
      note: '보리밥과 된장찌개 구성으로 중년 식사에 잘 맞습니다.'
    },
    {
      id: 'mini',
      name: '민이식당',
      region: 'chungcheong',
      sub: '대전 서구 도마동',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '가정식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '동네백반', '착한가격'],
      hours: '11:00~19:00 (확인 권장)',
      lunch: [660, 840],
      days: [1, 2, 3, 4, 5, 6],
      external: '누구나 · 동네 주민 식당',
      closed: '일요일(확인 권장)',
      pay: '카드·현금',
      parking: '가게 앞 주차',
      addr: '대전광역시 서구 도마동 15-1',
      lat: 36.3273874,
      lng: 127.371952,
      confirmed: false,
      note: ''
    },
    {
      id: 'busan-simin-lib',
      name: '부산시립시민도서관 식당',
      region: 'gyeongsang',
      sub: '부산진구 월드컵대로',
      cat: '도서관',
      price: 5500,
      menus: [
        {
          n: '정식(중식)',
          p: 5500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥·잡곡밥',
      tags: ['4찬+국', '도서관', '초저가'],
      hours: '식당 11:30~19:00 (주문 마감 18:10)',
      lunch: [690, 1140],
      days: [1, 2, 3, 4, 5, 6],
      external: '외부인 이용 가능 · 정식은 월~토 중식',
      closed: '일요일·도서관 휴관일',
      pay: '카드·현금',
      parking: '도서관 주차장',
      addr: '부산광역시 부산진구 월드컵대로 462 부산광역시립시민도서관',
      lat: 35.1832775,
      lng: 129.0500255,
      confirmed: true,
      note: '도서관 홈페이지에 월간 식단표가 올라옵니다. 저녁 6시까지 주문할 수 있습니다.'
    },
    {
      id: 'busan-joongang-lib',
      name: '부산시립중앙도서관 가온소반',
      region: 'gyeongsang',
      sub: '부산 중구 망양로',
      cat: '도서관',
      price: 5500,
      menus: [
        {
          n: '정식',
          p: 5500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '도서관', '초저가'],
      hours: '중식 11:30~14:00 (확인 권장)',
      lunch: [690, 840],
      days: [1, 2, 3, 4, 5, 6],
      external: '외부인 이용 가능',
      closed: '일요일·도서관 휴관일',
      pay: '카드·현금',
      parking: '도서관 주차장',
      addr: '부산광역시 중구 망양로193번길 146 부산광역시립중앙도서관',
      lat: 35.1101944,
      lng: 129.0272771,
      confirmed: false,
      note: '가온소반은 도서관 안 식당 이름입니다. 중구 원도심 쪽에 볼일이 있을 때 들르기 좋습니다.'
    },
    {
      id: 'busan-post',
      name: '부산우체국 구내식당',
      region: 'gyeongsang',
      sub: '부산 중구 중앙대로',
      cat: '공공기관',
      price: 6500,
      menus: [
        {
          n: '백반',
          p: 6500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '우체국'],
      hours: '외부인 중식 11:30~13:30 (확인 권장)',
      lunch: [690, 810],
      days: [1, 2, 3, 4, 5],
      external: '외부인 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '주차 어려움',
      addr: '부산광역시 중구 중앙대로 63 부산우체국',
      lat: 35.1034331,
      lng: 129.036012,
      confirmed: false,
      note: ''
    },
    {
      id: 'dongnae-gu',
      name: '동래구청 구내식당',
      region: 'gyeongsang',
      sub: '부산 동래 · 충렬대로',
      cat: '구청',
      price: 5500,
      menus: [
        {
          n: '백반',
          p: 5500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '구청', '초저가'],
      hours: '외부인 12:10~13:00',
      lunch: [730, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:10~13:00',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '구청 주차장(유료)',
      addr: '부산광역시 동래구 충렬대로237번길 93 동래구청',
      lat: 35.2050969,
      lng: 129.0837181,
      confirmed: false,
      note: ''
    },
    {
      id: 'sasang-gu',
      name: '사상구청 구내식당',
      region: 'gyeongsang',
      sub: '부산 사상 · 학감대로',
      cat: '구청',
      price: 5500,
      menus: [
        {
          n: '백반',
          p: 5500
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '구청', '초저가'],
      hours: '외부인 12:10~13:00',
      lunch: [730, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 12:10~13:00',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '구청 주차장(유료)',
      addr: '부산광역시 사상구 학감대로 242 사상구청',
      lat: 35.1523431,
      lng: 128.9913262,
      confirmed: false,
      note: ''
    },
    {
      id: 'kepco-busan',
      name: '한전 부산울산본부 구내식당',
      region: 'gyeongsang',
      sub: '부산진구 중앙대로',
      cat: '공공기관',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥·잡곡밥',
      tags: ['4찬+국', '공기업'],
      hours: '외부인 중식 12:00~13:00 (확인 권장)',
      lunch: [720, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '본부 주차장',
      addr: '부산광역시 부산진구 중앙대로666번길 43 한국전력공사 부산·울산본부',
      lat: 35.1526029,
      lng: 129.0618148,
      confirmed: false,
      note: ''
    },
    {
      id: 'kepco-daegu',
      name: '한전 대구본부 구내식당',
      region: 'gyeongsang',
      sub: '대구 달서구 성서공단로',
      cat: '공공기관',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '공기업'],
      hours: '외부인 중식 12:00~13:00',
      lunch: [720, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '본부 주차장',
      addr: '대구광역시 달서구 성서공단로 213 한국전력공사 대구본부',
      lat: 35.8359093,
      lng: 128.5061181,
      confirmed: false,
      note: ''
    },
    {
      id: 'keris',
      name: '한국교육학술정보원 구내식당',
      region: 'gyeongsang',
      sub: '대구 동구 동내로',
      cat: '공공기관',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '공공기관'],
      hours: '중식 12:00~13:00',
      lunch: [720, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '기관 주차장',
      addr: '대구광역시 동구 동내로 64 한국교육학술정보원',
      lat: 35.8762545,
      lng: 128.735776,
      confirmed: false,
      note: ''
    },
    {
      id: 'kepco-gwangju',
      name: '한전 광주전남본부 구내식당',
      region: 'jeolla',
      sub: '광주 광산구 무진대로',
      cat: '공공기관',
      price: 6000,
      menus: [
        {
          n: '백반',
          p: 6000
        }
      ],
      banchan: '1식 4찬 + 국',
      rice: '쌀밥',
      tags: ['4찬+국', '공기업'],
      hours: '외부인 중식 12:00~13:00',
      lunch: [720, 780],
      days: [1, 2, 3, 4, 5],
      external: '외부인 이용 가능',
      closed: '주말·공휴일',
      pay: '카드·현금',
      parking: '본부 주차장',
      addr: '광주광역시 광산구 무진대로 282 한국전력공사 광주전남본부',
      lat: 35.16069,
      lng: 126.8115964,
      confirmed: false,
      note: ''
    },
    {
      id: 'gp-730',
      name: '소앤돼지정식당',
      region: 'seoul',
      sub: '서울 서초구 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '한우된장전골',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 서초구 강남대로95길 55',
      lat: 37.51263,
      lng: 127.01752,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-280',
      name: '보광식당',
      region: 'seoul',
      sub: '서울 광진구 · 한식·육류',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '된장찌개',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·육류'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 광진구 아차산로 341-1',
      lat: 37.53733,
      lng: 127.08091,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-400',
      name: '조여사네집',
      region: 'seoul',
      sub: '서울 금천구 · 한식·일반',
      cat: '동네한식',
      price: 6000,
      menus: [
        {
          n: '김치찌개',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 금천구 벚꽃로 130',
      lat: 37.46681,
      lng: 126.8896,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-19882',
      name: '시골한우장터 당산점',
      region: 'seoul',
      sub: '서울 영등포구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 영등포구 당산로37길 8-1',
      lat: 37.52983,
      lng: 126.89745,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-19909',
      name: '우리한식부페식당',
      region: 'seoul',
      sub: '서울 동대문구 · 한식·일반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '한식뷔페(점심)',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 동대문구 장한로5길 41',
      lat: 37.56502,
      lng: 127.06413,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-14497',
      name: '신성식당',
      region: 'seoul',
      sub: '서울 중랑구 · 한식·찌개류',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·찌개류'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 중랑구 겸재로 202',
      lat: 37.58876,
      lng: 127.0901,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-671',
      name: '옛날무쇠솥',
      region: 'seoul',
      sub: '서울 마포구 · 한식·일반',
      cat: '동네백반',
      price: 6500,
      menus: [
        {
          n: '된장찌개백반',
          p: 6500
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 마포구 서강로1길 12-5',
      lat: 37.54895,
      lng: 126.93103,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-10510',
      name: '한식뷔페식당',
      region: 'seoul',
      sub: '서울 동작구 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '백반',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 동작구 여의대방로24길 97',
      lat: 37.49901,
      lng: 126.92544,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-857',
      name: '보라매25시해장국',
      region: 'seoul',
      sub: '서울 양천구 · 한식·일반',
      cat: '동네한식',
      price: 6000,
      menus: [
        {
          n: '돌솥비빔밥',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 양천구 신월로17길 21',
      lat: 37.5207,
      lng: 126.84175,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-18916',
      name: '순희집',
      region: 'gyeonggi',
      sub: '경기도 과천시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '부대찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 과천시 별양상가2로 20',
      lat: 37.42683,
      lng: 126.99256,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-17082',
      name: '금석오리',
      region: 'gyeonggi',
      sub: '경기도 고양시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '청국장',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 고양시 덕양구 꽃내음2길 50-2',
      lat: 37.6026,
      lng: 126.89118,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-3851',
      name: '은혜식당',
      region: 'gyeonggi',
      sub: '경기도 포천시 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '뷔페',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 포천시 내촌면 내촌로 82',
      lat: 37.78681,
      lng: 127.22907,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-17772',
      name: '집밥먹으러가자',
      region: 'gyeonggi',
      sub: '경기도 안양시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 안양시 동안구 관평로319번길 74',
      lat: 37.40469,
      lng: 126.95616,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-3146',
      name: '월매식당',
      region: 'gyeonggi',
      sub: '경기도 광명시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치두루치기',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 광명시 광명로 837',
      lat: 37.4741,
      lng: 126.85086,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-3483',
      name: '청국장이랑갈비찜',
      region: 'gyeonggi',
      sub: '경기도 안산시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '청국장',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 안산시 단원구 원포공원1로 70',
      lat: 37.30331,
      lng: 126.81032,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-14927',
      name: '영아네',
      region: 'gyeonggi',
      sub: '경기도 수원시 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '된장찌개',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 수원시 영통구 중부대로256번길 54',
      lat: 37.27233,
      lng: 127.04261,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-17240',
      name: '애경밥상',
      region: 'gyeonggi',
      sub: '경기도 의정부시 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '비빔밥',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 의정부시 흥선로 93',
      lat: 37.74262,
      lng: 127.03724,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-2171',
      name: '타박네',
      region: 'incheon',
      sub: '인천 부평구 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '가정식백반',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '인천광역시 부평구 길주로602번길 3',
      lat: 37.50678,
      lng: 126.72934,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-2201',
      name: '궁전숯불갈비',
      region: 'incheon',
      sub: '인천 서해구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '된장찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '인천광역시 서해구 석남로 66-1',
      lat: 37.50083,
      lng: 126.66903,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-4405',
      name: '행복한두부',
      region: 'gangwon',
      sub: '강원 춘천시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '두부찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '강원특별자치도 춘천시 둥지길 4',
      lat: 37.87475,
      lng: 127.73537,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-3959',
      name: '도리식당',
      region: 'gangwon',
      sub: '강원 강릉시 · 한식·일반',
      cat: '동네한식',
      price: 6500,
      menus: [
        {
          n: '김치찌개',
          p: 6500
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '강원특별자치도 강릉시 지변길 16',
      lat: 37.77332,
      lng: 128.87324,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-16609',
      name: '대장금식당',
      region: 'gangwon',
      sub: '강원 영월군 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '된장찌개',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '강원특별자치도 영월군 영월읍 단종로15번길 4',
      lat: 37.18509,
      lng: 128.46802,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-4026',
      name: '석촌',
      region: 'gangwon',
      sub: '강원 동해시 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '비빔밥',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '강원특별자치도 동해시 천곡1길 43',
      lat: 37.52613,
      lng: 129.11102,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-10357',
      name: '고기서고기',
      region: 'gangwon',
      sub: '강원 철원군 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '강원특별자치도 철원군 갈말읍 두루미로 88',
      lat: 38.18434,
      lng: 127.32163,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-10175',
      name: '한아름식당',
      region: 'chungcheong',
      sub: '세종특별자치시 연동면 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '된장찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '세종특별자치시 연동면 태산로 60',
      lat: 36.5291,
      lng: 127.35145,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-10167',
      name: '대신식당',
      region: 'chungcheong',
      sub: '세종특별자치시 연서면 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '세종특별자치시 연서면 당산로 349',
      lat: 36.56284,
      lng: 127.28264,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-4878',
      name: '용화동엄마백반',
      region: 'chungcheong',
      sub: '충청남도 아산시 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '백반',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '충청남도 아산시 시민로208번길 17',
      lat: 36.76774,
      lng: 126.99535,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-14453',
      name: '신공주식당',
      region: 'chungcheong',
      sub: '충청남도 공주시 · 한식·일반',
      cat: '동네한식',
      price: 6000,
      menus: [
        {
          n: '콩나물밥',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '충청남도 공주시 먹자2길 18',
      lat: 36.45602,
      lng: 127.12375,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-5010',
      name: '대지식당',
      region: 'chungcheong',
      sub: '충청남도 홍성군 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '충청남도 홍성군 구항면 구항길 86',
      lat: 36.58778,
      lng: 126.60799,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-4553',
      name: '오목식당',
      region: 'chungcheong',
      sub: '충청북도 영동군 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '추어탕',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '충청북도 영동군 영동읍 부용5길 11',
      lat: 36.17417,
      lng: 127.77266,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-4671',
      name: '양양손만두',
      region: 'chungcheong',
      sub: '충청북도 진천군 · 한식·일반',
      cat: '동네한식',
      price: 6000,
      menus: [
        {
          n: '콩나물밥',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '충청북도 진천군 진천읍 원덕로 390',
      lat: 36.8595,
      lng: 127.45038,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-4538',
      name: '수한식당',
      region: 'chungcheong',
      sub: '충청북도 보은군 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '백반(1인)',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '충청북도 보은군 보은읍 삼산로2길 12',
      lat: 36.48553,
      lng: 127.72041,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-13340',
      name: '내고향식당',
      region: 'jeolla',
      sub: '전남광주통합 여수시 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '비빔밥(점심)',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '전남광주통합특별시 여수시 어항로 13-1',
      lat: 34.73251,
      lng: 127.72016,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-15268',
      name: '남산골 식당',
      region: 'jeolla',
      sub: '전남광주통합 영광군 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '청국장 백반',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '전남광주통합특별시 영광군 대마면 동삼로9길 29',
      lat: 35.29118,
      lng: 126.58507,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-13494',
      name: '북동기사식당',
      region: 'jeolla',
      sub: '전남광주통합 북구 · 한식·일반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '전남광주통합특별시 북구 제봉로 258',
      lat: 35.15759,
      lng: 126.9119,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-17284',
      name: '옛날두부',
      region: 'jeolla',
      sub: '전남광주통합 화순군 · 한식·일반',
      cat: '동네한식',
      price: 7800,
      menus: [
        {
          n: '순두부찌개',
          p: 7800
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '전남광주통합특별시 화순군 화순읍 시장길 33',
      lat: 35.05868,
      lng: 126.98303,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-15997',
      name: '향촌',
      region: 'jeolla',
      sub: '전북 전주시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '전북특별자치도 전주시 덕진구 숲정이4길 3',
      lat: 35.82909,
      lng: 127.1327,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-7260',
      name: '예촌',
      region: 'jeolla',
      sub: '전북 김제시 · 한식·면류',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '비빔밥',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·면류'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '전북특별자치도 김제시 금구면 금구로 43-1',
      lat: 35.77442,
      lng: 127.01084,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-5475',
      name: '밀과보리',
      region: 'jeolla',
      sub: '전북 진안군 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '보리비빔밥',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '전북특별자치도 진안군 진안읍 시장1길 16',
      lat: 35.79262,
      lng: 127.42949,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-1513',
      name: '참숯마을',
      region: 'gyeongsang',
      sub: '부산 연제구 · 한식·육류',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '제육',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·육류'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '부산광역시 연제구 월드컵대로111번길 6-8',
      lat: 35.18431,
      lng: 129.08207,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-1434',
      name: '시골집',
      region: 'gyeongsang',
      sub: '부산 서구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '부산광역시 서구 구덕로193번길 22-21',
      lat: 35.10242,
      lng: 129.01842,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-16299',
      name: '행복식당',
      region: 'gyeongsang',
      sub: '부산 강서구 · 한식·일반',
      cat: '동네백반',
      price: 6000,
      menus: [
        {
          n: '정식',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '부산광역시 강서구 대저로89번가길 27-12',
      lat: 35.2181,
      lng: 128.96459,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-19400',
      name: '정식당 주리네',
      region: 'gyeongsang',
      sub: '부산 남구 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '한식뷔페',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '부산광역시 남구 우암로104번길 29',
      lat: 35.11903,
      lng: 129.08215,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-1807',
      name: '아름식당',
      region: 'gyeongsang',
      sub: '대구 달서구 · 한식·일반',
      cat: '동네한식',
      price: 7500,
      menus: [
        {
          n: '된장찌개',
          p: 7500
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '대구광역시 달서구 파도고개로 198',
      lat: 35.85727,
      lng: 128.56571,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-1887',
      name: '팔공식당',
      region: 'gyeongsang',
      sub: '대구 동구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '돌솥비빔밥',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '대구광역시 동구 송라로32길 5',
      lat: 35.88068,
      lng: 128.61505,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-13722',
      name: '현대식당',
      region: 'gyeongsang',
      sub: '대구 북구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '비빔밥과 된장찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '대구광역시 북구 경진로1길 68',
      lat: 35.89328,
      lng: 128.61919,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-17301',
      name: '할매보리밥',
      region: 'gyeongsang',
      sub: '경상남도 양산시 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '순두부찌개',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상남도 양산시 양산역6길 17',
      lat: 35.33743,
      lng: 129.02776,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-6068',
      name: '고향식당',
      region: 'gyeongsang',
      sub: '경상북도 문경시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '순두부',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상북도 문경시 호서로 61',
      lat: 36.60005,
      lng: 128.20095,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-6399',
      name: '세명식당',
      region: 'gyeongsang',
      sub: '경상북도 포항시 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '정식',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상북도 포항시 남구 새천년대로474번길 20',
      lat: 36.01657,
      lng: 129.34883,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-6051',
      name: '다미한식',
      region: 'gyeongsang',
      sub: '경상북도 김천시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '된장찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상북도 김천시 부곡맛고을2길 51-7',
      lat: 36.12479,
      lng: 128.09233,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-2953',
      name: '삼미식당',
      region: 'gyeongsang',
      sub: '울산 북구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '울산광역시 북구 염포로 557',
      lat: 35.54191,
      lng: 129.38566,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-2995',
      name: '엄마네뷔페',
      region: 'gyeongsang',
      sub: '울산 중구 · 한식·면류',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '정식',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·면류', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '울산광역시 중구 당산4길 22',
      lat: 35.5537,
      lng: 129.31059,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-18084',
      name: '신수연',
      region: 'jeju',
      sub: '제주 제주시 · 한식·일반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '정식',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '제주특별자치도 제주시 서광로20길 4',
      lat: 33.49928,
      lng: 126.52181,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-7197',
      name: '착한제주고등어',
      region: 'jeju',
      sub: '제주 동문로 · 한식·일반',
      cat: '동네백반',
      price: 6000,
      menus: [
        {
          n: '고등어구이정식',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '제주특별자치도 동문로 11길 5',
      lat: 33.51359,
      lng: 126.53122,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-11864',
      name: '또옵서식당',
      region: 'jeju',
      sub: '제주 제주시 · 한식·일반',
      cat: '동네한식',
      price: 6000,
      menus: [
        {
          n: '된장찌개',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '제주특별자치도 제주시 번영로 459',
      lat: 33.49226,
      lng: 126.59149,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-17307',
      name: '가보리식당',
      region: 'gyeongsang',
      sub: '경상남도 산청군 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '수제비',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상남도 산청군 산청읍 중앙로 19',
      lat: 35.41558,
      lng: 127.87693,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-11858',
      name: '명진밥상',
      region: 'gyeongsang',
      sub: '경상남도 고성군 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '정식',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상남도 고성군 고성읍 송학고분로 20-10',
      lat: 34.97971,
      lng: 128.29452,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-6882',
      name: '솔마을',
      region: 'gyeongsang',
      sub: '경상남도 함안군 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상남도 함안군 칠원읍 원서로 16',
      lat: 35.30789,
      lng: 128.51805,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-6687',
      name: '서부순두부식당',
      region: 'gyeongsang',
      sub: '경상남도 밀양시 · 한식·일반',
      cat: '동네백반',
      price: 6000,
      menus: [
        {
          n: '정식',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경상남도 밀양시 무안면 사명로 498',
      lat: 35.4691,
      lng: 128.65169,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-14012',
      name: '옹진찰밥',
      region: 'incheon',
      sub: '인천 제물포구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '소라된장찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '인천광역시 제물포구 제물량로306번길 45',
      lat: 37.47676,
      lng: 126.61796,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-13018',
      name: '소문난식당',
      region: 'incheon',
      sub: '인천 미추홀구 · 한식·일반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '인천광역시 미추홀구 독정이로 94',
      lat: 37.46387,
      lng: 126.65086,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-15422',
      name: '나무젓가락',
      region: 'gyeongsang',
      sub: '부산 연제구 · 한식·일반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '정식',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '부산광역시 연제구 과정로348번길 49',
      lat: 35.19275,
      lng: 129.09192,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-1506',
      name: '민수네집',
      region: 'gyeongsang',
      sub: '부산 연제구 · 한식·육류',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·육류', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '부산광역시 연제구 마곡천로 32',
      lat: 35.17174,
      lng: 129.08701,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-15609',
      name: '오마식당',
      region: 'gyeongsang',
      sub: '부산 영도구 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '순두부찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '부산광역시 영도구 일산봉로 97',
      lat: 35.09045,
      lng: 129.06568,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-16156',
      name: '명성식당',
      region: 'seoul',
      sub: '서울 동대문구 · 한식·일반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 동대문구 무학로 142-2',
      lat: 37.57699,
      lng: 127.03083,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-507',
      name: '명물식당',
      region: 'seoul',
      sub: '서울 동대문구 · 한식·일반',
      cat: '동네백반',
      price: 7000,
      menus: [
        {
          n: '백반',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '서울특별시 동대문구 답십리로51길 8-4',
      lat: 37.57325,
      lng: 127.05874,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-16745',
      name: '가정식백반본점',
      region: 'gyeonggi',
      sub: '경기도 평택시 · 한식·일반',
      cat: '동네백반',
      price: 8000,
      menus: [
        {
          n: '가정식백반',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반', '백반·정식'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 평택시 서정역로 35-3',
      lat: 37.05723,
      lng: 127.0556,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-10283',
      name: '새서울손두부',
      region: 'gyeonggi',
      sub: '경기도 과천시 · 한식·일반',
      cat: '동네한식',
      price: 7000,
      menus: [
        {
          n: '김치찌개',
          p: 7000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 과천시 별양상가2로 20',
      lat: 37.42683,
      lng: 126.99256,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-15726',
      name: '안성집',
      region: 'gyeonggi',
      sub: '경기도 안성시 · 한식·일반',
      cat: '동네한식',
      price: 6000,
      menus: [
        {
          n: '선지국밥',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '경기도 안성시 시장길 37',
      lat: 37.00663,
      lng: 127.27035,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-7176',
      name: '일호생구이',
      region: 'jeju',
      sub: '제주 제주시 · 한식·일반',
      cat: '동네한식',
      price: 6000,
      menus: [
        {
          n: '김치찌개',
          p: 6000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '제주특별자치도 제주시 용문로 146',
      lat: 33.50772,
      lng: 126.50971,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-3961',
      name: '뒷골',
      region: 'gangwon',
      sub: '강원 강릉시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '된장찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '강원특별자치도 강릉시 사임당로61번길 18',
      lat: 37.75167,
      lng: 128.8601,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    },
    {
      id: 'gp-5096',
      name: '대성식당',
      region: 'chungcheong',
      sub: '충청남도 당진시 · 한식·일반',
      cat: '동네한식',
      price: 8000,
      menus: [
        {
          n: '김치찌개',
          p: 8000
        }
      ],
      banchan: '대표 메뉴만 공개 · 반찬 구성은 미확인',
      rice: '미확인',
      tags: ['착한가격업소', '한식·일반'],
      hours: '확인되지 않음 — 방문 전 전화 확인',
      hoursUnknown: true,
      lunch: null,
      days: [],
      external: '누구나 이용 (일반 음식점)',
      closed: '미확인',
      pay: '미확인',
      parking: '미확인',
      addr: '충청남도 당진시 당진시장길 77',
      lat: 36.89003,
      lng: 126.62849,
      confirmed: false,
      src: '행안부 착한가격업소 지정 현황 (2026-09-30)',
      note: '행안부·지자체가 지정한 착한가격업소입니다. 가격은 지정 당시 대표 메뉴 가격이라 인상됐을 수 있으니 방문 전 전화로 확인하세요.'
    }
  ]
};
