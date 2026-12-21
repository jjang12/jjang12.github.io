/* 사이트 공통 설정: 메뉴·배너·블로그 소개는 여기만 고치면 전체 페이지에 반영됩니다.
   새 도구를 추가할 때는 groups 의 알맞은 묶음에 한 줄 넣고, index.html 카드와 sitemap.xml 에도 추가하세요.
   도구별 '관련 블로그 글'을 고르는 단어는 .github/scripts/build_posts.py 의 TOOLS 에 있습니다. */
const SITE = {
  name: '짱툴',
  groups: [
    {name: '글자·단어', icon: 'type', tone: 'violet', items: [
      {p: '/hanbang/', t: '한방단어', i: 'target'},
      {p: '/wordchain/', t: '끝말잇기 대결', i: 'swords'},
      {p: '/symbols/', t: '특수문자', i: 'omega'},
      {p: '/count/', t: '글자수 세기', i: 'letter-text'},
      {p: '/typo/', t: '한영 변환', i: 'languages'},
      {p: '/romanize/', t: '여권 영문 이름', i: 'book-user'},
      {p: '/fonts/', t: '인스타 글씨체', i: 'case-sensitive'},
      {p: '/tts/', t: '글자 음성 변환(TTS)', i: 'volume-2'},
    ]},
    {name: '이미지·PDF', icon: 'layers', tone: 'sky', items: [
      {p: '/image/', t: '이미지 변환', i: 'image'},
      {p: '/heic/', t: 'HEIC→JPG', i: 'file-image'},
      {p: '/img2pdf/', t: '이미지→PDF', i: 'file-output'},
      {p: '/pdf-merge/', t: 'PDF 합치기', i: 'files'},
      {p: '/pdf2img/', t: 'PDF→JPG', i: 'images'},
      {p: '/qr/', t: 'QR 코드', i: 'qr-code'},
      {p: '/barcode/', t: '바코드 생성기', i: 'barcode'},
    ]},
    {name: '날짜·시간', icon: 'calendar', tone: 'amber', items: [
      {p: '/age/', t: '만 나이', i: 'cake'},
      {p: '/dday/', t: '날짜·D-day', i: 'calendar-days'},
      {p: '/lunar/', t: '음력 양력 변환', i: 'moon'},
      {p: '/holidays/', t: '공휴일 달력', i: 'calendar-heart'},
      {p: '/timer/', t: '타이머·스톱워치', i: 'timer'},
      {p: '/time-calc/', t: '시간 계산기', i: 'clock-plus'},
      {p: '/49jae/', t: '49재 날짜', i: 'flower-2'},
    ]},
    {name: '월급·세금', icon: 'receipt', tone: 'green', items: [
      {p: '/salary/', t: '연봉 실수령액', i: 'wallet'},
      {p: '/severance/', t: '퇴직금', i: 'briefcase'},
      {p: '/hourly/', t: '시급·주휴수당', i: 'clock'},
      {p: '/unemployment/', t: '실업급여', i: 'hand-coins'},
      {p: '/vat/', t: '부가세', i: 'calculator'},
      {p: '/annual-leave/', t: '연차수당', i: 'calendar-days'},
      {p: '/year-end-tax/', t: '연말정산 환급', i: 'receipt'},
      {p: '/acquisition-tax/', t: '취득세', i: 'house'},
      {p: '/capital-gains-tax/', t: '양도소득세', i: 'trending-down'},
      {p: '/jongbu-tax/', t: '종부세', i: 'landmark'},
      {p: '/gift-tax/', t: '증여세', i: 'handshake'},
    ]},
    {name: '대출·금융', icon: 'landmark', tone: 'teal', items: [
      {p: '/loan/', t: '대출 이자', i: 'percent'},
      {p: '/savings/', t: '예금·적금 이자', i: 'piggy-bank'},
      {p: '/dsr/', t: 'DSR·LTV 대출 한도', i: 'gauge'},
      {p: '/exchange/', t: '환율 계산기', i: 'circle-dollar-sign'},
      {p: '/customs/', t: '관세(해외직구)', i: 'plane'},
      {p: '/money/', t: '금액 한글', i: 'banknote'},
      {p: '/liquidation/', t: '청산가·펀딩비', i: 'chart-candlestick'},
      {p: '/car-loan/', t: '자동차 할부', i: 'car'},
      {p: '/prepayment/', t: '중도상환수수료', i: 'coins'},
      {p: '/stock-avg/', t: '물타기·평단가', i: 'trending-down'},
    ]},
    {name: '생활', icon: 'house', tone: 'rose', items: [
      {p: '/bmi/', t: 'BMI·비만도', i: 'heart-pulse'},
      {p: '/bmr/', t: '기초대사량', i: 'flame'},
      {p: '/ovulation/', t: '배란일', i: 'baby'},
      {p: '/pregnancy/', t: '임신 주차·출산 예정일', i: 'heart'},
      {p: '/period/', t: '생리주기', i: 'droplet'},
      {p: '/pyeong/', t: '평수 변환', i: 'ruler'},
      {p: '/brokerage/', t: '중개보수(복비)', i: 'handshake'},
      {p: '/unit/', t: '단위 변환', i: 'arrow-left-right'},
      {p: '/power/', t: '전기요금', i: 'plug-zap'},
      {p: '/parcel/', t: '택배 조회', i: 'package'},
      {p: '/discount/', t: '할인율·퍼센트', i: 'tag'},
      {p: '/ratio/', t: '비율 계산기', i: 'scale'},
      {p: '/gpa/', t: '학점 계산기', i: 'graduation-cap'},
      {p: '/zipcode/', t: '우편번호·영문주소', i: 'mailbox'},
      {p: '/myip/', t: '내 아이피 확인', i: 'globe'},
    ]},
    {name: '랜덤·게임', icon: 'dices', tone: 'orange', items: [
      {p: '/ladder/', t: '사다리게임', i: 'shuffle'},
      {p: '/lots/', t: '제비뽑기', i: 'ticket'},
      {p: '/lotto/', t: '로또 번호·당첨번호', i: 'clover'},
      {p: '/roulette/', t: '룰렛 돌리기', i: 'pie-wheel'},
      {p: '/reaction/', t: '반응속도 테스트', i: 'mouse-pointer-click'},
    ]},
  ],
  /* 짱툴 뉴스픽(좌측 메뉴 맨 아래, 「전체 도구」와 같은 높이). 기사 목록은 assets/news.json(맥이 4시간마다 갱신),
     정적 페이지는 .github/scripts/build_news.py 가 만든다. 분야 주소(p)는 build_news.py·news.json 의 slug 와 같아야 한다. */
  news: {title: '짱툴 뉴스픽', p: '/news/', cats: [
    {p: '/news/', t: '인기 뉴스 TOP 20'},
    {p: '/news/humor/', t: '유머/이슈'},
    {p: '/news/story/', t: '스토리'},
    {p: '/news/entertain/', t: '연예가화제'},
    {p: '/news/tv/', t: 'TV연예'},
    {p: '/news/kmusic/', t: 'K-뮤직'},
    {p: '/news/world-star/', t: '해외연예'},
    {p: '/news/society/', t: '사회'},
    {p: '/news/incident/', t: '사건사고'},
    {p: '/news/life/', t: '생활픽'},
  ]},
  /* 패밀리 사이트(12-03) — 왼쪽 메뉴·꼬리말. 아이콘은 assets/img/family-*.(svg|png) */
  family: [
    {key: 'tipkr', url: 'https://tipkr.com/', name: '팁KR', desc: '스마트폰·PC 설정, 앱·AI 사용법과 오류 해결을 순서대로 따라 하게 정리합니다.', short: 'IT 설정·오류 해결', tags: ['스마트폰', 'PC·앱', 'AI'], img: '/assets/img/family-tipkr.png'},
    {key: 'lifecube', url: 'https://lifecube.kr/', name: '라이프큐브', desc: '지원금·복지·세금·제도처럼 신청하고 챙겨야 할 생활 정보를 표로 정리합니다.', short: '지원금·생활 정보', tags: ['지원금', '세금·제도', '생활'], img: '/assets/img/family-lifecube.png'},
    {key: 'jjangbot', url: 'https://jjangbot.com/', name: '짱봇', desc: '오늘 할인 중인 상품 가격과 여행 패키지 특가를 매일 모아 비교합니다.', short: '할인 상품·여행 특가', tags: ['할인 상품', '가격 비교', '여행'], img: '/assets/img/family-jjangbot.svg'},
  ],
  blogs: {
    kkultiplab: {url: 'https://blog.naver.com/kkultiplab', name: '생활의 꿀팁정보', tags: ['생활·건강', '정부지원', '여행·축제'],
      desc: '건강, 생활, 정부 지원 제도처럼 일상에 바로 쓰는 정보를 직접 확인해서 정리합니다.'},
    jisik_plus: {url: 'https://blog.naver.com/jisik_plus', name: '짱투의 지식플러스', tags: ['IT기기', '앱·AI', '신차 정보'],
      desc: '스마트폰·PC 활용법, 유용한 앱과 AI, 새로 나온 기기와 자동차 정보를 쉽게 풀어 씁니다.'},
    aicoinlab: {url: 'https://blog.naver.com/aicoinlab', name: '머니버그의 존버노트', tags: ['금리·예적금', '코인', '재테크'],
      desc: '코인·주식·부동산에 직접 투자하며 공부한 시장 이야기와 금리·재테크 정보를 기록합니다.'},
  },
  /* 배너 HTML. 비워 두면('') 그 위치에는 배너가 나오지 않습니다.
     'NEWS' 는 인기 뉴스 TOP 20(넓은 화면 오른쪽, news.json 이 없으면 안 보임)입니다. 12-08 부터 뉴스픽 페이지(/news/…)에서만 뜨고,
     그 밖의 페이지 오른쪽 칸에는 rail 배너만 나옵니다(아래 newsLists). 블로그 글 목록('POSTS')은 2026-10-31 없앴습니다.
     쿠팡 파트너스 코드를 넣을 때는 아래 coupang 을 true 로 바꾸면 고지 문구가 함께 표시됩니다. */
  banners: {
    top: '',
    right: 'NEWS',
    /* 12-03 쿠팡 파트너스 배너(짱봇과 같은 캐러셀) — 도구 아래·패밀리 사이트 카드 위. 계산기 위엔 안 둔다(도구 쓰기 방해) */
    /* 12-03 쿠팡 다이내믹 배너 300×250 — 넓은 화면 오른쪽 칸 맨 위(인기 뉴스 위). g.js 는 document.write 라 같은 위젯 iframe 주소로 */
    rail: '<iframe src="https://ads-partners.coupang.com/widgets.html?id=1061867&amp;template=carousel&amp;trackingCode=AF4811295&amp;subId=&amp;width=300&amp;height=250&amp;tsource=" width="300" height="250" frameborder="0" scrolling="no" referrerpolicy="unsafe-url" loading="lazy" title="쿠팡 추천 상품" style="display:block;border:0"></iframe>',
    /* 12-04 도구 결과 밑 — 폰 300×250(PC 는 bottom 과 같은 680×140 을 분야별 id 로) */
    mid: '<iframe src="https://ads-partners.coupang.com/widgets.html?id=1061867&amp;template=carousel&amp;trackingCode=AF4811295&amp;subId=&amp;width=300&amp;height=250&amp;tsource=" width="300" height="250" frameborder="0" scrolling="no" referrerpolicy="unsafe-url" loading="lazy" title="쿠팡 추천 상품" style="display:block;border:0;margin:0 auto;max-width:100%"></iframe>',
    bottom: '<iframe src="https://ads-partners.coupang.com/widgets.html?id=1061540&amp;template=carousel&amp;trackingCode=AF4811295&amp;subId=&amp;width=680&amp;height=140&amp;tsource=" width="680" height="140" frameborder="0" scrolling="no" referrerpolicy="unsafe-url" loading="lazy" title="쿠팡 추천 상품" style="width:100%;max-width:680px;display:block;border:0"></iframe>',
  },
  /* 12-03 아래 배너를 도구 분야별로 바꿔 끼움(쿠팡 위젯 id, 같은 680×140 캐러셀) — 없는 분야는 banners.bottom 그대로 */
  bottomBy: {'이미지·PDF': 1061878, '월급·세금': 1061880, '대출·금융': 1061880},
  coupang: true,
  /* 12-21 🔥 핫딜방 그림 배너(카톡 오픈채팅) — 도구 결과 바로 밑(쿠팡 배너 다음), 첫 화면은 패밀리 사이트 위. 끄려면 deal: '' */
  deal: 'https://open.kakao.com/o/ptsn8h2i',
  /* 12-08 도구 페이지·첫 화면의 뉴스 목록을 껐다 — 오른쪽 「인기 뉴스 TOP 20」, 도구 아래 「추천 뉴스」 5개, 첫 화면 「추천 뉴스」.
     뉴스는 왼쪽 메뉴 「짱툴 뉴스픽」으로 들어간 /news/… 안에서만 보인다. true 로 바꾸면 예전처럼 모든 페이지에 다시 뜬다. */
  newsLists: false,
  /* 12-08 뉴스 목록이 빠진 세 자리를 도구 쪽 내용으로 채움 — 하나씩 false 로 끌 수 있다.
     next: 도구 아래 「이어서 쓰면 좋은 도구」 · today: 오른쪽 칸 「오늘」(다가오는 날·환율·로또) · recent: 오른쪽 칸 「최근 쓴 도구」 · season: 첫 화면 「○월에 쓸 일 많은 도구」.
     오른쪽 칸은 1440px 이상에서만 보이고, 그때만 자료(dday/upcoming.json · assets/rates.json · lotto/latest.json)를 받는다 */
  fill: {next: true, today: true, recent: true, season: true},
  /* 이어서 쓰면 좋은 도구: 도구 주소 → [다음 도구 주소, 한 줄 이유] 3개.
     이유는 그 도구가 실제로 해 주는 일만 적는다(숫자·제도 단정 없이). 도구를 더하거나 빼면 이 표도 같이 고친다 — 표에 없는 도구는 이 칸이 안 뜬다 */
  next: {
    '/hanbang/': [['/wordchain/', '찾은 단어로 컴퓨터와 대결'], ['/roulette/', '진 사람 벌칙은 돌림판으로'], ['/ladder/', '순서·벌칙을 사다리로 정하기']],
    '/wordchain/': [['/hanbang/', '막힐 때 쓸 한방단어 찾기'], ['/reaction/', '한 판 더, 반응속도 겨루기'], ['/roulette/', '진 사람 벌칙은 돌림판으로']],
    '/symbols/': [['/fonts/', '영어를 꾸밈 글씨체로 바꾸기'], ['/count/', '쓴 글의 글자 수·바이트 세기'], ['/typo/', '한영키 잘못 누른 글 되돌리기']],
    '/count/': [['/typo/', '한영키 잘못 누른 글 되돌리기'], ['/symbols/', '글에 넣을 특수문자 복사'], ['/tts/', '쓴 글을 소리로 들으며 검토']],
    '/typo/': [['/count/', '고친 글의 글자 수 세기'], ['/symbols/', '자판에 없는 특수문자 복사'], ['/romanize/', '한글 이름의 영문 표기 확인']],
    '/romanize/': [['/zipcode/', '해외 배송용 영문 주소 만들기'], ['/exchange/', '여행 전 환전 금액 계산'], ['/customs/', '해외직구 관세·부가세 어림']],
    '/fonts/': [['/symbols/', '프로필에 넣을 특수문자 복사'], ['/count/', '소개 글 글자 수 맞추기'], ['/qr/', '내 프로필 링크를 QR 코드로']],
    '/tts/': [['/count/', '읽을 글의 글자 수 세기'], ['/typo/', '한영키 잘못 누른 글 되돌리기'], ['/timer/', '읽는 시간을 스톱워치로 재기']],
    '/image/': [['/heic/', '아이폰 HEIC 사진을 JPG로'], ['/img2pdf/', '사진 여러 장을 PDF 하나로'], ['/ratio/', '화면 비율에 맞는 크기 계산']],
    '/heic/': [['/image/', '바꾼 사진 용량·크기 줄이기'], ['/img2pdf/', '사진 여러 장을 PDF 하나로'], ['/pdf-merge/', '만든 PDF를 다른 PDF와 합치기']],
    '/img2pdf/': [['/pdf-merge/', '만든 PDF를 다른 PDF와 합치기'], ['/image/', '넣기 전에 사진 용량 줄이기'], ['/heic/', '아이폰 HEIC 사진은 먼저 JPG로']],
    '/pdf-merge/': [['/pdf2img/', '합친 PDF를 페이지별 이미지로'], ['/img2pdf/', '사진·스캔본을 PDF로 만들기'], ['/image/', '첨부할 사진 용량 줄이기']],
    '/pdf2img/': [['/image/', '꺼낸 이미지 형식·용량 바꾸기'], ['/img2pdf/', '고른 이미지만 다시 PDF로'], ['/pdf-merge/', 'PDF 여러 개를 하나로 합치기']],
    '/qr/': [['/barcode/', '상품용 바코드 만들기'], ['/image/', 'QR 이미지 형식·크기 바꾸기'], ['/img2pdf/', 'QR 이미지를 인쇄용 PDF로']],
    '/barcode/': [['/qr/', '링크·글은 QR 코드로'], ['/image/', '바코드 이미지 형식 바꾸기'], ['/vat/', '상품 가격의 공급가액·부가세']],
    '/age/': [['/dday/', '생일·기념일까지 남은 날 세기'], ['/lunar/', '음력 생일을 양력 날짜로'], ['/bmr/', '나이·키·몸무게로 하루 칼로리']],
    '/dday/': [['/holidays/', '그 사이 공휴일·연휴 확인'], ['/age/', '만 나이와 다음 생일까지 남은 날'], ['/time-calc/', '시간 단위로 더하고 빼기']],
    '/lunar/': [['/age/', '연 나이·띠와 다음 생일까지'], ['/dday/', '그 날짜까지 남은 날 세기'], ['/49jae/', '초재부터 막재·첫 기일 날짜']],
    '/holidays/': [['/annual-leave/', '내 발생 연차 개수 확인'], ['/dday/', '연휴까지 남은 날 세기'], ['/exchange/', '연휴 여행 전 환전 금액 계산']],
    '/timer/': [['/time-calc/', '잰 시간 더하고 빼기'], ['/lots/', '발표 순서·팀 나누기'], ['/reaction/', '쉬는 김에 반응속도 재 보기']],
    '/time-calc/': [['/hourly/', '일한 시간으로 주휴수당·월급 환산'], ['/timer/', '남은 시간을 타이머로 맞추기'], ['/dday/', '날짜 단위 차이 계산']],
    '/49jae/': [['/lunar/', '음력 기일을 양력 날짜로'], ['/dday/', '재 날짜까지 남은 날 세기'], ['/holidays/', '그날이 공휴일·연휴인지 확인']],
    '/salary/': [['/year-end-tax/', '카드·연금저축 공제로 환급액 어림'], ['/severance/', '지금 그만두면 퇴직금은 얼마'], ['/dsr/', '내 연봉으로 받는 대출 한도']],
    '/severance/': [['/unemployment/', '퇴사 뒤 받을 실업급여 계산'], ['/annual-leave/', '못 쓴 연차의 수당 계산'], ['/savings/', '퇴직금을 예금하면 이자는']],
    '/hourly/': [['/salary/', '4대보험 떼고 받는 실수령액'], ['/time-calc/', '일한 시간 합계 내기'], ['/annual-leave/', '발생 연차 개수와 연차수당']],
    '/unemployment/': [['/severance/', '퇴직금과 세후 금액 계산'], ['/annual-leave/', '못 쓴 연차의 수당 계산'], ['/salary/', '새 연봉의 월 실수령액 확인']],
    '/vat/': [['/money/', '계약서·영수증용 금액 한글 표기'], ['/discount/', '할인가·증감률 퍼센트 계산'], ['/customs/', '수입 물품 관세·부가세 어림']],
    '/annual-leave/': [['/holidays/', '연차 붙여 쓰기 좋은 날 찾기'], ['/severance/', '퇴사할 때 받을 퇴직금 계산'], ['/salary/', '월 실수령액과 공제 내역']],
    '/year-end-tax/': [['/salary/', '월 실수령액과 공제 내역'], ['/savings/', '환급금을 적금하면 이자는'], ['/annual-leave/', '남은 연차의 수당 계산']],
    '/acquisition-tax/': [['/brokerage/', '같이 드는 중개보수(복비)'], ['/loan/', '주택 대출 월 상환액과 총이자'], ['/dsr/', '받을 수 있는 대출 한도']],
    '/capital-gains-tax/': [['/brokerage/', '팔 때 드는 중개보수(복비)'], ['/jongbu-tax/', '계속 보유하면 종부세는 얼마'], ['/gift-tax/', '증여하면 세금은 얼마인지']],
    '/jongbu-tax/': [['/capital-gains-tax/', '팔 경우의 양도소득세 계산'], ['/gift-tax/', '증여할 경우의 증여세 계산'], ['/acquisition-tax/', '한 채 더 살 때의 취득세']],
    '/gift-tax/': [['/capital-gains-tax/', '집을 팔 경우의 양도소득세'], ['/savings/', '받은 돈을 예금하면 이자는'], ['/money/', '계약서에 쓸 금액 한글 표기']],
    '/loan/': [['/dsr/', '소득으로 보는 대출 한도(DSR)'], ['/prepayment/', '미리 갚을 때 수수료와 아낄 이자'], ['/car-loan/', '차를 할부로 사면 월 할부금은']],
    '/savings/': [['/loan/', '대출 이자와 견줘 보기'], ['/year-end-tax/', '연금저축 공제와 환급액 어림'], ['/discount/', '증감률·퍼센트 계산']],
    '/dsr/': [['/loan/', '그 한도로 빌리면 월 상환액은'], ['/acquisition-tax/', '집 살 때 내는 취득세'], ['/salary/', '연봉의 월 실수령액 확인']],
    '/exchange/': [['/customs/', '해외직구 관세·부가세 어림'], ['/unit/', '파운드·인치·화씨 단위 환산'], ['/romanize/', '여권 신청 전 이름 로마자 표기']],
    '/customs/': [['/exchange/', '달러 결제액을 원화로'], ['/zipcode/', '배송지에 쓸 영문 주소 만들기'], ['/parcel/', '송장번호로 배송 조회']],
    '/money/': [['/vat/', '공급가액과 부가세 나누기'], ['/brokerage/', '계약할 때 중개보수(복비)'], ['/symbols/', '₩·㎡ 같은 특수문자 복사']],
    '/liquidation/': [['/stock-avg/', '추가 매수 뒤 평단가 계산'], ['/exchange/', '달러 금액을 원화로 환산'], ['/discount/', '증감률·퍼센트 계산']],
    '/car-loan/': [['/loan/', '은행 대출로 사면 이자는'], ['/prepayment/', '미리 갚을 때 수수료 계산'], ['/dsr/', '할부를 넣은 대출 한도 확인']],
    '/prepayment/': [['/loan/', '남은 대출의 월 상환액과 총이자'], ['/savings/', '갚는 대신 예금하면 이자는'], ['/dsr/', '갚은 뒤 대출 한도 다시 계산']],
    '/stock-avg/': [['/discount/', '증감률·퍼센트 계산'], ['/liquidation/', '레버리지 포지션 청산가 계산'], ['/exchange/', '달러 주식 금액을 원화로']],
    '/bmi/': [['/bmr/', '하루에 쓰는 칼로리 계산'], ['/unit/', '파운드·인치를 kg·cm로'], ['/timer/', '운동·휴식 시간 재기']],
    '/bmr/': [['/bmi/', '비만도와 정상 체중 범위'], ['/timer/', '운동·휴식 시간 재기'], ['/unit/', '파운드·온스를 kg·g으로']],
    '/ovulation/': [['/period/', '생리 예정일 6개월치 보기'], ['/pregnancy/', '오늘이 임신 몇 주 며칠인지 확인'], ['/dday/', '예정일까지 남은 날 세기']],
    '/pregnancy/': [['/lunar/', '예정일의 음력 날짜와 띠'], ['/bmi/', '임신 전 체중의 BMI 확인'], ['/dday/', '검사일까지 남은 날 세기']],
    '/period/': [['/ovulation/', '배란일·가임기 따로 보기'], ['/pregnancy/', '오늘이 임신 몇 주 며칠인지 확인'], ['/dday/', '예정일까지 남은 날 세기']],
    '/pyeong/': [['/brokerage/', '계약할 때 중개보수(복비)'], ['/acquisition-tax/', '집 살 때 내는 취득세'], ['/unit/', '길이·넓이 다른 단위 환산']],
    '/brokerage/': [['/acquisition-tax/', '집 살 때 같이 내는 취득세'], ['/loan/', '주택 대출 월 상환액과 총이자'], ['/pyeong/', '㎡를 평으로 환산']],
    '/unit/': [['/pyeong/', '㎡와 평만 빠르게 환산'], ['/exchange/', '달러·엔 같은 돈 단위 환산'], ['/ratio/', '비례식·비율 나누기 계산']],
    '/power/': [['/discount/', '요금 증감률 퍼센트 계산'], ['/ratio/', '요금을 비율대로 나누기'], ['/time-calc/', '가전 사용 시간 합계 내기']],
    '/parcel/': [['/zipcode/', '보낼 곳 우편번호 찾기'], ['/customs/', '해외직구 관세·부가세 어림'], ['/unit/', '상자 크기·무게 단위 환산']],
    '/discount/': [['/vat/', '부가세 포함·제외 금액 계산'], ['/ratio/', '비례식·비율로 나누기'], ['/exchange/', '달러 가격을 원화로']],
    '/ratio/': [['/discount/', '퍼센트·증감률 계산'], ['/unit/', '길이·무게 단위 환산'], ['/image/', '비율에 맞춰 이미지 크기 조절']],
    '/gpa/': [['/count/', '과제·자기소개서 글자 수 세기'], ['/timer/', '공부 시간 타이머·스톱워치'], ['/dday/', '시험·개강까지 남은 날 세기']],
    '/zipcode/': [['/parcel/', '보낸 택배 송장 조회'], ['/customs/', '해외직구 관세·부가세 어림'], ['/romanize/', '이름의 영문 표기 확인']],
    '/myip/': [['/qr/', '링크·와이파이를 QR 코드로'], ['/unit/', 'MB·GB 데이터 단위 환산'], ['/count/', '글의 바이트 수까지 세기']],
    '/ladder/': [['/lots/', '당첨·꽝 제비를 한 번에 뽑기'], ['/roulette/', '돌림판으로 메뉴·벌칙 정하기'], ['/ratio/', '모임 비용을 비율대로 나누기']],
    '/lots/': [['/ladder/', '사다리 타기로 정하기'], ['/roulette/', '돌림판 돌려 정하기'], ['/lotto/', '로또 번호 자동으로 뽑기']],
    '/lotto/': [['/lots/', '이름·숫자 랜덤 뽑기'], ['/savings/', '당첨금을 예금하면 이자는'], ['/gift-tax/', '당첨금을 나누면 증여세는']],
    '/roulette/': [['/ladder/', '사다리 타기로 정하기'], ['/lots/', '이름 뽑기·순서·팀 나누기'], ['/timer/', '벌칙·게임 시간 재기']],
    '/reaction/': [['/wordchain/', '컴퓨터와 끝말잇기 한 판'], ['/timer/', '스톱워치로 랩 기록 재기'], ['/roulette/', '진 사람 벌칙은 돌림판으로']],
  },
  /* 첫 화면 「○월에 쓸 일 많은 도구」: 달 → [도구 주소, 한 줄 이유] 4개. 앞의 3개는 그 달 내내 보이고,
     4번째는 40일 안에 다가오는 행사(D-day)가 있으면 그 행사 카드로 바뀐다. 조회 수 순위가 아니라 달력(신고·정산·이사철·명절)에 맞춰 고른 것이다 */
  season: {
    1: [['/year-end-tax/', '연말정산 전에 환급액 어림'], ['/holidays/', '올해 연휴와 연차 쓰기 좋은 날'], ['/age/', '해가 바뀐 뒤 연 나이·띠 확인'], ['/vat/', '부가세 신고 전에 세액 계산']],
    2: [['/year-end-tax/', '이번 연말정산 환급액 어림'], ['/pyeong/', '이사 갈 집 ㎡를 평으로'], ['/lunar/', '음력 생일·제사를 양력으로'], ['/brokerage/', '이사철 중개보수(복비) 확인']],
    3: [['/count/', '자기소개서 글자 수 맞추기'], ['/brokerage/', '이사철 중개보수(복비) 확인'], ['/acquisition-tax/', '집 살 때 낼 취득세 계산'], ['/gpa/', '새 학기 목표 평점 계산']],
    4: [['/holidays/', '5월 연휴와 연차 쓰기 좋은 날'], ['/bmr/', '감량·유지 목표 칼로리 계산'], ['/timer/', '시험 공부 타이머·스톱워치'], ['/pyeong/', '이사 갈 집 ㎡를 평으로']],
    5: [['/holidays/', '이달 연휴와 연차 쓰기 좋은 날'], ['/lunar/', '부모님 음력 생신을 양력으로'], ['/bmi/', '표준체중·정상 체중 범위 확인'], ['/roulette/', '모임 메뉴·벌칙 정하는 돌림판']],
    6: [['/romanize/', '여권 신청 전 영문 이름 확인'], ['/gpa/', '기말 성적으로 평점 평균 계산'], ['/bmr/', '감량·유지 목표 칼로리 계산'], ['/power/', '에어컨 켜기 전 누진 구간 확인']],
    7: [['/vat/', '부가세 신고 전에 세액 계산'], ['/power/', '여름 누진 구간 전기요금 어림'], ['/exchange/', '휴가 환전 전에 오늘 환율'], ['/romanize/', '여권 신청 전 영문 이름 확인']],
    8: [['/power/', '에어컨 쓴 달 전기요금 어림'], ['/exchange/', '휴가 환전 전에 오늘 환율'], ['/unit/', '화씨·파운드·인치 단위 환산'], ['/bmi/', '표준체중·정상 체중 범위 확인']],
    9: [['/lunar/', '차례·제사 날짜를 양력으로'], ['/parcel/', '명절 선물 택배 송장 조회'], ['/count/', '자기소개서 글자 수 맞추기'], ['/holidays/', '연휴와 연차 쓰기 좋은 날']],
    10: [['/annual-leave/', '남은 연차와 연차수당 계산'], ['/brokerage/', '이사철 중개보수(복비) 확인'], ['/year-end-tax/', '연말 전에 환급액 미리 어림'], ['/timer/', '시험 대비 타이머·스톱워치']],
    11: [['/customs/', '해외직구 관세·부가세 어림'], ['/discount/', '중복 할인 적용가 계산'], ['/exchange/', '달러 결제 전에 오늘 환율'], ['/year-end-tax/', '연말 전에 환급액 미리 어림']],
    12: [['/year-end-tax/', '해 넘기기 전에 환급액 어림'], ['/annual-leave/', '남은 연차와 연차수당 계산'], ['/holidays/', '내년 공휴일·연휴 미리 보기'], ['/age/', '만 나이·연 나이·띠 확인']],
  },
  seasonSkip: ['dongji', 'ipchun'],                 // 첫 화면 행사 카드에서는 빼는 행사(절기). 오른쪽 칸 「다가오는 날」에는 나온다
  midPc: 1061540,                                   // 12-04 PC 도구 결과 밑 가로 — 분야별 id 없을 때(다이나믹)
  midSkip: ['/ratio/', '/symbols/', '/holidays/'],  // 첫 제목이 도구 자체이거나 목록이 도구인 곳
  contact: ['jjang1275', 'gmail.com'],  // 문의하기 메일 (아이디, 도메인)
};

/* 아이콘: Lucide (ISC License, https://lucide.dev) */
const ICONS = {
  'car': '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  'droplet': '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  'flower-2': '<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',
  'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  'mouse-pointer-click': '<path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/>',
  'pie-wheel': '<circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/>',
  'trending-down': '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
  'arrow-left-right': '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  'baby': '<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',
  'banknote': '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  'barcode': '<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>',
  'book-user': '<path d="M15 13a3 3 0 1 0-6 0"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><circle cx="12" cy="8" r="2"/>',
  'briefcase': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  'cake': '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>',
  'calculator': '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  'calendar': '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  'calendar-days': '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
  'calendar-heart': '<path d="M12.127 21H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v5.125"/><path d="M14.62 17.8A2.25 2.25 0 1118 14.836a2.25 2.25 0 113.38 2.966l-2.626 2.856a.998.998 0 01-1.507 0z"/><path d="M16 2v3"/><path d="M3 9h18"/><path d="M8 2v3"/>',
  'case-sensitive': '<path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"/><path d="M22 9v7"/><path d="M3.304 13h6.392"/><circle cx="18.5" cy="12.5" r="3.5"/>',
  'chart-candlestick': '<path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'circle-dollar-sign': '<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'clock-plus': '<path d="M12 6v6l3.644 1.822"/><path d="M16 19h6"/><path d="M19 16v6"/><path d="M21.92 13.267a10 10 0 1 0-8.653 8.653"/>',
  'clover': '<path d="M16.17 7.83 2 22"/><path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12"/><path d="m7.83 7.83 8.34 8.34"/>',
  'coins': '<path d="M13.744 17.736a6 6 0 1 1-7.48-7.48"/><path d="M15 6h1v4"/><path d="m6.134 14.768.866-.5 2 3.464"/><circle cx="16" cy="8" r="6"/>',
  'dices': '<rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/>',
  'file-image': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><circle cx="10" cy="12" r="2"/><path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"/>',
  'file-output': '<path d="M4.226 20.925A2 2 0 0 0 6 22h12a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.127"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="m5 11-3 3"/><path d="m5 17-3-3h10"/>',
  'files': '<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/>',
  'gauge': '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'hand-coins': '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 16 6 6"/><circle cx="16" cy="9" r="2.9"/><circle cx="6" cy="5" r="3"/>',
  'handshake': '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  'heart-pulse': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  'id-card': '<path d="M13 19a4 4 0 00-8 0"/><path d="M16 10h2"/><path d="M16 14h2"/><circle cx="9" cy="12" r="3"/><rect x="2" y="5" width="20" height="14" rx="2"/>',
  'image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  'images': '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',
  'landmark': '<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  'languages': '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  'letter-text': '<path d="M15 5h6"/><path d="M15 12h6"/><path d="M3 19h18"/><path d="m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12"/><path d="M3.92 10h6.16"/>',
  'mail': '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  'mailbox': '<path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"/><polyline points="15,9 18,9 18,11"/><path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2"/><line x1="6" x2="7" y1="10" y2="10"/>',
  'menu': '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  'moon': '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  'newspaper': '<path d="M15 18h-5"/><path d="M18 14h-8"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/>',
  'flame': '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  'omega': '<path d="M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21"/>',
  'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',
  'percent': '<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  'piggy-bank': '<path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"/><path d="M16 10h.01"/><path d="M2 8v1a2 2 0 0 0 2 2h1"/>',
  'plane': '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  'plug-zap': '<path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/><path d="m2 22 3-3"/><path d="M7.5 13.5 10 11"/><path d="M10.5 16.5 13 14"/><path d="m18 3-4 4h6l-4 4"/>',
  'qr-code': '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
  'receipt': '<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',
  'ruler': '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
  'scale': '<path d="M12 3v18"/><path d="m19 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"/><path d="m5 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M7 21h10"/>',
  'search': '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  'shuffle': '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
  'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  'swords': '<path d="m13 19 6-6"/><path d="M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5"/><path d="m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/><path d="m5 14 4 4"/><path d="m5 21-2-2"/><path d="M7.5 16.5 4 20"/>',
  'tag': '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  'timer': '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  'type': '<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',
  'volume-2': '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'zap': '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',
};
const icon = (name, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

(() => {
  document.getElementById('static-nav')?.remove();   // 검색 로봇용 정적 도구 링크(build_seo.py) — 화면에서는 좌측 메뉴가 대신한다
  const path = location.pathname.replace(/index\.html$/, '');
  const blogKey = document.body.dataset.blog || 'kkultiplab';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  let curGroup = null, curItem = null;
  for (const g of SITE.groups) for (const it of g.items) if (it.p === path) { curGroup = g; curItem = it; }
  /* 도구 아래 하위 페이지(예: /dday/suneung/)는 부모 도구로 본다 */
  if (!curItem) for (const g of SITE.groups) for (const it of g.items) if (path.startsWith(it.p)) { curGroup = g; curItem = it; }
  const byPath = new Map();   // 도구 주소 → [도구, 묶음]
  for (const g of SITE.groups) for (const it of g.items) byPath.set(it.p, [it, g]);
  const toolCard = (p, why) => { const [it, g] = byPath.get(p); return `<li class="tone-${g.tone}"><a href="${p}">${icon(it.i)}<strong>${it.t}</strong><span>${esc(why)}</span></a></li>`; };
  /* 최근 쓴 도구(12-08): 연 도구 주소를 이 브라우저에만 6개까지 기억한다(localStorage 'jt-recent' — 서버로 보내지 않는다).
     목록은 넓은 화면(1440px 이상)의 오른쪽 칸에만 보이므로, 그 화면에서 열었을 때만 적는다 */
  const wide = matchMedia('(min-width:1440px)');
  let recent = [];
  if (SITE.fill.recent) {
    try { recent = JSON.parse(localStorage.getItem('jt-recent') || '[]'); } catch {}
    recent = Array.isArray(recent) ? [...new Set(recent)].filter(p => byPath.has(p)).slice(0, 6) : [];
    if (curItem && wide.matches) {
      recent = [curItem.p, ...recent.filter(p => p !== curItem.p)].slice(0, 6);
      try { localStorage.setItem('jt-recent', JSON.stringify(recent)); } catch {}
    }
  }
  const brand = `<a class="brand" href="/"><span class="brand-mark">${icon('zap')}</span>${SITE.name}<span class="brand-domain">jjangtool.com</span></a>`;

  /* 모바일 상단 바 */
  const head = document.createElement('header');
  head.className = 'site-head';
  head.innerHTML = `${brand}<button type="button" class="nav-toggle" aria-controls="side-nav" aria-expanded="false" aria-label="메뉴 열기">${icon('menu')}</button>`;

  /* 좌측 메뉴 (모바일에서는 서랍 메뉴) */
  const nav = document.createElement('nav');
  nav.className = 'side-nav'; nav.id = 'side-nav'; nav.setAttribute('aria-label', '도구 메뉴');
  nav.innerHTML = `<div class="side-top">${brand}<button type="button" class="nav-close" aria-label="메뉴 닫기">${icon('x')}</button></div>
    <div class="side-find">${icon('search')}<input type="search" placeholder="도구 검색" aria-label="도구 검색" autocomplete="off"></div>
    <a class="side-home" href="/"${path === '/' ? ' aria-current="page"' : ''}>${icon('sparkles')}<span>전체 도구</span></a>
    ${SITE.groups.map((g, gi) => `<div class="side-group tone-${g.tone}">
      <button type="button" class="side-label" aria-expanded="false" aria-controls="sg${gi}">${icon(g.icon)}<span>${g.name}</span><small>${g.items.length}</small>${icon('chevron-down', 'ic chev')}</button>
      <div class="side-items" id="sg${gi}">${g.items.map(it => `<a href="${it.p}"${it === curItem ? ' aria-current="page"' : ''}>${icon(it.i)}<span>${it.t}</span></a>`).join('')}</div>
    </div>`).join('')}
    <div class="side-news${path.startsWith(SITE.news.p) ? ' open' : ''}">
      <div class="side-news-row"><a class="side-home side-news-link" href="${SITE.news.p}"${path === SITE.news.p ? ' aria-current="page"' : ''}>${icon('newspaper')}<span>${SITE.news.title}</span></a>
        <button type="button" class="side-news-tog" aria-expanded="${path.startsWith(SITE.news.p)}" aria-controls="sg-news" aria-label="뉴스 분야 펼치기">${icon('chevron-down', 'ic chev')}</button></div>
      <div class="side-items" id="sg-news">${SITE.news.cats.map(c => `<a href="${c.p}"${c.p === path ? ' aria-current="page"' : ''}>${icon(c.p === SITE.news.p ? 'flame' : 'newspaper')}<span>${c.t}</span></a>`).join('')}</div>
    </div>
    <div class="side-blogs"><p class="side-label">추천 블로그</p>${Object.entries(SITE.blogs).map(([k, b]) =>
      `<a href="${b.url}" target="_blank" rel="noopener"><img src="/assets/img/profile-${k}.png" alt="" width="28" height="28"><span>${b.name}</span></a>`).join('')}</div>
    <div class="side-contact"><p class="side-label">문의하기</p><a href="mailto:${SITE.contact.join('@')}?subject=${encodeURIComponent('[짱툴] 문의')}">${icon('mail')}<span>${SITE.contact.join('@')}</span></a>
      <p class="side-note">도구 오류 제보·기능 제안·제휴 문의</p></div>`;
  const dim = document.createElement('div');
  dim.className = 'nav-dim';
  document.body.prepend(head, nav, dim);

  const toggle = head.querySelector('.nav-toggle');
  const setOpen = open => {
    document.documentElement.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open);
    if (open) nav.querySelector('.nav-close').focus(); else if (nav.contains(document.activeElement)) toggle.focus();
  };
  toggle.onclick = () => setOpen(true);
  nav.querySelector('.nav-close').onclick = () => setOpen(false);
  dim.onclick = () => setOpen(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('nav-open')) setOpen(false); });
  /* 묶음 접기·펼치기: 처음엔 모두 닫힘(2026-10-19). 지금 페이지의 묶음만 펼치고, 나머지는 사용자가 펼쳐 둔 것만 기억(이 브라우저에만) */
  const groupsEl = [...nav.querySelectorAll('.side-group')];
  let opened = [];
  try { opened = JSON.parse(localStorage.getItem('jt-open') || '[]'); } catch {}
  const setGroup = (el, open) => { el.classList.toggle('open', open); el.querySelector('.side-label').setAttribute('aria-expanded', open); };
  groupsEl.forEach((el, gi) => {
    const g = SITE.groups[gi];
    setGroup(el, g === curGroup || opened.includes(g.name));
    el.querySelector('.side-label').onclick = () => {
      const open = !el.classList.contains('open');
      setGroup(el, open);
      opened = opened.filter(n => n !== g.name); if (open) opened.push(g.name);
      try { localStorage.setItem('jt-open', JSON.stringify(opened)); } catch {}
    };
  });
  const newsEl = nav.querySelector('.side-news'), newsTog = newsEl.querySelector('.side-news-tog');
  if (!path.startsWith(SITE.news.p) && opened.includes(SITE.news.title)) { newsEl.classList.add('open'); newsTog.setAttribute('aria-expanded', true); }
  newsTog.onclick = () => {
    const open = !newsEl.classList.contains('open');
    newsEl.classList.toggle('open', open); newsTog.setAttribute('aria-expanded', open);
    opened = opened.filter(n => n !== SITE.news.title); if (open) opened.push(SITE.news.title);
    try { localStorage.setItem('jt-open', JSON.stringify(opened)); } catch {}
  };
  /* 메뉴 검색: 맞는 도구만 남기고 그 묶음을 펼침. 비우면 원래대로 */
  const findIn = nav.querySelector('.side-find input');
  const before = new Map();
  findIn.addEventListener('input', () => {
    const q = findIn.value.trim().toLowerCase().replace(/\s+/g, '');
    groupsEl.forEach((el, gi) => {
      if (!before.has(el)) before.set(el, el.classList.contains('open'));
      let n = 0;
      el.querySelectorAll('.side-items a').forEach(a => {
        const hit = !q || (a.textContent + SITE.groups[gi].name).toLowerCase().replace(/\s+/g, '').includes(q);
        a.hidden = !hit; if (hit) n++;
      });
      el.hidden = q && !n;
      if (q) setGroup(el, n > 0); else { setGroup(el, before.get(el)); before.delete(el); }
    });
  });
  findIn.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = nav.querySelector('.side-items a:not([hidden])'); if (a) location.href = a.href; } });

  const cur = nav.querySelector('[aria-current]');
  if (cur && cur.offsetTop > nav.clientHeight - 80) nav.scrollTop = cur.offsetTop - nav.clientHeight / 2;

  const main = document.querySelector('main');

  /* 도구 페이지 머리: 분류 경로와 아이콘 */
  if (curItem) {
    const top = document.createElement('div');
    top.className = `tool-head tone-${curGroup.tone}`;
    top.innerHTML = `<span class="tool-icon">${icon(curItem.i)}</span><p class="crumb"><a href="/">전체 도구</a>${icon('chevron-right')}<span>${curGroup.name}</span>${path !== curItem.p ? `${icon('chevron-right')}<a href="${curItem.p}">${curItem.t}</a>` : ''}</p>`;
    main.querySelector('h1').before(top);
  }

  /* 배너 */
  const disclosure = SITE.coupang ? '<div class="bn-disclosure">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</div>' : '';   // 12-03 쿠팡 안내 원문 그대로 · 배너 위에
  const make = (pos, html) => {
    if (!html) return null;
    const d = document.createElement('aside');
    d.className = `bn bn-${pos}`;
    d.setAttribute('aria-label', html === 'NEWS' ? '인기 뉴스' : '배너');
    if (html !== 'NEWS') d.innerHTML = disclosure + html;
    return d;
  };
  const bTop = make('top', SITE.banners.top); if (bTop) main.before(bTop);
  const bRight = make('right', SITE.banners.right); if (bRight) document.body.append(bRight);

  /* 이어서 쓰면 좋은 도구(12-08 — SITE.next, 추천 뉴스가 빠진 자리) + 같은 묶음 도구 + 추천 뉴스(12-08 끔 — SITE.newsLists).
     블로그 글 목록은 2026-10-31 뺐다(블로그 본문 요약·썸네일을 다른 도메인에 싣지 않으려고) */
  let rel = null;
  if (curItem) {
    const nx = SITE.fill.next ? (SITE.next[curItem.p] || []).filter(([p]) => byPath.has(p) && p !== curItem.p).slice(0, 3) : [];
    const sib = curGroup.items.filter(it => it !== curItem && !nx.some(([p]) => p === it.p));   // 위에 이미 나온 도구는 「더 보기」에서 뺀다
    const rec = SITE.newsLists ? `<div class="news-rec" hidden><h2 class="news-h">${icon('newspaper')}추천 뉴스</h2><p class="rel-sub">지금 많이 보는 뉴스입니다. <a href="${SITE.news.p}">인기 뉴스 더 보기</a></p><div class="post-list"></div></div>` : '';
    const next = nx.length ? `<h2>이어서 쓰면 좋은 도구</h2><ul class="tools next-tools">${nx.map(([p, why]) => toolCard(p, why)).join('')}</ul>` : '';
    const more = sib.length ? `<h2>${curGroup.name} 도구 더 보기</h2><div class="chips tone-${curGroup.tone}">${sib.map(it => `<a href="${it.p}">${icon(it.i)}${it.t}</a>`).join('')}</div>` : '';
    if (rec || next || more) {
      rel = document.createElement('section');
      rel.className = 'rel';
      rel.innerHTML = rec + next + more;
      main.append(rel);
    }
  }

  /* 패밀리 사이트 소개(12-03 — 구글 애드센스가 붙은 팁KR 수익이 낫다는 사용자 판단으로 블로그 대신 큰 카드) */
  const famKey = {jisik_plus: 'tipkr', kkultiplab: 'lifecube', aicoinlab: 'lifecube'}[blogKey] || 'lifecube';
  const fams = [...SITE.family.filter(f => f.key === famKey), ...SITE.family.filter(f => f.key !== famKey)];
  const blogs = document.createElement('section');
  blogs.className = 'blogs';
  blogs.setAttribute('aria-labelledby', 'blogs-title');
  blogs.innerHTML = `<div class="blogs-in">
    <p class="eyebrow">짱툴 패밀리 사이트</p>
    <h2 id="blogs-title">도구만큼 쓸모 있는 정보, 여기서 이어집니다</h2>
    <div class="blog-cards">${fams.map(f => { const on = f.key === famKey && curItem; return `
      <a class="blog-card${on ? ' is-rel' : ''}" href="${f.url}" target="_blank" rel="noopener">
        ${on ? '<span class="badge">이 도구 관련</span>' : ''}
        <img class="avatar" src="${f.img}" alt="${f.name} 로고" width="72" height="72" loading="lazy">
        <b>${f.name}</b>
        <span class="desc">${f.desc}</span>
        <span class="tags">${f.tags.map(t => `<i>${t}</i>`).join('')}</span>
        <span class="go">사이트 보러 가기${icon('arrow-up-right')}</span>
      </a>`; }).join('')}</div></div>`;
  main.after(blogs);
  const bBottom = make('bottom', (curGroup && SITE.bottomBy[curGroup.name]) ? SITE.banners.bottom.replace(/id=\d+/, 'id=' + SITE.bottomBy[curGroup.name]) : SITE.banners.bottom); if (bBottom) blogs.before(bBottom);
  /* 12-04 도구 결과 바로 아래(첫 설명 제목 앞) — 도구를 다 쓰고 눈이 머무는 자리(사용자: 끝말잇기 결과 밑 「한방 끝 글자 모음」 위).
     폰: 300×250 다이나믹(관심 기반) · PC: 680×140 가로(도구 분야별 상품) — 계산기·입력칸 위엔 안 둔다 */
  let bMid = null;
  const h2 = curItem && SITE.coupang && !SITE.midSkip.includes(curItem.p) ? main.querySelector(':scope > h2') : null;
  if (h2) {
    const narrow = matchMedia('(max-width:699px)').matches;
    const mid = narrow ? SITE.banners.mid
      : SITE.banners.bottom.replace(/id=\d+/, 'id=' + ((curGroup && SITE.bottomBy[curGroup.name]) || SITE.midPc));
    bMid = make('mid', mid);
    bMid.querySelector('.bn-disclosure').outerHTML = '<p class="bn-label">광고 · 쿠팡 추천 상품</p>';
    h2.before(bMid);
  }
  if (SITE.deal) {
    const img = 'https://hugiscan.com/assets/banner/';
    const dl = document.createElement('a');
    dl.className = 'deal-ban'; dl.href = SITE.deal; dl.target = '_blank'; dl.rel = 'noopener nofollow';
    dl.setAttribute('aria-label', '짱팁 오늘의 핫딜 카톡 오픈채팅');
    dl.style.cssText = 'display:block;margin:24px 0;border-radius:14px;overflow:hidden;box-shadow:0 6px 18px rgba(220,38,38,.18);line-height:0';
    dl.innerHTML = `<picture><source media="(min-width:640px)" srcset="${img}deal-wide.png" width="1200" height="320"><img src="${img}deal-m.png" width="1080" height="640" loading="lazy" style="display:block;width:100%;height:auto" alt="같은 물건, 아직 비싸게 사세요? 값 내려간 상품 중 후기 좋은 것만 매일 골라 드려요. 카톡으로 무료로 받기"></picture>`;
    const dh = curItem ? main.querySelector(':scope > h2') : null;
    if (dh) dh.before(dl); else blogs.before(dl);
  }
  if (SITE.coupang && (SITE.banners.top || SITE.banners.bottom || bMid)) {   // 12-03 쿠팡 안내 예시 — 고지 문구는 본문 맨 위(제목 위)에도 필수
    const cp = document.createElement('p');
    cp.className = 'cp-top';
    cp.textContent = '* 이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
    main.prepend(cp);
  }

  const foot = document.createElement('footer');
  foot.className = 'site-foot';
  foot.innerHTML = `<p class="foot-brand">${brand}<span>설치·가입 없이 바로 쓰는 무료 생활 도구</span></p>
    <p class="foot-safe">${icon('shield-check')}${esc(document.body.dataset.ext || '모든 계산과 변환은 브라우저 안에서만 처리되며, 입력한 내용은 저장되거나 전송되지 않습니다.')}</p>
    <p class="foot-copy">© ${new Date().getFullYear()} 짱툴닷컴(jjangtool.com) · 운영 라이프큐브 · 문의 ${SITE.contact.join('@')}</p>
    <p class="foot-links">${Object.values(SITE.blogs).map(b => `<a href="${b.url}" target="_blank" rel="noopener">${b.name}</a>`).join('')}</p>
    <p class="foot-links foot-family">패밀리 사이트 ${SITE.family.map(f => `<a href="${f.url}" target="_blank" rel="noopener"><img src="${f.img}" alt="" width="18" height="18" style="vertical-align:-4px;margin-right:4px;border-radius:4px">${f.name} - ${f.short}</a>`).join(' · ')}</p>
    <p class="foot-links foot-legal"><a href="/about/">짱툴 소개</a><a href="/contact/">문의</a><a href="/terms/">이용약관</a><a href="/privacy/">개인정보처리방침</a><a href="/data-deletion/">데이터 삭제 안내</a></p>`;
  blogs.after(foot);

  /* D-day 숫자: 페이지를 만든 날(data-built)과 오늘이 다르면 다시 센다 */
  const built = document.body.dataset.built;
  if (built) {
    const n = new Date(), t = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    if (t !== Date.parse(built)) {
      document.querySelectorAll('[data-dd]').forEach(e => {
        const d = Math.round((Date.parse(e.dataset.dd) - t) / 864e5);
        e.textContent = d === 0 ? 'D-day' : d > 0 ? `D-${d.toLocaleString()}` : e.closest('table') ? '지남' : `D+${(-d).toLocaleString()}`;
      });
      const s = document.querySelector('[data-today]');
      if (s) s.textContent = `${n.getFullYear()}년 ${n.getMonth() + 1}월 ${n.getDate()}일(${'일월화수목금토'[n.getDay()]})`;
    }
  }

  /* 뉴스 불러오기 (assets/news.json 은 맥이 4시간마다 갱신).
     12-08 뉴스 목록은 뉴스픽 페이지(/news/…)의 오른쪽 칸에서만 — 도구 페이지·첫 화면은 news.json 을 받지도 않는다(SITE.newsLists 가 true 면 예전대로) */
  const home = document.getElementById('home-posts');
  const rightNews = SITE.banners.right === 'NEWS';                                  // 오른쪽 칸이 뉴스 자리로 잡혀 있는가
  const railNews = rightNews && (SITE.newsLists || path.startsWith(SITE.news.p));   // 이 페이지에서 실제로 뉴스를 채우는가
  const railAd = SITE.banners.rail ? `<div class="rail-ad">${SITE.banners.rail}</div>` : '';
  const fmtD = d => (d || '').slice(5, 16).replace('-', '.');
  /* 뉴스 한 줄: 링크는 뉴스픽 파트너스 제휴 링크라 새 창 + nofollow sponsored */
  const ncard = (n, cls = 'post') => `<a class="${cls}" href="${esc(n.u)}" target="_blank" rel="nofollow sponsored noopener">
    <span class="post-body"><b>${esc(n.t)}</b><small>${n.c && !cls.includes('mini') ? `<em class="post-tag news-tag">${esc(n.c)}</em>` : ''}${esc(n.src || '')} · ${fmtD(n.d)}</small></span>
    <span class="thumb">${n.img ? `<img src="${esc(n.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</span></a>`;
  let homeNews = null;
  if (home && SITE.newsLists) {
    homeNews = document.createElement('section'); homeNews.hidden = true; homeNews.className = 'home-news';
    homeNews.innerHTML = `<h2>추천 뉴스</h2><p class="rel-sub">지금 많이 보는 뉴스입니다. <a href="${SITE.news.p}">인기 뉴스 더 보기</a></p><div class="post-list"></div>`;
    home.after(homeNews);
  }
  const recBox = rel && rel.querySelector('.news-rec');
  const newsReady = (recBox || (bRight && railNews) || homeNews) ? fetch('/assets/news.json').then(r => r.ok ? r.json() : Promise.reject(r.status)).then(d => {
    const top = d.top || [];
    if (!top.length) return false;
    /* 추천 뉴스 5개: 페이지마다 다른 5개가 보이게 주소로 시작 위치를 정한다 */
    const pick5 = () => { let h = 0; for (const ch of path) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const s = h % top.length; return [...top.slice(s), ...top.slice(0, s)].slice(0, 5); };
    if (recBox) { recBox.querySelector('.post-list').innerHTML = pick5().map(n => ncard(n)).join(''); recBox.hidden = false; }
    if (homeNews) { homeNews.querySelector('.post-list').innerHTML = pick5().map(n => ncard(n)).join(''); homeNews.hidden = false; }
    if (bRight && railNews) {
      bRight.innerHTML = railAd + `<p class="rail-title">${icon('flame')}인기 뉴스 TOP 20</p>${top.slice(0, 20).map(n => ncard(n, 'post mini')).join('')}<a class="rail-more" href="${SITE.news.p}">분야별 뉴스 더 보기${icon('chevron-right')}</a>`;
    }
    return true;
  }).catch(() => false) : Promise.resolve(false);

  /* ── 12-08 뉴스 목록이 빠진 자리 채움(SITE.fill) ── */
  const getJson = u => fetch(u).then(r => r.ok ? r.json() : Promise.reject(r.status));
  const DOW = '일월화수목금토';
  /* 다가오는 날: dday/upcoming.json(build_dday.py 가 매일 새로 씀)에는 날짜만 있고, D-day 숫자는 여기서 오늘 기준으로 센다(파일이 며칠 묵어도 숫자는 맞다) */
  let upcomingP = null;
  const upcoming = () => upcomingP || (upcomingP = getJson('/dday/upcoming.json').then(d => {
    const n = new Date(), t0 = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()), seen = new Set();
    return (d.events || []).map(e => {
      const [y, m, day] = String(e.d).split('-').map(Number);
      const left = Math.round((Date.UTC(y, m - 1, day) - t0) / 864e5);
      return {s: String(e.s), t: String(e.t), left, dd: left === 0 ? 'D-day' : `D-${left.toLocaleString('ko-KR')}`, md: `${m}월 ${day}일(${DOW[new Date(y, m - 1, day).getDay()]})`};
    }).filter(e => e.left >= 0 && /^[a-z0-9-]+$/.test(e.s)).sort((a, b) => a.left - b.left).filter(e => !seen.has(e.s) && seen.add(e.s));   // 행사마다 가장 가까운 날 하나
  }).catch(() => []));

  /* 오른쪽 칸(1440px 이상): 뉴스픽 페이지가 아니면 배너 아래에 「오늘」(다가오는 날·환율·로또)과 「최근 쓴 도구」를 둔다.
     뉴스픽 페이지에서 뉴스를 못 받았을 때도 이쪽으로 온다. 넓은 화면이 아니면 자료를 받지 않는다 */
  const fillRail = () => {
    const now = new Date();
    const todayBox = SITE.fill.today ? `<section class="rail-box rail-today" aria-label="오늘">
      <p class="rail-title">${icon('calendar-days')}오늘<small>${now.getMonth() + 1}월 ${now.getDate()}일 (${DOW[now.getDay()]})</small></p>
      <div class="rail-sec rail-dd"></div><a class="rail-sec rail-fx" href="/exchange/"></a><a class="rail-sec rail-lotto" href="/lotto/"></a></section>` : '';
    const rc = recent.filter(p => !curItem || p !== curItem.p).slice(0, 5);
    const recentBox = rc.length ? `<section class="rail-box rail-recent" aria-label="최근 쓴 도구">
      <p class="rail-title">${icon('clock')}최근 쓴 도구<button type="button" class="rail-clear">지우기</button></p>
      ${rc.map(p => { const [it, g] = byPath.get(p); return `<a class="rail-link tone-${g.tone}" href="${p}">${icon(it.i)}<span>${it.t}</span></a>`; }).join('')}
      <p class="rail-note">이 브라우저에만 기억됩니다.</p></section>` : '';
    if (!railAd && !todayBox && !recentBox) { bRight.remove(); return; }
    bRight.setAttribute('aria-label', todayBox || recentBox ? '오늘 정보와 최근 쓴 도구' : '배너');
    bRight.innerHTML = railAd + todayBox + recentBox;
    const clr = bRight.querySelector('.rail-clear');
    if (clr) clr.onclick = () => { try { localStorage.removeItem('jt-recent'); } catch {} clr.closest('.rail-recent').remove(); };
    const box = bRight.querySelector('.rail-today');
    if (!box) return;
    const load = () => {
      if (box.dataset.on) return;
      box.dataset.on = '1';
      const dd = box.querySelector('.rail-dd'), fx = box.querySelector('.rail-fx'), lt = box.querySelector('.rail-lotto');
      upcoming().then(evs => {
        if (!evs.length) { dd.hidden = true; return; }
        dd.innerHTML = '<p class="rail-sub">다가오는 날</p>' + evs.slice(0, 3).map(e => `<a class="rail-row" href="/dday/${e.s}/"><span>${esc(e.t)}<small>${e.md}</small></span><b>${e.dd}</b></a>`).join('');
      });
      getJson('/assets/rates.json').then(d => {   // 환율 계산기(/exchange/)와 같은 자료·같은 표시(기준 환율, 소수 둘째 자리까지 · 기준 시각은 rates_at)
        const R = d.rates || {}, t = d.rates_at ? new Date(d.rates_at) : null;
        const rows = [['USD', '달러', 1], ['JPY', '엔', 100], ['EUR', '유로', 1]].filter(([c]) => R[c] > 0);
        if (!rows.length) throw 0;
        const at = t && !isNaN(t) ? t.toLocaleString('ko-KR', {timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit'}) + ' 기준' : '';
        fx.innerHTML = `<span class="rail-sub">환율<small>${at}</small></span>` + rows.map(([c, nm, u]) =>
          `<span class="rail-row"><span>${nm}<small>${u} ${c}</small></span><b>${(R[c] * u).toLocaleString('ko-KR', {maximumFractionDigits: 2})}원</b></span>`).join('');
      }).catch(() => { fx.hidden = true; });
      getJson('/lotto/latest.json').then(d => {   // build_lotto.py 가 매주 새로 씀. 공 색은 로또 페이지와 같은 규칙
        const nums = (d.nums || []).map(Number), bonus = Number(d.bonus);
        if (nums.length !== 6 || ![...nums, bonus].every(n => n >= 1 && n <= 45)) throw 0;
        const ball = n => `<i class="lb lb-${n <= 10 ? 'y' : n <= 20 ? 'b' : n <= 30 ? 'r' : n <= 40 ? 'g' : 'n'}">${n}</i>`;
        lt.innerHTML = `<span class="rail-sub">로또 ${Number(d.no).toLocaleString('ko-KR')}회 당첨번호<small>${esc(String(d.date || '').slice(5).replace('-', '.'))} 추첨</small></span>
          <span class="lb-row">${nums.map(ball).join('')}<i class="lb-plus">+</i>${ball(bonus)}</span>`;
      }).catch(() => { lt.hidden = true; });
    };
    if (wide.matches) load(); else if (wide.addEventListener) wide.addEventListener('change', e => { if (e.matches) load(); });
  };
  /* 뉴스를 안 띄우는 페이지이거나 뉴스가 없으면 오른쪽 칸을 위의 내용으로 채운다(아무것도 없으면 칸을 없앤다) */
  if (bRight && rightNews) newsReady.then(ok => { if (!ok) fillRail(); });

  /* 첫 화면 「○월에 쓸 일 많은 도구」(SITE.season) — 검색창 바로 아래. 4번째 칸은 40일 안에 다가오는 행사가 있으면 그 D-day 카드로 바꾼다 */
  const homeFind = document.getElementById('find');
  if (SITE.fill.season && path === '/' && homeFind && main) {
    const mon = new Date().getMonth() + 1;
    const list = (SITE.season[mon] || []).filter(([p]) => byPath.has(p)).slice(0, 4);
    if (list.length) {
      const sec = document.createElement('section');
      sec.className = 'season';
      sec.innerHTML = `<h2 class="group-h">${icon('calendar-heart')}${mon}월에 쓸 일 많은 도구</h2><ul class="tools season-tools">${list.map(([p, why]) => toolCard(p, why)).join('')}</ul>`;
      (document.getElementById('empty') || homeFind.parentElement).after(sec);
      homeFind.addEventListener('input', () => { sec.hidden = !!homeFind.value.trim(); });   // 검색하는 동안은 숨긴다
      if (list.length === 4) upcoming().then(evs => {
        const ev = evs.find(e => !SITE.seasonSkip.includes(e.s) && e.left <= 40);
        if (ev) sec.querySelector('li:last-child').outerHTML = `<li class="tone-amber"><a href="/dday/${ev.s}/">${icon('calendar-days')}<strong>${esc(ev.t)} ${ev.dd}</strong><span>${ev.left ? `${ev.md}까지 남은 날과 주말 수` : `오늘(${ev.md})입니다`}</span></a></li>`;
      });
    }
  }
})();

/* data-icon 속성이 있는 요소에 아이콘 넣기 (index.html 카드 등) */
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)));

/* 공통 함수 */
const fmt = n => Math.round(n).toLocaleString('ko-KR');
const floor10 = n => Math.floor(n / 10) * 10;
const $ = id => document.getElementById(id);
const fmtBytes = n => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB';
function toast(msg){
  let t = document.querySelector('.toast');
  if (!t){ t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 1400);
}
async function copyText(s){
  try { await navigator.clipboard.writeText(s); return true; }
  catch { const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; }
}
function saveBlob(blob, name){
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
/* 파일 선택·끌어다 놓기 공통 처리 */
function bindDrop(label, onFiles){
  const input = label.querySelector('input');
  input.addEventListener('change', () => { onFiles([...input.files]); input.value = ''; });
  label.addEventListener('dragover', e => { e.preventDefault(); label.classList.add('over'); });
  label.addEventListener('dragleave', () => label.classList.remove('over'));
  label.addEventListener('drop', e => { e.preventDefault(); label.classList.remove('over'); onFiles([...e.dataTransfer.files]); });
}
const baseName = n => n.replace(/\.[^.]+$/, '');
/* 조사: 받침 유무에 따라 은/는, 으로/로 */
const lastJong = w => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 ? c % 28 : 0; };
const eun = w => lastJong(w) ? '은' : '는';
const euro = w => { const j = lastJong(w); return j && j !== 8 ? '으로' : '로'; };
