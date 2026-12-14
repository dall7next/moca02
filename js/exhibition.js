(() => {
  /* ---------- content (화면설계서 전시메뉴 V1.0 · lovable 레퍼런스 · 현재 전시 페이지) ---------- */
  /* search:data-start */
  const EXH = [
    {
      id: 're-saesae-chair', group: 'current', status: 'on', badge: '상설 전시',
      title: 'Re: 새-새-의자', sub: '재활용 플라스틱 이용 디자인 가구 등',
      lead: '재활용 플라스틱 모듈로 실용 가구를 만드는 야외 전시입니다. 폐자재로 인한 사회 환경문제에 대한 관심을 높이고자 합니다.',
      period: '2024.03.15 – 상설', place: '지상 1층, 야외정원 등', artists: '이웅렬, 곽이브',
      works: '재활용 플라스틱 이용 디자인 가구 등', curator: '김가현 학예연구사',
      img: 'images/re-saesae-chair-poster.jpg', hero: 'images/re-saesae-chair-poster.jpg', poster: true,
      heroBg: 'images/re-saesae-hero-bg.webp', heroFlip: true, // 배너 배경: 야외정원의 새 조형물 사진 (좌우 반전)
      // 포스터 + 작품 사진: 야외정원의 새 조형물(Re: 새-새-정글)과 로비의 모듈 의자
      gallery: ['images/re-saesae-chair-poster.jpg', 'images/re-saesae-chair-lobby.jpg', 'images/re-saesae-duck-portrait.jpg', 'images/re-saesae-duck-child.jpg', 'images/re-saesae-duck-sky.jpg', 'images/re-saesae-jungle.webp', 'images/re-saesae-chair-lobby-02.jpg', 'images/re-saesae-chair-lobby-03.jpg', 'images/re-saesae-tree.jpg', 'images/re-saesae-duck-blue.jpg', 'images/re-saesae-aerial.jpg', 'images/re-saesae-duck-evening.jpg', 'images/re-saesae-wave.jpg'],
      size: [['쇠백로', '156,000 x 10,000 x 9,300 mm'], ['파도 1', '2,150 x 2,150 x 1,675 mm'], ['파도 2', '4,350 x 2,700 x 2,200 mm'], ['파도 3', '4,350 x 2,700 x 1,625 mm'], ['나무', '5,000 x 5,000 x 6,255 mm']],
      tagline: 'Nature, Human & New Media',
      views: 1000, type: ['audio', 'vr', 'sign', 'voice'],
      desc: [
        '《Re: 새-새-의자(가제)》는 2022년부터 2023년까지 진행되었던 자연과의 상생, 지속가능성을 모색한 야외 전시 《Re: 새-새-정글》의 의의와 목적을 일회성으로 휘발하지 않기 위해 새가 새롭게 다시 의자로 태어나는 프로젝트다. 《Re: 새-새-의자》라는 제목과 같이 조형물의 플라스틱 모듈을 이용해 실용 가구를 제작하여 폐자재로 인해 파생된 사회 환경문제에 대한 관심을 높이고자 한다.',
        '《Re: 새- 새- 정글 》프로젝트는 폐플라스틱의 부적절한 관리로 ‘플라스틱 펜데믹’과 같은 환경문제가 세계적 현안으로 대두되고 있는 지금, 다양한 재생플라스틱을 이용해 친환경적이고 동시대 예술성을 갖춘 대형 파빌리온을 작품을 전시해 폐플라스틱 재생에 대한 외연을 넓히고자 기획됐다.',
        '* 파빌리온: 박람회나 전시장에서 특별한 목적을 위해 임시로 만든 건물',
        '오늘날까지 세계에서 총 90억 톤이 생산되며 다양한 용도로 사용되어 온 플라스틱은 평균 4년이 채 되기 전에 버려지고 있다. 또, 코로나19 팬데믹 이후 외식문화의 변화로 일회용품이 대량 생산되면서 플라스틱의 생산량과 폐기량이 꾸준히 증가하는 추세다. 환경부에서는 버려지는 플라스틱이 2019년 131만 톤(t)에서 2020년 251만 톤(t)으로 2배가 증가한 현황을 발표하기도 했다.',
        '부산현대미술관은 플라스틱 펜데믹에 대처하는 유효한 방안으로 폐플라스틱의 가치를 높이는 새로운 시각을 보여주고자 이번 프로젝트를 기획했다. 전시 참여 작가는 플라스틱 자원 순환에 관심을 가지고 있는 이웅열 디자이너와 곽이브 작가다.',
        '10년 넘게 미술전시를 위한 공간을 제작한 공간디자이너 이웅열은 이 공간이 만들어지고 폐기되기를 반복하면서 발생하는 폐플라스틱에 관심을 가지게 됐고, 이번 작품의 재료가 되는 재생플라스틱 모듈러를 직접 디자인했다. 미술가 곽이브는 평소 입체와 평면을 오가는 공간을 심도 있게 연구하는 작가로, ‘재생되는 새로움’이란 의미를 가진 《Re: 새- 새- 정글 》제목 아래 이번 파빌리온 작품을 제작했다. 파빌리온의 구체적 형태는 을숙도에 찾아오는 철새 ‘쇠백로’에서 가져왔다.',
        '이렇게 두 작가에 의해 탄생한 《Re: 새- 새- 정글》 작품은 전국에서 버려진 폐플라스틱 27톤을 모아 ABS(내열성과 내충격성 등이 우수한 고기능성 플라스틱)와 가공성이 좋은 폴리염화비닐(PVC)로 분리 사출한 총 1만5천 개의 모듈러로 제작·조립됐다.',
        '제작 시 안전을 위해 충분한 강도를 가지는 철재 조인트와 나사가 사용됐지만, 모든 자재는 전시 이후에도 반영구적으로 사용 가능하다. 이 작품은 전시 중 시민들의 휴게시설로 사용될 예정이다. 전시가 끝나면 임시 가설물인 파빌리온의 구조는 해체되지만 작은 단위의 모듈러들은 의자, 테이블 등 또 다른 실용품으로 다시 조립·제작될 수 있게 메뉴얼을 만들고, 시민 대상으로 재생플라스틱을 이용한 가구제작 프로그램도 운영할 계획이다.'
      ],
      outline: ['재활용 플라스틱 모듈 제작 과정', '실용 가구 디자인', '야외정원 설치 전경']
    },
    {
      id: 'patrick-blanc', group: 'current', status: 'on', badge: '상설 전시',
      title: '패트릭 블랑: 수직정원', sub: '자연과 예술이 함께 자라는 미술관',
      lead: '미술관 외벽을 따라 식물이 자라는 수직정원입니다. 건물과 자연이 함께 자라는 풍경을 상설로 만날 수 있습니다.',
      period: '2018.06.16 – 상설', place: '부산현대미술관 외벽', artists: '패트릭 블랑',
      works: '설치 1점', curator: '류소영 학예연구사(현재 담당: 최상호 학예연구사)',
      img: 'images/patrick-blanc-poster.jpg', hero: 'images/hero-01.webp',
      poster: true, heroBg: 'images/hero-01.webp', posterImg: 'images/patrick-blanc-poster.jpg', posterTall: true, // 배너: 수직정원 사진 + 오른쪽 작은 포스터
      gallery: ['images/patrick-blanc-poster.jpg', 'images/patrick-blanc-01.jpg', 'images/patrick-blanc-02.jpg', 'images/patrick-blanc-03.jpg', 'images/patrick-blanc-04.jpg', 'images/patrick-blanc-05.jpg', 'images/patrick-blanc-06.jpg'],
      views: 0, type: [],
      desc: [
        '부산현대미술관은 동시대미술에 특화된 미술관으로서 화이트 큐브의 전통적인 전시 형태에서 벗어나 다양한 형식의 예술 작품을 수용하고 관람객 친화적인 미술관이 되고자 고민해왔습니다. 특히, 을숙도(천연기념물 제179호)라는 상징적 장소에 위치한 미술관은 그 장소적 특성과 더불어 환경이 직면한 임박한 과제를 탐구하고 확장된 영역의 동시대미술을 아우를 수 있는 전시를 선보이고자 합니다.',
        '〈수직정원: Vertical Garden〉展은 ‘수직정원의 창시자’이며 ‘수직정원’을 정원 예술의 한 분야로 정착시킨 세계적 명성의 식물학자 ‘패트릭 블랑’의 국내최초 대규모 실외 설치 작업으로 그린아트, 랜드아트와 같은 환경 예술과 그 맥락을 같이 합니다. 패트릭 블랑은 식물학자로서의 전문적 지식을 바탕으로 단순히 식물을 벽에 설치하는 작업이 아닌 식물의 생태와 본능을 연구하고 상호자생이 가능한 식물들을 연결 배치합니다. 더불어 시각적 미를 부각시키는 작업을 통해 식물의 본성을 넘어선 하나의 예술 작품으로 표현합니다. 이번 전시 패트릭 블랑이 부산의 식물 생태계를 직접 조사하고 연구하여 구성한 175종의 토종/토착 식물 4만 4천여 포트를 심어 표현하였습니다.',
        '패트릭 블랑의 수직정원은 도시화와 산업화로 사라져간 자연을 인위적으로 조성하고 자연의 시스템과 흡사한 효과를 내도록 고안되었으며 미술관의 차가운 콘크리트 벽은 수직정원으로 변모하여 생물의 다양성을 위한 귀중한 보고가 될 것입니다. 이번 전시는 예술의 장르와 매체의 경계를 넘어 동시대미술에 대한 이해와 공감의 폭을 넓히는 의미 있는 전시가 될 것입니다.'
      ],
      figure: { src: 'images/patrick-blanc-facade.jpg', caption: '패트릭 블랑: 수직정원, 2018' },
      outline: ['수직정원 개요', '식재와 관리', '관람 안내']
    },
    {
      id: 'gray-box', group: 'past', status: 'end', badge: '지난 전시',
      title: '그레이박스 이후 : 수집에서 전시까지', sub: '기술과 시간, 뉴미디어의 또 다른 가능성',
      lead: '뉴미디어 작품의 매체 특성과 전시 공간의 역사적 변화를 살핍니다.',
      period: '2022.04.15 – 07.17', place: '전시실 2 (2층)', artists: '권하윤, 김희천, 노재운, 람한, 윤지원, 정윤선, PCS×김홍석, SUJANGGO수장고×최하늘, 북 코직, 하룬 파로키, 히토 슈타이얼',
      works: '소장품 기획전', curator: '김가현 학예연구사',
      img: 'images/exhibition-main.jpg', hero: 'images/exhibition-main.jpg',
      views: 1000, type: ['audio', 'vr'],
      // 누리집 온라인 미술관 > 오디오 가이드 (https://www.busan.go.kr/moca/exhibition0401/1528268), 화면설계서 p.10
      audio: { title: '오디오 가이드', ytLabel: '오디오 가이드 듣기', tracks: [
        ['#01 그레이박스 이후: 수집에서 전시까지', 'z4ZC3i31qaM'], ['#02 윤지원_무제 (동영상 루트)', 'o--Ty7ZMPSM'],
        ['#03 하룬 파로키_인터페이스', '4Wbanczyk4g'], ['#04 수장고', '-SKNANPGIMg'],
        ['#05 수장고x최하늘_스트레칭 하는 애', 'UQ-X7ltJHF4'], ['#06 PCSx김홍석_PCS_수집기관 PCS로부터의 초대장', 'QvYnjRVZMsc'],
        ['#07 PCSx김홍석_김홍석_좋은 비평 나쁜 비평 이상한 비평', '3OM_daGWYVw'], ['#08 정윤선_길 위의 진실', 'Y_rFdPpvYEw'],
        ['#09 권하윤_489년', 'ZK2ylCpBILg'], ['#10 노재운_버려진', 'ok6PKHWAayQ'],
        ['#11 북코직_아스키', '9I8_XJ_xxUo'], ['#12 히토 슈타이얼_타워', 'z4_rp7oTwQA'],
        ['#13 람한_룸 타입 (외톨이 시리즈)', 'FRNJWZ2ml3Q'], ['#14 김희천_썰매', 'TqejP0C5oUo']
      ].map(([name, id]) => ({ name, yt: 'https://youtu.be/' + id })) },
      desc: '기술 매체의 발전과의 관계 속에서 전개되는 뉴미디어 작품의 매체 특성과 전시 공간의 역사적 변화를 조망합니다. 기술·시간 기반 작품의 수집과 보존, 전시에 요구되는 현안을 소장 작품을 통해 살핍니다.',
      outline: ['그레이박스 이후 : 수집에서 전시까지', '윤지원 _ 무제 (동영상 루프)', '하룬 파로키 _ 인터페이스']
    },
    {
      id: 'eyes', group: 'past', status: 'end', badge: '지난 전시',
      title: '열 개의 눈', sub: '다양한 감각으로 함께 바라보는 예술',
      lead: '드로잉, 회화, 조각, 설치, 퍼포먼스, 디자인, 아카이브, 만화, 벽화 등 총 70점을 소개합니다.',
      period: '2025.05.03 – 2025.09.07', place: '전시실 4 및 로비 (1층)', artists: '김덕희, 김은설, 엄정순, 조영주, 홍보미, 정연두, 김채린, 라일라, 다이앤 보르사토, 로버트 모리스 외',
      works: '드로잉, 회화, 조각, 설치, 퍼포먼스, 디자인, 아카이브, 만화, 벽화 등 총 70점', curator: '박한나 학예연구사',
      img: 'images/exhibition-thumb-02.jpg', hero: 'images/exhibition-thumb-02.jpg',
      views: 1000, type: ['audio', 'sign', 'voice'],
      desc: '다양한 매체를 통해 시각 언어를 탐구한 전시입니다. 전시 3부 “혼종체”를 포함해 여러 세대와 장르의 작품을 한자리에서 소개합니다.',
      outline: ['전시 1부', '전시 2부', '전시 3부 - 혼종체']
    },
    {
      id: 'wonder-turn', group: 'past', status: 'end', badge: '지난 전시',
      title: '경이로운 전환', sub: 'VR 전시로 다시 만나는 전시 공간',
      lead: '온라인 VR 전시관에서 작품과 공간을 둘러볼 수 있습니다.',
      period: '2021.11.12 – 2022.03.20', place: '온라인 VR 전시관', artists: '-',
      works: 'VR 전시', curator: '-',
      img: 'images/exhibition-thumb-01.webp', hero: 'images/exhibition-thumb-01.webp',
      views: 1000, type: ['vr'],
      desc: '온라인 VR 전시관에서 작품을 감상할 수 있습니다. VR 전시는 크롬이나 마이크로소프트 엣지 브라우저에서 열어주세요.',
      outline: ['VR 전시관 입장', '작품 감상', '전시 안내']
    }
  ];

  /* 부산현대미술관 누리집 지난 전시(https://www.busan.go.kr/moca/exhibition03) 1~2쪽 내용. 이미지는 누리집 원본 주소를 그대로 사용 */
  const MOCA_IMG = (no, size, file = 1) => `https://www.busan.go.kr/comm/getImage?srvcId=BBSTY3&upperNo=${no}&fileTy=ATTACH&fileNo=${file}${size ? '&thumbTy=' + size : ''}`;
  // VR 전시로 표시할 지난 전시 (다원예술_몸, 수집: 결정의 방, 나의 집이 나, 영화 이후)
  const PAST_VR = ['1741765', '1741763', '1722885', '1719199'];
  // 음성해설로 표시할 지난 전시 (심준섭: 기관의 순환, 코뿔소와 유니콘, 문소현: 공원 생활)
  const PAST_VOICE = ['1761381', '1741756', '1719201'];
  const PAST_MOCA = [
    ['1761381', '소장품섬_심준섭: 기관의 순환', '몸 안의 보이지 않는 움직임을 소리와 빛으로', '2026.08.29 – 2026.11.01', '전시실 1 (지하 1층)', '심준섭', '설치, 사운드', '이해리 학예연구사',
      '이명이라는 개인적인 신체 경험에서 출발해, 몸속에서 끊임없이 일어나지만 의식되지 않는 순환과 감각을 드로잉, 사운드, 빛, 인터랙티브 설치로 확장해 온 심준섭 작가의 탐구를 따라가는 소장품 전시입니다.'],
    ['1741765', '부산현대미술관 다원예술_몸, 실험 중', '인간을 닮은 ‘또 다른 몸’에 대한 실험', '2026.04.30 – 2026.07.19', '전시실 4 (1층)', '정금형, 후니다 킴, 권병준', '퍼포먼스, 영상, 설치, 사운드 아트 등', '김소슬 학예연구사',
      '신체 감각을 재구성하거나 기계와 결합한 몸, 인간의 그림자로 새롭게 조립되는 몸을 탐구한 다원예술 전시입니다. 세 개의 분리된 실험실이 매달 하나씩 순차적으로 열리는 방식으로 구성되었습니다.'],
    ['1741763', '수집: 결정의 방', '소장품은 무엇을 기억하기 위해 수집하는가', '2026.04.30 – 2026.07.19', '전시실 5 (2층), 극장을숙 (지하 1층)', '국내외 작가 20명(팀)', '영상, 설치 등', '김가현 학예연구사',
      '미술관의 수집을 사회적·윤리적 진실을 기록하는 결정으로 바라보며, 소장품을 소개하는 데서 나아가 수집 시스템 자체를 드러낸 기획전입니다. 영화, 영상, 애니메이션, 조각, 회화, 뉴미디어 소장품을 함께 선보였습니다.'],
    ['1741760', '소장품섬_몸의 증언: 김순기 · 아나 멘디에타 · 크리스 버든', '말보다 먼저 반응하고 오래 기억하는 몸', '2026.03.21 – 2026.07.19', '전시실 1 (지하 1층)', '김순기, 아나 멘디에타, 크리스 버든', '영상 등', '최상호 학예연구사',
      '기록이 놓친 감각과 흔적을 간직한 몸의 반응이 과거를 현재로 불러내는 ‘증언’이 되는 지점에 주목한 소장품 전시입니다.'],
    ['1741756', '코뿔소와 유니콘', '오래된 이야기의 질서를 오늘의 감각으로', '2026.03.21 – 2026.07.19', '전시실 2 및 전시실 3, 극장을숙 (지하 1층)', '이정윤, 창작공동체A, 추미림, 아야카 후카노, 발린트 자코, 주마디, 마고즈', '회화, 드로잉, 영상, 인터랙티브 아트 등 80여 점', '김성희 학예연구사, 최영민 기록연구사',
      '“오래오래 행복하게 살았답니다”라는 익숙한 결말과 좀처럼 그렇게 끝나지 않는 오늘의 현실 사이에서 출발해, 현실과 환상의 경계를 다시 바라본 전시입니다.'],
    ['1722885', '2025 부산현대미술관 플랫폼_나의 집이 나', '‘축소’를 새로운 도시의 언어로', '2025.11.29 – 2026.03.22', '전시실 4 (1층), 전시실 5 (2층), 을숙마당, 야외정원', '에이디에이치디, 리슨투더시티, 유림도시건축, 서울퀴어콜렉티브 외', '파빌리온, 설치, 인터랙티브 아트, 사운드, 영상, AR', '김가현 학예연구사',
      '인구감소, 1인 가구, 고령화, 돌봄의 재편 등 오늘의 도시 현실 속에서 ‘축소지향적 공간’이라는 건축·도시 전략을 제안하고, 지속가능한 삶의 규모를 탐색한 전시입니다.'],
    ['1719201', '소장품섬_문소현: 공원 생활', '스톱모션으로 그린 평온한 일상의 이면', '2025.11.08 – 2026.02.18', '전시실 1 (지하 1층)', '문소현', '12채널 영상', '박한나 학예연구사',
      '직접 만든 인형을 한 프레임씩 촬영한 12채널 스톱모션 영상 〈공원 생활〉(2016)을 통해, 사회 체제 속에서 소외된 인간의 모습과 일상 뒤에 감춰진 사회의 단면을 보여 준 소장품 전시입니다.'],
    ['1719199', '2025 부산현대미술관 시네미디어_영화 이후', '‘다른 형태의 영화’로 진화하는 오늘의 영화', '2025.09.13 – 2026.02.18', '전시실 2 및 전시실 3, 극장을숙 (지하 1층)', '장 뤽 고다르, 타시타 딘, 로사 바르바, 변재규 등 67명(팀)', '무빙이미지, 영화, 영상 설치 등 112점', '하상민 학예연구사, 김은희·정세라 (공동기획)',
      '영화 매체의 혼종성과 역사적 유산, 기술 환경이 교차하는 지점에서 오늘의 영화가 어떻게 다른 형태로 진화하고 있는지를 탐색한 전시입니다.'],
    ['1702864', '아스트리드 린드그렌 추모상(ALMA) 전시: 책과 그림이 앉은 자리', 'ALMA 수상자와 스웨덴의 그림책', '2025.09.13 – 2025.10.26', '을숙마당 (1층)', 'ALMA 수상자', 'ALMA 수상자 및 스웨덴 관련 도서 약 300권', '최영민 기록연구사',
      '주한스웨덴대사관과 공동기획으로, 아스트리드 린드그렌 추모상(ALMA) 수상자와 스웨덴 관련 도서 약 300권을 소개한 전시입니다.'],
    ['1702862', '힐마 아프 클린트: 적절한 소환', '추상의 선구자를 다시 부르다', '2025.07.19 – 2025.10.26', '전시실 5 (2층)', '힐마 아프 클린트', '회화, 드로잉, 영상, 아카이브 자료 등 140점', '최상호 학예연구사',
      '힐마 아프 클린트 재단, 도쿄국립근대미술관과 협력해 힐마 아프 클린트의 회화, 드로잉, 아카이브 자료 등 140점을 소개한 전시입니다.'],
    ['1702855', '소장품섬_권은비: 노동의 지형학-12개의 장면들', '분절되고 은폐된 노동의 장면을 모으다', '2025.07.19 – 2025.10.19', '전시실 1 (지하 1층)', '권은비', '설치, 사운드 외', '이다솔 학예연구사',
      '자본과 권력이 공간을 배치하는 방식과 그 안에서 분절되는 노동의 문제를 아크릴 조각, 설명글, 음성 해설을 엮어 탐구한 〈노동의 지형학-12개의 장면들〉(2021)을 소개한 소장품 전시입니다.']
  ].map(([no, title, sub, period, place, artists, works, curator, desc]) => ({
    id: 'moca-' + no, group: 'past', status: 'end', badge: '지난 전시', title, sub, lead: sub,
    period, place: '부산현대미술관 ' + place, artists, works, curator,
    img: MOCA_IMG(no, 'L'), hero: MOCA_IMG(no), detailImg: MOCA_IMG(no), views: 0, type: [...(PAST_VR.includes(no) ? ['vr'] : []), ...(PAST_VOICE.includes(no) ? ['voice'] : [])], desc,
    outline: ['전시 개요', '참여 작가', '출품작'], source: 'https://www.busan.go.kr/moca/exhibition03/' + no
  }));
  /* 누리집 (더 쉬운)수어해설(https://www.busan.go.kr/moca/bfart01) 목록. 《열 개의 눈》 수어해설은 기존 '열 개의 눈'에 이미 수어해설로 표시됨 */
  /* 누리집 (더 쉬운)음성해설 《열 개의 눈》 전시 3부 - 혼종체 (https://www.busan.go.kr/moca/bfart02/1676160) */
  const AUDIO_FILE = n => `https://busan.go.kr/comm/getFile?srvcId=BBSTY3&upperNo=1679064&fileTy=ATTACH&fileNo=${n}&bsadmn=Y`;
  const VOICE_HYBRIDS = {
    title: '《열 개의 눈》 전시 3부 - 혼종체 음성해설',
    tracks: [
      { name: '#01. 라파엘 드 그루트', voice: '음성: 원샷한솔', src: AUDIO_FILE(15), yt: 'https://youtu.be/s_uCcBCopbw' },
      { name: '#02. 에밀리 루이스 고시오', voice: '음성: 원샷한솔', src: AUDIO_FILE(17), yt: 'https://youtu.be/VG-62_3Notg' },
      { name: '#03. 김덕희', voice: '음성: 작가', src: AUDIO_FILE(18), yt: 'https://youtu.be/sxTYgdnbYUk' },
      { name: '#04. 김채린', voice: '음성: 작가', src: AUDIO_FILE(19), yt: 'https://youtu.be/Nwqo0EHjJJ8' }
    ],
    scripts: [
      { label: '《열 개의 눈》 음성 스크립트 _ 3부 혼종체 내려받기', href: 'https://www.busan.go.kr/comm/getFile?srvcId=MEDIA&upperNo=21400&fileTy=MEDIA&fileNo=1' },
      { label: '《Seeing with Ten Fingers》 Audio Script _ 3. Hybrids Download', href: 'https://www.busan.go.kr/comm/getFile?srvcId=MEDIA&upperNo=21399&fileTy=MEDIA&fileNo=1' }
    ]
  };
  { const t = PAST_MOCA.find(e => e.id === 'moca-1761381'); if (t) t.audio = VOICE_HYBRIDS; }
  // 화면설계서 p.14~15: 음성해설 목록과 상세에 《열 개의 눈》 전시 3부 - 혼종체를 별도 항목으로 표시
  PAST_MOCA.push({
    id: 'moca-1676160', group: 'past', status: 'end', badge: '지난 전시',
    title: '《열 개의 눈》 전시 3부 - 혼종체', sub: '음성으로 만나는 《열 개의 눈》 3부', lead: '음성으로 만나는 《열 개의 눈》 3부',
    period: '2025.05.03 – 2025.09.07', place: '부산현대미술관 전시실 4 및 로비 (1층)',
    artists: '김덕희, 김은설, 엄정순, 조영주, 홍보미, SEOM:(엄예슬, 서하늬), 김채린, 라움콘(송지은, Q레이터), 라일라(이수연), 정연두, 미션잇(김병수), 다이앤 보르사토, 라파엘 드 그루트, 로버트 모리스, 에밀리 루이스 고시오, 카르멘 파파리아, 피네건 샤논, 해미 클레멘세비츠',
    works: '드로잉, 회화, 조각, 설치, 퍼포먼스, 디자인, 아카이브, 만화, 벽화 등 총 70점', curator: '박한나 학예연구사',
    img: MOCA_IMG('1676160', 'L'), hero: MOCA_IMG('1676160'), detailImg: MOCA_IMG('1676160'),
    views: 0, type: ['voice'], audio: VOICE_HYBRIDS,
    desc: '《열 개의 눈》 전시 3부 「혼종체」의 음성해설입니다. 라파엘 드 그루트, 에밀리 루이스 고시오, 김덕희, 김채린의 작품을 작가와 해설자의 목소리로 소개하며, 국문·영문 음성 스크립트를 함께 제공합니다.',
    outline: ['전시 개요', '참여 작가', '음성해설'], source: 'https://www.busan.go.kr/moca/bfart02/1676160'
  });

  PAST_MOCA.push({
    id: 'moca-1676144', group: 'past', status: 'end', badge: '지난 전시',
    title: '《열 개의 눈》 수어해설', sub: '수어로 만나는 《열 개의 눈》', lead: '수어로 만나는 《열 개의 눈》',
    period: '2025.05.03 – 2025.09.07', place: '부산현대미술관 전시실 4 및 로비 (1층)',
    artists: '김덕희, 김은설, 엄정순, 조영주, 홍보미, SEOM:(엄예슬, 서하늬), 김채린, 라움콘(송지은, Q레이터), 라일라(이수연), 정연두, 미션잇(김병수), 다이앤 보르사토, 라파엘 드 그루트, 로버트 모리스, 에밀리 루이스 고시오, 카르멘 파파리아, 피네건 샤논, 해미 클레멘세비츠',
    works: '드로잉, 회화, 조각, 설치, 퍼포먼스, 디자인, 아카이브, 만화, 벽화 등 총 70점', curator: '박한나 학예연구사',
    img: MOCA_IMG('1676144', 'L'), hero: MOCA_IMG('1676144'), detailImg: MOCA_IMG('1676144'),
    video: 'https://busan.go.kr/comm/getFile?srvcId=BBSTY3&upperNo=1679073&fileTy=ATTACH&fileNo=1&bsadmn=Y', videoStart: 6,
    views: 0, type: ['sign'],
    desc: '미술관의 접근성을 강화하는 프로젝트의 최종 단계로 선보인 국제 기획전 《열 개의 눈》의 수어해설입니다. 드로잉, 회화, 조각, 설치, 퍼포먼스 등 70점의 작품과 전시 내용을 수어 영상으로 소개합니다.',
    outline: ['전시 개요', '참여 작가', '수어해설'], source: 'https://www.busan.go.kr/moca/bfart01/1676144'
  }, {
    id: 'moca-1647984', group: 'past', status: 'end', badge: '지난 전시',
    title: '미술관 밖 프로젝트 #1-6_열 개의 눈', sub: '장애/비장애 커뮤니티와 함께한 6개의 예술 프로젝트', lead: '장애/비장애 커뮤니티와 함께한 6개의 예술 프로젝트',
    period: '2024.09.25 – 2024.10.20', place: '동아대학교 석당미술관',
    artists: '김덕희, 김은설, 엄정순, 조영주, 홍보미, SEOM:', works: '미술관 밖 프로젝트 결과물', curator: '-',
    img: MOCA_IMG('1647984', 'L', 2), hero: MOCA_IMG('1647984', '', 2), detailImg: MOCA_IMG('1647984', '', 2),
    views: 0, type: ['sign'],
    desc: '부산현대미술관이 다양한 장애/비장애 커뮤니티와 함께 진행한 6개의 예술 프로젝트 결과물을 미술관 밖에서 공유한 전시입니다. 2025년 기획전 《열 개의 눈》으로 이어진 프로젝트로, 전시 수어해설 영상이 제공됩니다.',
    outline: ['전시 개요', '참여 작가', '수어해설'], source: 'https://www.busan.go.kr/moca/bfart01/1647984'
  });

  /* 샘플 예정 전시 12건: 목록 화면 확인용 가상 데이터 (실제 전시 정보로 바꿔 주세요) */
  const UPCOMING = [
    ['up-01', '겨울 빛의 산책', '빛과 그림자로 만드는 겨울 정원', '2026.12.12 – 2027.03.01', '전시실 1 (1층)', 'images/upcoming-banner.webp'],
    ['up-02', '물결의 언어', '강과 바다를 닮은 추상 회화', '2026.12.19 – 2027.04.05', '전시실 2 (2층)', 'images/collection-04.webp'],
    ['up-03', '새로운 지구', '기후와 환경을 다룬 미디어 아트', '2027.01.15 – 2027.04.20', '전시실 4 (1층)', 'images/collection-06.webp'],
    ['up-05', '봄의 기록', '사진과 영상으로 담은 을숙도의 봄', '2027.03.06 – 2027.06.14', '로비 (1층)', 'images/hero-02.webp'],
    ['up-06', '조각 공원', '야외정원에 놓이는 현대 조각', '2027.03.20 – 2027.07.05', '야외정원', 'images/together-main.jpg'],
    ['up-07', '디지털 정원', '관람객과 반응하는 미디어 설치', '2027.04.17 – 2027.08.01', '전시실 4 (1층)', 'images/collection-05.webp'],
    ['up-08', '어린이 아틀리에', '어린이가 직접 만드는 전시', '2027.05.08 – 2027.09.12', '어린이 전시실 (지하 1층)', 'images/together-kids.jpg'],
    ['up-09', '여름, 바다로', '바다를 주제로 한 소장품 전시', '2027.06.12 – 2027.09.26', '전시실 2 (2층)', 'images/notice-bg.webp'],
    ['up-10', '책이 된 그림', '아티스트 북과 판화', '2027.07.10 – 2027.10.31', '아카이브실 (2층)', 'images/library-01.jpg'],
    ['up-11', '도시와 강', '부산의 강과 도시를 기록한 작업', '2027.09.04 – 2027.12.19', '전시실 1 (1층)', 'images/exhibition-main.jpg'],
    ['up-12', '함께 사는 법', '공존을 주제로 한 국제 기획전', '2027.10.16 – 2028.01.30', '전시실 1–4 및 로비', 'images/together-family.webp']
  ].map(([id, title, sub, period, place, img]) => ({
    id, group: 'upcoming', status: 'soon', badge: '예정 전시', title, sub, lead: sub, period, place,
    artists: '추후 공개', works: '회화, 설치, 영상 등', curator: '-', img, hero: img, views: 0, type: [],
    desc: `${sub}을(를) 주제로 한 예정 전시입니다. 전시 소개는 확정되는 대로 안내해 드립니다.`,
    outline: ['전시 개요 준비 중']
  }));
  const UP_DESC = {
    'up-01': '《겨울 빛의 산책》은 눈 덮인 수직정원과 겨울 햇살이 만드는 빛과 그림자를 따라 걷는 전시입니다. 계절에 따라 달라지는 미술관의 풍경을 사진, 영상, 설치 작업으로 담아 관람객이 겨울 정원 속을 천천히 산책하듯 감상할 수 있도록 구성했습니다. 차가운 계절 속에서도 이어지는 생명의 리듬을 느껴 보세요.',
    'up-02': [
      '《물결의 언어》는 강과 바다가 만들어 내는 끊임없는 움직임을 추상의 언어로 번역한 작가들의 작업을 소개하는 전시입니다. 낙동강이 바다와 만나는 하구에 자리한 부산현대미술관의 장소성에서 출발하여, 물이 품은 리듬과 흐름, 반복과 변화의 감각을 회화, 설치, 미디어 작업으로 펼쳐 보입니다.',
      '전시는 세 개의 흐름으로 구성됩니다. 첫 번째 「겹」에서는 붓질과 색면이 층층이 쌓이며 만들어 내는 물결의 깊이를 회화로 살펴봅니다. 두 번째 「소용돌이」에서는 책과 오브제를 나선형으로 쌓아 올린 설치 작업을 통해 시간과 기억이 맴도는 흐름을 공간 속에서 체험하도록 합니다. 세 번째 「빛의 파도」에서는 데이터와 빛으로 만든 미디어 작업이 전시실 벽면을 따라 일렁이며, 디지털 시대의 새로운 물결을 보여 줍니다.',
      '고요하게 흐르다가도 순식간에 모양을 바꾸는 물처럼, 작품들은 정해진 형태 없이 관람객의 시선과 움직임에 따라 다른 표정을 드러냅니다. 을숙도의 강바람과 바다 내음을 떠올리며, 말보다 먼저 몸으로 느끼는 물결의 언어에 귀 기울여 보시기 바랍니다.'
    ]
  };
  const UP_GALLERY = {
    'up-01': ['images/upcoming-banner.webp', 'images/winter-walk-01.webp', 'images/winter-walk-02.webp', 'images/winter-walk-03.webp', 'images/winter-walk-04.webp'],
    'up-02': ['images/collection-04.webp', 'images/gallery-wide.jpg', 'images/exhibition-thumb-02.jpg', 'images/collection-06.webp']
  };
  UPCOMING.forEach(e => {
    if (UP_DESC[e.id]) e.desc = UP_DESC[e.id];
    if (UP_GALLERY[e.id]) e.gallery = UP_GALLERY[e.id];
  });

  /* 부산현대미술관 누리집 예정 전시(https://www.busan.go.kr/moca/exhibition02) 2건: 물결의 언어 다음에 표시 */
  const UP_MOCA = [
    ['1714074', 2, '2026 부산현대미술관 플랫폼_공생 직조', '지속 가능한 미래 의복의 가능성', '2026.12.11 – 2027.03.07', '부산현대미술관 전시실 5 (2층)',
      '공모를 통한 선정 작가(팀)', '뉴미디어 아트, 웨어러블 컴퓨팅 & 디바이스, 생태 소재 연구, 데이터 시각화, 바이오 꾸뛰르, 디자인, 웨어러블 로봇 등', '하상민 학예연구사',
      '2023년에 시작해 4회째를 맞는 연례전 《부산현대미술관 플랫폼》은 올해 지속 가능한 소재와 윤리적 생산 방식을 결합한 미래 의복의 확장성과 가능성을 탐구합니다. 예술적 사유와 초학제적 접근으로 지속가능한 의복에 대한 새로운 감각과 실천의 가능성을 제안합니다.'],
    ['1714075', 1, '세상은 어떻게 읽히는가', '‘관람’에서 ‘독해’로', '2026.12.11 – 2027.03.28', '부산현대미술관 전시실 2 및 전시실 3 (지하 1층), 전시실 4 (1층)',
      '국내외 작가 20명(팀)', '회화, 영상, 설치, 아카이브, 소설, 시 등', '최상호 학예연구사',
      '미술관이 오랫동안 전제로 삼아 온 ‘관람’이라는 수동적 응시를 잠시 멈추고, 관객이 작품과 세계를 읽는 ‘독해’의 행위로 들어서도록 제안하는 전시입니다. 의미가 지연되고 충돌하는 지점에서 해석을 만들어 가는 읽기를 통해, 예술 경험의 중심을 즉각적인 감각에서 해석과 오독의 가능성으로 옮겨 봅니다.']
  ].map(([no, file, title, sub, period, place, artists, works, curator, desc]) => ({
    id: 'moca-' + no, group: 'upcoming', status: 'soon', badge: '예정 전시', title, sub, lead: sub,
    period, place, artists, works, curator,
    img: MOCA_IMG(no, 'L', file), hero: MOCA_IMG(no, '', file), detailImg: MOCA_IMG(no, '', file),
    views: 0, type: [], desc, outline: ['전시 개요', '참여 작가', '출품작'],
    source: 'https://www.busan.go.kr/moca/exhibition02/' + no
  }));
  UPCOMING.splice(UPCOMING.findIndex(e => e.id === 'up-01') + 1, 0, ...UP_MOCA); // 겨울 빛의 산책 다음, 물결의 언어 앞
  // 공생 직조: 누리집 작은 이미지 대신 받은 포스터 사용
  { const sc = UPCOMING.find(e => e.id === 'moca-1714074'); if (sc) { sc.img = sc.hero = sc.detailImg = 'images/symbiotic-couture-poster.jpg'; sc.sub = sc.lead = 'Symbiotic Couture · 지속가능한 미래 의복';
    // 받은 전시 자료와 기사(서부산신문·THE NEWS·아이뉴스24·국제뉴스, 2026.12.08)를 바탕으로 다시 작성
    Object.assign(sc, {
      period: '2026.12.11 – 2027.03.07', place: '부산현대미술관 2층 전시실 5', curator: '하상민 학예연구사',
      artists: '공모 선정 5개 팀 · 사위, 어나더선데이, ∇그레디언트, 팀엑시스트, 노드 트리 코퍼스',
      works: '인터랙티브 미디어아트, 키네틱 아트, 인공지능·데이터·영상·사운드를 활용한 뉴미디어아트와 연구·제작 과정 자료',
      more: [['영문명', '2026 BusanMoCA Platform_Symbiotic Couture'], ['관람 시간', '10:00~18:00 (17:30 입장 마감)'], ['휴관일', '매주 월요일, 1월 1일'], ['관람료', '무료 (부산시 통합예약시스템 사전 접수, 잔여석 현장 접수)'], ['문의', '051-220-7400']],
      desc: [
        '《2026 부산현대미술관 플랫폼_공생 직조》는 인간과 자연, 기술이 서로 연결되어 만들어 가는 새로운 공생의 가능성을 탐구하는 전시입니다.',
        '2023년부터 이어 온 부산현대미술관의 연례 기획전 《부산현대미술관 플랫폼》은 동시대 예술의 초학제적 연구를 실험적인 방식으로 소개해 왔습니다. 그동안 인간과 자연, 환경의 연결을 통해 지속 가능한 미래를 살펴본 데 이어, 네 번째인 올해는 지속 가능한 소재와 윤리적인 생산 방식, 미래 의복과 웨어러블 기술을 바탕으로 인간·자연·기술이 함께 연대하고 회복하는 ‘진화된 공생’의 의미를 묻습니다.',
        '전시 제목의 ‘직조’는 단순히 무언가를 만드는 일이 아니라, 서로 다른 실이 교차하며 하나의 직물을 완성하듯 인간과 자연, 기계와 기술이 새롭게 관계를 맺고 연대하는 과정을 뜻합니다. 관람객은 오늘날 약해지거나 끊어진 관계를 돌아보며 공생적 연대의 회복을 함께 생각해 볼 수 있습니다.',
        '공모를 통해 선정된 5개 팀은 인터랙티브 미디어아트, 키네틱 아트, 인공지능, 데이터, 영상과 사운드 등을 접목한 뉴미디어아트 작품과 함께, 각 프로젝트의 연구·제작 과정을 담은 자료를 선보입니다.'
      ],
      lists: [
        { title: '참여 팀',
          figs: [
            { img: 'images/symbiotic-work-1.webp', cap: '유리 상자 안 이끼 덩어리를 빛나는 실이 감싼 설치' },
            { img: 'images/symbiotic-work-2.webp', cap: '빛을 내는 투명 웨어러블 의복과 물결 영상 화면' },
            { img: 'images/symbiotic-work-3.webp', cap: '여러 층으로 짜인 직기(베틀) 구조 도면' },
            { img: 'images/symbiotic-work-4.webp', cap: '흰 옷을 입은 인물들이 겹쳐 보이는 영상 이미지' }
          ],
          figNote: '이미지 출처: 서부산신문 「2026 부산현대미술관 플랫폼, ‘공생 직조’ 개최」(2026.12.08) 기사 사진',
          items: [
          { no: '01', title: '사위', en: 'sawe', desc: '박제호, 정의석, 이재환, 공하임, 서영진' },
          { no: '02', title: '어나더선데이', en: 'Another Sunday', desc: '조소희, 원아름, 이재정, 차예슬 · 바다에서 회수한 폐그물을 소재로 영상과 사운드, 움직이는 기계 장치를 결합한 프로젝트 〈유령어업〉(2026, 부산현대미술관 지원 제작)을 선보입니다.' },
          { no: '03', title: '∇그레디언트', en: '∇Gradient', desc: '김다솜, 유미루, 서바다' },
          { no: '04', title: '팀엑시스트', en: 'Team XIST', desc: '김원종, 한정호, 장호재' },
          { no: '05', title: '노드 트리 코퍼스', en: 'NODE TREE Corpus', desc: '이화영, 정강현, 이상옥, 강정아, 남궁예은' }
        ] },
        { title: '연계 프로그램', items: [
          { no: '01', title: '아티스트 토크', desc: '참여 작가와 대화를 나누며 작품 제작 과정을 들어 봅니다.' },
          { no: '02', title: '공생 팔찌 만들기', desc: '전시실 안 직조 공방에서 누구나 직접 실을 엮어 보는 관람객 참여형 체험입니다.' },
          { no: '03', title: '직조 워크숍', desc: '가족 단위 관람객을 위한 직조 체험 활동입니다.' },
          { no: '04', title: '스페셜 스크리닝', desc: '국내외 단편영화와 다큐멘터리를 상영합니다.' },
          { no: '05', title: '특별 초청 강연 〈새로운 태피스트리: 미래의 실들〉', en: 'The New Tapestry: Threads of the Future', desc: '국제 태피스트리 작가를 초청해 직조 예술의 현재와 미래를 이야기하는 강연 시리즈입니다.' },
          { no: '06', title: '퍼포먼스', desc: '전시 작품과 연계한 공연입니다.' },
          { no: '※', title: '참여 안내', desc: '연계 프로그램은 모두 무료이며, 세부 일정은 부산현대미술관 홈페이지에서 안내합니다.' }
        ] }
      ]
    }); } }
  // 세상은 어떻게 읽히는가: 받은 공식 포스터와 누리집 전시 소개 전문
  { const rw = UPCOMING.find(e => e.id === 'moca-1714075'); if (rw) Object.assign(rw, {
    img: 'images/reading-world-poster-full.webp', hero: 'images/reading-world-poster.webp', detailImg: 'images/reading-world-poster.webp',
    sub: 'The Labor of Reading the World', lead: 'The Labor of Reading the World',
    // 받은 전시 자료(전시 개요·소개 문안·주요 작품)로 다시 작성 (출품작 수는 자료마다 250여·280여 점으로 달라 미술관 확인 필요)
    title: '세상은 어떻게 읽히는가', place: '부산현대미술관 지하 1층 전시실 2·3, 1층 전시실 4',
    artists: '국내외 61명(팀) · 조셉 코수스, 바바라 크루거, 존 조르노, 라이얀 타베트, 안규철, 장영혜중공업 등',
    works: '회화, 사진, 설치, 영상, 사운드, 퍼포먼스 등 280여 점 (부산시 보도자료 기준)', curator: '최상호 학예연구사',
    more: [['영문명', 'The Labor of Reading the World'], ['관람 시간', '10:00~18:00 (17:30 입장 마감)'], ['휴관일', '매주 월요일, 1월 1일'], ['관람료', '무료'], ['문의', '051-220-7400']],
    desc: [
      '《세상은 어떻게 읽히는가》는 우리가 일상에서 마주하는 글과 이미지가 세상을 이해하고 인식하는 방식에 어떠한 영향을 미치는지 탐구하는 국제 기획전입니다.',
      '국내외 작가 61명(팀)이 참여하는 이번 전시는 회화, 사진, 영상, 설치, 사운드, 퍼포먼스 등 다양한 예술적 표현을 통해 언어와 이미지의 관계를 조명합니다.',
      '전시장은 한 권의 사전처럼 구성됩니다. 작품은 작가 이름의 한글 가나다순에 따라 배치되며, 관람객은 자신의 관심과 호기심에 따라 자유롭게 작품을 선택하고 감상할 수 있습니다. 사전에서 궁금한 단어를 찾듯, 마음이 가는 작품에서 시작해 나만의 순서로 세상을 읽어 보세요.',
      '문자를 바라보고, 소리를 듣고, 직접 글을 쓰는 경험을 통해 익숙하게 받아들여 왔던 세상의 모습과 그 이면에 자리한 다양한 의미를 새롭게 발견하는 시간이 될 것입니다.'
    ],
    picks: [
      { no: '01', title: '조셉 코수스 – 하나이자 세 개인 문', en: 'Joseph Kosuth, One and Three Doors, 1965', desc: '실제 문과 그 문을 찍은 사진, 사전에 적힌 문의 정의를 나란히 놓은 개념미술 작품입니다. 같은 대상이 실물과 이미지, 언어를 통해 어떻게 다르게 인식되는지 보여 줍니다.' },
      { no: '02', title: '바바라 크루거 – 대형 한글 설치 작품', en: 'Barbara Kruger', img: 'images/reading-kruger.webp', alt: '미술관 로비 벽면을 채운 검은 바탕 흰 글씨의 대형 한글 설치 작품', desc: '미술관 로비 양쪽 벽면에 각각 약 18m와 20m 규모의 한글 신작 두 점을 설치했습니다. 커다란 문자와 질문으로 관람객에게 직접 말을 건넵니다.' },
      { no: '03', title: '존 조르노 – 전화로 듣는 시', en: 'John Giorno, Dial-A-Poem', desc: '관람객이 다이얼 전화기의 수화기를 들고 시인과 예술가들의 낭독을 듣는 참여형 작품입니다. 문학과 사운드, 일상의 사물을 하나로 엮습니다.' },
      { no: '04', title: '라이얀 타베트 – 모두를 위한 아랍어', en: 'Rayyane Tabet, Arabic for All', img: 'images/reading-tabet.webp', alt: '흰 벽에 검은 아랍어 문자를 크게 늘어놓은 벽화 작품', desc: '아랍어 문자를 임의로 늘어놓아 아름다운 서예처럼 보이지만 실제로는 뜻을 전하지 않는 글자로, 언어와 이미지의 관계를 묻습니다.' },
      { no: '05', title: '안규철 – 1000명의 시(詩)', en: 'Ahn Kyuchul', desc: '관람객이 마음에 드는 시를 골라 직접 옮겨 적는 참여형 신작입니다. 완성된 두 장 가운데 한 장은 전시장에 남기고, 다른 한 장은 관람객이 가져갈 수 있습니다.' },
      { no: '06', title: '장영혜중공업 – 이게 다인가요?', en: 'YOUNG-HAE CHANG HEAVY INDUSTRIES', desc: '음악에 맞춰 세 개의 화면에 서로 다른 문장이 빠르게 나타나는 미디어아트 작품입니다. 어느 화면에 집중하느냐에 따라 서로 다른 이야기를 경험하게 됩니다.' }
    ]
  }); }

  // 공생 직조·세상은 어떻게 읽히는가: 2026.12.11 개막 → 예정 전시에서 빼고 현재 전시 맨 앞으로
  ['moca-1714074', 'moca-1714075'].forEach(id => {
    const i = UPCOMING.findIndex(e => e.id === id); if (i < 0) return;
    const [e] = UPCOMING.splice(i, 1);
    Object.assign(e, { group: 'current', status: 'on', badge: '기획 전시' });
    EXH.unshift(e);
  });

  /* 샘플 현재 전시 10건: 목록 화면 확인용 가상 데이터 (실제 전시 정보로 바꿔 주세요) */
  const SAMPLE = [
    ['sample-01', '바다의 기억', '낙동강 하구의 소리와 풍경', '2026.09.05 – 2027.01.18', '전시실 1 (1층)', 'images/hero-02.webp', '기획 전시'],
    ['sample-02', '빛의 정원', '빛과 식물이 만드는 설치 작품', '2026.10.10 – 2027.02.28', '전시실 2 (2층)', 'images/collection-04.webp', '기획 전시'],
    ['sample-03', '도시의 시간', '사진으로 기록한 부산의 변화', '2026.08.20 – 2026.12.27', '전시실 3 (2층)', 'images/collection-05.webp', '소장품 전시'],
    ['sample-04', '소리의 지도', '사운드 아트와 미디어 설치', '2026.11.01 – 2027.03.15', '전시실 4 (1층)', 'images/collection-06.webp', '미디어 전시'],
    ['sample-05', '을숙도의 철새', '철새의 이동을 따라가는 영상 작업', '2026.10.24 – 2027.02.07', '로비 (1층)', 'images/notice-bg.webp', '기획 전시'],
    ['sample-06', '종이 위의 숲', '드로잉과 판화로 만나는 숲', '2026.09.18 – 2027.01.04', '전시실 3 (2층)', 'images/library-01.jpg', '소장품 전시'],
    ['sample-07', '상상 놀이터', '가족이 함께 즐기는 체험 전시', '2026.07.01 – 2027.06.30', '어린이 전시실 (지하 1층)', 'images/together-kids.jpg', '어린이 전시'],
    ['sample-08', '새로운 재료, 새로운 조각', '재활용 소재로 만든 조각', '2026.10.02 – 2027.01.31', '야외정원', 'images/detail_view01.jpg', '기획 전시'],
    ['sample-09', '아카이브 룸', '미술관이 걸어온 시간의 기록', '2026.06.16 – 상설', '아카이브실 (2층)', 'images/library-02.jpg', '상설 전시'],
    ['sample-10', '함께 그리는 풍경', '시민과 함께 만드는 참여 프로젝트', '2026.11.07 – 2027.02.21', '로비 및 야외정원', 'images/together-family.webp', '참여 전시']
  ];
  const firstPast = EXH.findIndex(e => e.group === 'past');
  EXH.splice(firstPast, 0, ...SAMPLE.map(([id, title, sub, period, place, img, badge]) => ({
    id, group: 'current', status: 'on', badge, title, sub, lead: sub, period, place,
    artists: '추후 공개', works: '회화, 설치, 영상 등', curator: '-', img, hero: img, views: 0, type: ['audio'],
    desc: `${sub}을(를) 주제로 한 전시입니다. 전시 소개 문구는 확정되는 대로 바뀝니다.`,
    outline: ['전시 개요', '주요 작품', '관람 안내']
  })));
  {
    // 누리집 지난 전시를 더한 뒤, 지난 전시는 시작일이 최근인 순서로 정렬
    const at = EXH.findIndex(e => e.group === 'past');
    const past = [...PAST_MOCA, ...EXH.slice(at)];
    const key = e => (e.period.match(/\d{4}\.\d{2}\.\d{2}/) || [''])[0];
    past.sort((a, b) => key(b).localeCompare(key(a)));
    // 《열 개의 눈》 수어해설은 목록 맨 앞에 고정
    // 그다음 《열 개의 눈》 전시 3부 - 혼종체(음성해설) 순서로 고정
    ['moca-1676160', 'moca-1676144'].forEach(id => {
      const pin = past.findIndex(e => e.id === id);
      if (pin > 0) past.unshift(...past.splice(pin, 1));
    });
    EXH.splice(at, EXH.length - at, ...past);
  }
  /* VR 전시 상세: 이미지 대신 VR 전시장(Matterport) 화면.
     누리집 온라인 미술관 > VR 전시(https://www.busan.go.kr/moca/exhibition0402)에 실제 VR이 있는 전시는 경이로운 전환뿐.
     나머지는 누리집의 비슷한 VR 전시로 임시(테스트) 연결함 — 실제 VR 주소를 받으면 아래 값만 바꾸면 됨 */
  /* search:data-end */
  const VR_TOUR = {
    'wonder-turn': 'dckiqc5aUzi',   // 경이로운 전환 (실제)
    'moca-1741765': 'pgDouDCN7xX',  // 다원예술_몸, 실험 중 ← 테스트: 감각의 문법
    'moca-1741763': '7H4CH3LmFCD',  // 수집: 결정의 방 ← 테스트: MoCA Collection#1
    'moca-1722885': 'bWj42rwWyTX',  // 플랫폼_나의 집이 나 ← 테스트: 혁명은 도시적으로
    'moca-1719199': 'yDf6TxQxHQp',  // 시네미디어_영화 이후 ← 테스트: 신실한 실패: 재현 불가능한 재현
    'gray-box': 'UzV9rdCNuaB'       // 그레이박스 이후 ← 테스트: 그 후, 그 뒤,
  };
  EXH.forEach(e => {
    if (e.group !== 'past' || !e.type.includes('vr')) return;
    e.vr = VR_TOUR[e.id] ? { id: VR_TOUR[e.id] } : { id: VR_TOUR['wonder-turn'], sample: '경이로운 전환' };
  });

  /* hero slides per tab */
  const INTRO = {
    past: { promo: true, kicker: 'EXHIBITION ARCHIVE', title: ['온라인 아카이브에서', '다시 만나는 지난 전시'], sub: '지난 전시를 온라인에서 다시 볼 수 있습니다.', tagline: 'Art, beyond time.' },
    upcoming: { seasons: [['봄','images/season-spring.webp'],['여름','images/season-summer.webp'],['가을','images/season-autumn.webp'],['겨울','images/upcoming-banner.webp']], kicker: 'COMING SOON', title: '다음 시즌의 부산현대미술관', sub: '예정전시를 주목하세요' }
  };
  const SLIDES = { current: ['re-saesae-chair', 'patrick-blanc'], upcoming: ['up-01', 'up-02', 'up-03'], past: ['gray-box', 'eyes', 'wonder-turn'] };

  const TYPE_LABEL = { audio: '오디오가이드', vr: 'VR 전시', sign: '수어해설', voice: '음성해설' };
  const TAB_LABEL = { current: '현재 전시', upcoming: '예정 전시', past: '지난 전시' };
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="6" width="3" height="12" rx=".5"/><rect x="14" y="6" width="3" height="12" rx=".5"/></svg>';
  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 6l10 6-10 6z"/></svg>';

  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const all = () => [...EXH, ...UPCOMING];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastTab = 'current';

  /* ---------- cards ---------- */
  function badge(e) {
    const cls = e.status === 'soon' ? 'soon' : e.status === 'end' ? 'end' : '';
    return `<span class="badge ${cls}">${esc(e.badge)}</span>`;
  }

  const query = { current: '', upcoming: '', past: '' };
  let pastFilter = 'all';
  const match = (e, q) => !q || (e.title + ' ' + e.sub + ' ' + e.artists).toLowerCase().includes(q.toLowerCase());
  const EMPTY = '<p class="empty">검색 결과가 없습니다.</p>';

  // 오디오가이드가 있는 지난 전시 카드에 표시하는 헤드폰 아이콘
  const AUDIO_ICO = '<span class="audio-ico" role="img" aria-label="오디오가이드 제공"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.6"/></svg></span>';
  // VR 전시가 있는 지난 전시 카드에 표시하는 VR 고글 아이콘
  const VR_ICO = '<span class="audio-ico" role="img" aria-label="VR 전시 제공"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5h17a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-4.2l-2.3-2.6a1.3 1.3 0 0 0-2 0l-2.3 2.6H3.5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1z"/><circle cx="7.5" cy="12.5" r="1.4"/><circle cx="16.5" cy="12.5" r="1.4"/></svg><b>VR</b></span>';
  // 수어해설이 있는 지난 전시 카드에 표시하는 손 모양 아이콘
  // 두 손이 마주 보며 움직이는 모양 + '수어' 글자 (VR 아이콘과 같은 구성)
  const SIGN_HAND = '<path d="M8 12.5V5.8a1.3 1.3 0 0 1 2.6 0V11"/><path d="M10.6 10.5V4.3a1.3 1.3 0 0 1 2.6 0V11"/><path d="M13.2 10.8V5.3a1.3 1.3 0 0 1 2.6 0v6.2"/><path d="M15.8 11.2V8.3a1.3 1.3 0 0 1 2.6 0v5.4a6.6 6.6 0 0 1-6.6 6.6h-.6a6 6 0 0 1-4.7-2.3l-2.9-3.6a1.35 1.35 0 0 1 2-1.8L8 14.4"/>';
  const SIGN_ICO = '<span class="audio-ico sign-ico" role="img" aria-label="수어해설 제공"><svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'
    + '<g transform="translate(-2 5.2) rotate(-12 12 12) scale(.82)">' + SIGN_HAND + '</g>'
    + '<g transform="translate(34 3.4) rotate(12 -12 12) scale(-.82 .82)">' + SIGN_HAND + '</g>'
    + '<path d="M13.5 4a3.6 3.6 0 0 1 5 0" stroke-width="1.5"/><path d="M11.6 2a6.4 6.4 0 0 1 8.8 0" stroke-width="1.3" opacity=".7"/>'
    + '</svg></span>';
  // 음성해설이 있는 지난 전시 카드에 표시하는 스피커 아이콘
  const VOICE_ICO = '<span class="audio-ico" role="img" aria-label="음성해설 제공"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4a.8.8 0 0 1-.8-.8V10.3a.8.8 0 0 1 .8-.8z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18.2 6.5a8 8 0 0 1 0 11"/></svg></span>';
  const cardIcons = e => {
    if (e.group !== 'past') return '';
    const icons = (e.type.includes('vr') ? VR_ICO : '') + (e.type.includes('audio') ? AUDIO_ICO : '') + (e.type.includes('sign') ? SIGN_ICO : '') + (e.type.includes('voice') ? VOICE_ICO : '');
    return icons ? `<span class="card-icos">${icons}</span>` : '';
  };
  // 예정 전시 카드: 시작일까지 남은 날 (화면설계서 p.5 'D-15' 표시)
  const dDay = e => {
    if (e.group !== 'upcoming') return '';
    const m = e.period.match(/(\d{4})\.(\d{2})\.(\d{2})/);
    if (!m) return '';
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const n = Math.round((new Date(+m[1], m[2] - 1, +m[3]) - now) / 86400000);
    if (n < 0) return '';
    return `<span class="dday" aria-label="개막까지 ${n}일">${n === 0 ? 'D-DAY' : 'D-' + n}</span>`;
  };
  function card(e) {
    return `<a class="card reveal" href="#detail/${e.id}">
      <div class="frame"><img src="${e.img}" alt="${esc(e.title)} 대표 이미지" loading="lazy">${cardIcons(e)}${dDay(e)}</div>
      <span class="kind ${e.status === 'end' ? 'end' : ''}">${esc(e.badge)}</span>
      <h4>${esc(e.title)}</h4>
      <p>${esc(e.sub)}</p>
      <div class="meta"><b>${esc(e.period)}</b><span>${esc(e.place)}</span></div>
    </a>`;
  }

  function renderCurrent() {
    const list = EXH.filter(e => e.group === 'current' && match(e, query.current));
    $('#curGrid').innerHTML = list.map(card).join('') || EMPTY;
    $('#curCount').textContent = list.length;
  }

  /* 예정 전시 달력: 연도를 고르고, 녹색 점이 있는 달을 누르면 그 달에 시작하는 전시만 보인다 */
  const start = e => { const m = e.period.match(/(\d{4})\.(\d{2})/); return m ? { y: +m[1], m: +m[2] } : null; };
  const TODAY = { y: 2026, m: 11 };
  let calYear = 2027, calMonth = null;

  function renderUpcoming() {
    const up = UPCOMING.filter(e => {
      if (!match(e, query.upcoming)) return false;
      if (!calMonth) return true;
      const s = start(e);
      return s && s.y === calYear && s.m === calMonth;
    });
    $('#upGrid').innerHTML = up.map(card).join('') || EMPTY;
    $('#upCount').textContent = up.length;
    $('#calNote').textContent = calMonth ? `${calYear}년 ${calMonth}월에 시작하는 예정 전시` : '전체 예정 전시';
    document.querySelectorAll('[data-year]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.year === calYear)));
    $('#calAll').setAttribute('aria-pressed', String(!calMonth));
    $('#months').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m => {
      const n = UPCOMING.filter(e => { const s = start(e); return s && s.y === calYear && s.m === m; }).length;
      const now = calYear === TODAY.y && m === TODAY.m;
      const on = calMonth === m;
      return `<li class="${n ? 'has' : ''} ${now ? 'now' : ''} ${on ? 'on' : ''}"><button type="button" data-month="${m}" ${n ? '' : 'disabled'} aria-pressed="${on}" aria-label="${calYear}년 ${m}월${n ? ` 예정 전시 ${n}건` : ', 예정 전시 없음'}">${m}월</button></li>`;
    }).join('');
  }

  function renderPast(filter) {
    if (filter) pastFilter = filter;
    const list = EXH.filter(e => e.group === 'past' && (pastFilter === 'all' || e.type.includes(pastFilter)) && match(e, query.past));
    $('#pastGrid').innerHTML = list.map(card).join('') || '<p class="empty">해당하는 지난 전시가 없습니다.</p>';
    $('#pastCount').textContent = list.length;
  }

  /* ---------- hero slider ---------- */
  let slideItems = [], cur = 0, timer = null, paused = false;

  let seasonTimer = null;
  function initSeasons(box) {
    const imgs = [...box.querySelectorAll('img.season')], dots = [...box.querySelectorAll('.season-dots button')];
    if (!imgs.length) return;
    const IN = 1.08, OUT = 1, STEP = 5000;
    const scaleOf = im => { const m = getComputedStyle(im).transform; return m && m !== 'none' ? new DOMMatrix(m).a : 1; };
    let s = -1;
    const show = i => {
      const next = (i + imgs.length) % imgs.length;
      if (next === s) return;
      const prev = imgs[s];
      // 이어받기: 새 장면은 이전 장면이 멈춘 크기에서 시작해 반대 방향으로 움직인다
      let from = IN;
      if (prev) {
        from = scaleOf(prev);
        prev.style.transition = 'opacity 1.4s ease';
        prev.style.transform = `scale(${from})`;
      }
      s = next;
      const im = imgs[s];
      if (!reduce) {
        const to = from > (IN + OUT) / 2 ? OUT : IN;
        im.style.transition = 'none';
        im.style.transform = `scale(${from})`;
        void im.offsetWidth;
        im.style.transition = `opacity 1.4s ease, transform ${STEP}ms ease-in-out`;
        im.style.transform = `scale(${to})`;
      }
      imgs.forEach((x, k) => x.classList.toggle('cur', k === s));
      dots.forEach((d, k) => d.setAttribute('aria-current', k === s ? 'true' : 'false'));
    };
    const run = () => { clearInterval(seasonTimer); if (!reduce) seasonTimer = setInterval(() => show(s + 1), 5000); };
    dots.forEach((d, k) => d.addEventListener('click', () => { show(k); run(); }));
    show(0); run();
  }

  function renderSlides(tab) {
    clearInterval(seasonTimer);
    $('#slides').classList.toggle('is-promo', !!(INTRO[tab] && INTRO[tab].promo));
    if (INTRO[tab] && INTRO[tab].promo) {
      const t = INTRO[tab];
      slideItems = [t];
      $('#slides').innerHTML = `
      <article class="slide on promo" aria-hidden="false">
        <div class="pr-copy">
          <span class="pr-kicker">${esc(t.kicker)}</span>
          <h2>${t.title.map(esc).join('<br>')}</h2>
          <p>${esc(t.sub)}</p>
        </div>
        <p class="pr-tag" aria-hidden="true">${esc(t.tagline)}</p>
      </article>`;
      $('#sPrev').hidden = true;
      $('#sNext').hidden = true;
      setSlide(0);
      clearInterval(timer);
      return;
    }
    if (INTRO[tab]) {
      const t = INTRO[tab];
      slideItems = [t];
      $('#slides').innerHTML = `
      <article class="slide on is-intro" aria-hidden="false">
        ${t.seasons ? t.seasons.map(([n, src]) => `<img class="season" src="${src}" alt="" data-season="${n}">`).join('') : `<img src="${t.img}" alt="">`}
        <div class="shade"></div>
        <div class="sl-copy">
          <span class="sl-kicker">${esc(t.kicker)}</span>
          <h2>${esc(t.title)}</h2>
        </div>
        <p class="intro-sub">${esc(t.sub)}</p>
        ${t.seasons ? `<div class="season-dots" role="group" aria-label="계절 배경 선택">${t.seasons.map(([n]) => `<button type="button">${n}</button>`).join('')}</div>` : ''}
      </article>`;
      $('#sPrev').hidden = true;
      $('#sNext').hidden = true;
      setSlide(0);
      clearInterval(timer);
      initSeasons($('#slides'));
      return;
    }
    slideItems = SLIDES[tab].map(id => all().find(x => x.id === id)).filter(Boolean);
    $('#slides').innerHTML = slideItems.map((e, i) => `
      <article class="slide${i === 0 ? ' on' : ''}${e.poster ? ' is-poster' : ''}${e.heroBg ? ' has-bg' : ''}${e.heroFlip ? ' bg-flip' : ''}${e.posterTall ? ' poster-tall' : ''}" aria-hidden="${i === 0 ? 'false' : 'true'}">
        <img src="${e.heroBg || e.hero}" alt="">
        <div class="shade"></div>
        ${e.poster ? `<div class="sl-poster"><img src="${e.posterImg || e.hero}" alt="${esc(e.title)} 포스터"></div>` : ''}
        ${e.tagline && !e.poster ? `<p class="tagline">${esc(e.tagline)}</p>` : ''}
        <div class="sl-copy">
          <span class="label">${esc(e.badge)}</span>
          <h2>${esc(e.title)}</h2>
          <p class="sl-sub">${esc(e.sub)}</p>
          <ul class="sl-meta">
            <li>${esc(e.period)}</li>
            <li>${PIN}${esc(e.place)}</li>
          </ul>
        </div>
        <a class="sl-btn" href="#detail/${e.id}">전시 자세히 보기 ${ARROW}</a>
      </article>`).join('');
    const multi = slideItems.length > 1;
    $('#sPrev').hidden = !multi;
    $('#sNext').hidden = !multi;
    setSlide(0);
    startTimer();
  }

  function setSlide(i) {
    if (!slideItems.length) return;
    cur = (i + slideItems.length) % slideItems.length;
    document.querySelectorAll('.slide').forEach((s, k) => {
      s.classList.toggle('on', k === cur);
      s.setAttribute('aria-hidden', k === cur ? 'false' : 'true');
    });
  }

  function startTimer() {
    clearInterval(timer);
    if (slideItems.length > 1 && !paused && !reduce) timer = setInterval(() => setSlide(cur + 1), 6000);
  }

  function move(step) { setSlide(cur + step); startTimer(); }

  /* ---------- detail ---------- */
  function showDetail(id) {
    const e = all().find(x => x.id === id);
    if (!e) return showTab('current');
    lastTab = e.group;
    setActive(e.group);
    setTitle(TAB_LABEL[e.group]);
    $('#crumbCur').textContent = TAB_LABEL[e.group];
    ['current', 'upcoming', 'past'].forEach(n => { $('#panel-' + n).hidden = true; });
    $('#hero').hidden = true;
    clearInterval(timer);
    $('#panel-detail').hidden = false;

    $('#detailBody').innerHTML = `
      <div class="dt-head reveal">
        <span class="kicker">EXHIBITION</span>
        <h2>${esc(e.title)}</h2>
        <div class="dt-line">
          <p>${esc(e.period)}<i></i>${esc(e.place)}<i></i>조회수 ${Number(e.views).toLocaleString('ko-KR')}</p>
          <div class="dt-acts">
            <button type="button" data-act="like" aria-label="관심 전시" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
            <div class="share-wrap">
              <button type="button" data-act="share" aria-label="공유하기" aria-expanded="false" aria-controls="sharePop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg></button>
              <div class="share-pop" id="sharePop" hidden>
                <button type="button" data-sns="band" aria-label="네이버 밴드로 공유"><svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="8" fill="#26b54a"/><text x="20" y="24" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" font-family="Arial,sans-serif">BAND</text></svg></button>
                <button type="button" data-sns="kakao" aria-label="카카오톡으로 공유"><svg viewBox="0 0 40 40"><path d="M20 6C11.7 6 5 11.4 5 18c0 4.3 2.8 8 7 10.1l-1.6 5.9 6.7-4.5c1 .1 1.9.2 2.9.2 8.3 0 15-5.4 15-12S28.3 6 20 6z" fill="#b8b8b8"/><text x="20" y="21.5" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="Arial,sans-serif">TALK</text></svg></button>
                <button type="button" data-sns="x" aria-label="X로 공유"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#b8b8b8"/><g transform="translate(11 11) scale(.75)"><path fill="#fff" d="M17.5 3h3.3l-7.2 8.2L22 21h-6.6l-5.2-6.8L4.3 21H1l7.7-8.8L.6 3h6.8l4.7 6.2L17.5 3zm-1.2 16h1.8L6.5 4.9H4.6L16.3 19z"/></g></svg></button>
                <button type="button" data-sns="facebook" aria-label="페이스북으로 공유"><svg viewBox="0 0 40 40"><path fill="#b8b8b8" d="M22.5 13h4V7h-4.2c-4.6 0-6.8 2.8-6.8 7v3H12v6h3.5v14h6.5V23h4.3l.7-6h-5v-2.5c0-1 .5-1.5 1.5-1.5z"/></svg></button>
                <p class="share-msg" hidden></p>
              </div>
            </div>
            <button type="button" data-act="print" aria-label="인쇄하기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/></svg></button>
          </div>
        </div>
      </div>
      ${e.gallery ? `
      <div class="dt-gallery reveal" id="dtGallery" tabindex="0" aria-roledescription="carousel" aria-label="${esc(e.title)} 이미지 슬라이드">
        <div class="g-stage">
          ${e.gallery.map((src, i) => `<img class="g-img${i === 0 ? ' on' : ''}${/poster|portrait/.test(src) ? ' g-contain' : ''}" src="${src}" alt="${esc(e.title)} 이미지 ${i + 1}" ${i ? 'loading="lazy"' : ''}>`).join('')}
          <button type="button" class="g-nav g-prev" aria-label="이전 이미지"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button type="button" class="g-nav g-next" aria-label="다음 이미지"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></button>
          <p class="g-count" aria-live="polite"><b>1</b> / ${e.gallery.length}</p>
        </div>
        <div class="g-thumbs">
          ${e.gallery.map((src, i) => `<button type="button" data-g="${i}" aria-label="${i + 1}번 이미지 보기"${i === 0 ? ' aria-current="true"' : ''}><img src="${src}" alt="" loading="lazy"></button>`).join('')}
        </div>
      </div>` : e.vr ? `<div class="dt-vr reveal">
        <div class="vr-stage"><iframe src="https://my.matterport.com/show/?m=${e.vr.id}&play=1&qs=1&ts=2&lp=1&brand=0" title="${esc(e.title)} VR 전시장 둘러보기" allow="fullscreen; xr-spatial-tracking; autoplay" allowfullscreen loading="lazy"></iframe></div>
        <div class="vr-bar"><p><b>VR 전시장 둘러보기</b>${e.vr.sample ? `<span>예시 화면: 《${esc(e.vr.sample)}》 VR 전시장</span>` : '<span>화면을 끌어 둘러보고, 바닥의 원을 눌러 이동하세요.</span>'}</p>
        <a href="https://my.matterport.com/show/?m=${e.vr.id}&play=1" target="_blank" rel="noopener">새 창에서 크게 보기 ↗</a></div>
      </div>` : e.video ? `<div class="dt-visual dt-video reveal"><video controls preload="metadata" playsinline aria-label="${esc(e.title)} 영상"><source src="${e.video}#t=${e.videoStart || 0.5}" type="video/mp4">영상을 재생할 수 없는 브라우저입니다.</video></div>` : `<div class="dt-visual reveal"><img src="${e.detailImg || e.img}" alt="${esc(e.title)} 작품 이미지"></div>`}
      ${e.audio ? `
      <section class="dt-audio reveal" aria-label="${esc(e.audio.title)}">
        <div class="au-head">
          <div><span class="au-kicker">${e.audio.ytLabel ? 'AUDIO GUIDE' : 'AUDIO DESCRIPTION'}</span><h3>${esc(e.audio.title)}</h3></div>
          <p class="au-total">총 <b>${e.audio.tracks.length}</b>개 해설</p>
        </div>
        <ol class="au-list">
          ${e.audio.tracks.map(t => {
            const m = t.name.match(/^#(\d+)\.?\s*(.*)$/);
            const no = m ? m[1] : '', name = m ? m[2] : t.name;
            return `<li class="au-card${t.src ? '' : ' no-player'}">
            <div class="au-top">
              ${no ? `<span class="au-no" aria-hidden="true">${no}</span>` : ''}
              <p class="au-name">${no ? `<span class="sr-only">${no}번 </span>` : ''}${esc(name)}${t.voice ? `<br><span class="au-voice"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>${esc(t.voice)}</span>` : ''}</p>
            </div>
            ${t.src ? `<audio controls preload="none" src="${t.src}" aria-label="${esc(name)} 음성해설"></audio>` : ''}
            ${t.yt ? `<a class="au-yt" href="${t.yt}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>${esc(e.audio.ytLabel || '유튜브로 듣기')}</a>` : ''}
          </li>`;
          }).join('')}
        </ol>
        ${e.audio.scripts ? `<div class="au-scripts">${e.audio.scripts.map(s => `<a class="au-script" href="${s.href}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/></svg></i><span>${esc(s.label)}<small>${/[가-힣]/.test(s.label) ? '국문 스크립트' : 'English script'}</small></span></a>`).join('')}</div>` : ''}
      </section>` : ''}
      <div class="dt-body reveal">
        <h3>전시개요</h3>
        ${[].concat(e.desc).map(t => `<p class="desc${t.startsWith('* ') ? ' desc-note' : ''}">${esc(t)}</p>`).join('')}
        ${(e.lists || (e.picks ? [{ title: '주요 작품', items: e.picks }] : [])).map(l => `<h3 class="dt-sub">${esc(l.title)}</h3>${l.figs ? `<div class="dt-figs">${l.figs.map(g => `<figure><div class="fg-img"><img src="${g.img}" alt="${esc(g.cap)}" loading="lazy"></div><figcaption>${esc(g.cap)}</figcaption></figure>`).join('')}</div>${l.figNote ? `<p class="dt-fignote">${esc(l.figNote)}</p>` : ''}` : ''}<ul class="dt-picks">${l.items.map(p => `<li class="pick${p.img ? '' : ' no-img'}">${p.img ? `<div class="pick-img"><img src="${p.img}" alt="${esc(p.alt || p.title)}" loading="lazy"></div>` : ''}<div class="pick-txt"><b class="pick-no">${p.no}</b><h4>${esc(p.title)}</h4>${p.en ? `<p class="pick-en">${esc(p.en)}</p>` : ''}<p class="pick-desc">${esc(p.desc)}</p></div></li>`).join('')}</ul>`).join('')}
        ${e.figure ? `<figure class="dt-figure"><img src="${e.figure.src}" alt="${esc(e.figure.caption)}" loading="lazy"><figcaption>${esc(e.figure.caption)}</figcaption></figure>` : ''}
        <dl class="dt-info">
          <div><dt>기간</dt><dd>${esc(e.period)}</dd></div>
          <div><dt>참여작가</dt><dd>${esc(e.artists)}</dd></div>
          <div><dt>장소</dt><dd>${esc(e.place)}</dd></div>
          <div><dt>출품작</dt><dd>${esc(e.works)}</dd></div>
          <div><dt>전시담당</dt><dd>${esc(e.curator)}</dd></div>
          ${e.more ? e.more.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('') : ''}
          ${e.size ? `<div><dt>작품 규모</dt><dd><ul class="dt-size">${e.size.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('')}</ul></dd></div>` : ''}
        </dl>
      </div>`;
    $('#detailBody').querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => {
      const act = b.dataset.act;
      if (act === 'like') b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      else if (act === 'print') window.print();
      else {
        const pop = $('#sharePop');
        pop.hidden = !pop.hidden;
        b.setAttribute('aria-expanded', String(!pop.hidden));
      }
    }));
    $('#detailBody').querySelectorAll('[data-sns]').forEach(s => s.addEventListener('click', () => shareTo(s.dataset.sns, e)));
    if (e.gallery) initGallery($('#dtGallery'));
    play('#panel-detail');
    $('#panel-detail').scrollIntoView({ block: 'start' });
  }

  /* ---------- detail image slider ---------- */
  function initGallery(box) {
    const imgs = [...box.querySelectorAll('.g-img')];
    const thumbs = [...box.querySelectorAll('[data-g]')];
    const count = box.querySelector('.g-count b');
    const strip = box.querySelector('.g-thumbs');
    // 썸네일 줄: 넘치면 가로 스크롤 (터치는 손가락으로, 마우스는 끌기·휠로)
    const keepInView = t => {
      const l = t.offsetLeft - strip.offsetLeft, r = l + t.offsetWidth;
      if (l < strip.scrollLeft) strip.scrollTo({ left: l - 10, behavior: 'smooth' });
      else if (r > strip.scrollLeft + strip.clientWidth) strip.scrollTo({ left: r - strip.clientWidth + 10, behavior: 'smooth' });
    };
    let drag = null, moved = false;
    strip.addEventListener('pointerdown', ev => {
      if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
      drag = { x: ev.clientX, left: strip.scrollLeft }; moved = false;
    });
    strip.addEventListener('pointermove', ev => {
      if (!drag) return;
      const dx = ev.clientX - drag.x;
      if (!moved && Math.abs(dx) > 4) { moved = true; strip.classList.add('dragging'); strip.setPointerCapture(ev.pointerId); }
      if (moved) strip.scrollLeft = drag.left - dx;
    });
    const endDrag = () => { drag = null; strip.classList.remove('dragging'); };
    strip.addEventListener('pointerup', endDrag);
    strip.addEventListener('pointercancel', endDrag);
    strip.addEventListener('click', ev => { if (moved) { ev.stopPropagation(); ev.preventDefault(); moved = false; } }, true);
    strip.addEventListener('wheel', ev => {
      if (strip.scrollWidth <= strip.clientWidth || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
      const max = strip.scrollWidth - strip.clientWidth;
      if ((ev.deltaY < 0 && strip.scrollLeft <= 0) || (ev.deltaY > 0 && strip.scrollLeft >= max)) return;
      ev.preventDefault(); strip.scrollLeft += ev.deltaY;
    }, { passive: false });
    let at = 0, sx = null;
    const go = i => {
      at = (i + imgs.length) % imgs.length;
      imgs.forEach((im, k) => im.classList.toggle('on', k === at));
      thumbs.forEach((t, k) => t.toggleAttribute('aria-current', k === at));
      count.textContent = at + 1;
      keepInView(thumbs[at]);
    };
    box.querySelector('.g-prev').addEventListener('click', () => go(at - 1));
    box.querySelector('.g-next').addEventListener('click', () => go(at + 1));
    thumbs.forEach(t => t.addEventListener('click', () => go(+t.dataset.g)));
    box.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(at - 1); }
      if (ev.key === 'ArrowRight') { ev.preventDefault(); go(at + 1); }
    });
    const stage = box.querySelector('.g-stage');
    stage.addEventListener('pointerdown', ev => { sx = ev.clientX; });
    stage.addEventListener('pointerup', ev => {
      if (sx === null) return;
      const dx = ev.clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- SNS share ---------- */
  function shareTo(sns, e) {
    const url = location.href;
    const u = encodeURIComponent(url);
    const t = encodeURIComponent(e.title + ' | 부산현대미술관');
    const links = {
      band: `https://band.us/plugin/share?body=${t}%0A${u}&route=${u}`,
      x: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`
    };
    if (links[sns]) { window.open(links[sns], '_blank', 'noopener,width=620,height=640'); return; }
    /* 카카오톡: 카카오 앱 키가 등록되면 Kakao.Share를 쓰고, 없으면 주소를 복사해 붙여넣게 한다 */
    const msg = $('#sharePop .share-msg');
    const done = text => { msg.textContent = text; msg.hidden = false; setTimeout(() => { msg.hidden = true; }, 2200); };
    if (window.Kakao && Kakao.isInitialized && Kakao.isInitialized()) {
      Kakao.Share.sendScrap({ requestUrl: url });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => done('주소를 복사했습니다. 카카오톡에 붙여넣어 주세요.'), () => done('주소 복사에 실패했습니다.'));
    } else {
      done('주소를 복사할 수 없습니다.');
    }
  }
  /* close the share box on outside click or Esc */
  document.addEventListener('click', ev => {
    const pop = document.getElementById('sharePop');
    if (pop && !pop.hidden && !ev.target.closest('.share-wrap')) {
      pop.hidden = true;
      document.querySelector('[data-act="share"]').setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', ev => {
    const pop = document.getElementById('sharePop');
    if (ev.key === 'Escape' && pop && !pop.hidden) {
      pop.hidden = true;
      const b = document.querySelector('[data-act="share"]');
      b.setAttribute('aria-expanded', 'false');
      b.focus();
    }
  });

  /* ---------- tabs and motion ---------- */
  function setActive(name) {
    document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === name));
  }

  function setTitle(text) {
    const h = $('#subTitle');
    h.innerHTML = '<span class="ln"><span></span></span>';
    h.querySelector('.ln > span').textContent = text;
  }

  function play(sel) {
    const p = typeof sel === 'string' ? $(sel) : sel;
    if (!p) return;
    p.classList.remove('enter');
    void p.offsetWidth;
    p.classList.add('enter');
  }

  function showTab(name) {
    lastTab = name;
    setActive(name);
    ['current', 'upcoming', 'past'].forEach(n => { $('#panel-' + n).hidden = n !== name; });
    $('#panel-detail').hidden = true;
    $('#hero').hidden = false;
    $('#crumbCur').textContent = TAB_LABEL[name];
    setTitle(TAB_LABEL[name]);
    renderSlides(name);
    play('#panel-' + name);
  }

  function route() {
    const h = location.hash.replace('#', '');
    if (h.startsWith('detail/')) return showDetail(h.slice(7));
    if (h === 'current' || h === 'upcoming' || h === 'past') return showTab(h);
    showTab('current');
  }

  /* ---------- events ---------- */
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { location.hash = b.dataset.tab; }));
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { location.hash = b.dataset.go; }));
  document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
    renderPast(b.dataset.filter);
  }));
  document.querySelectorAll('[data-year]').forEach(b => b.addEventListener('click', () => {
    calYear = +b.dataset.year; calMonth = null; renderUpcoming(); play('#panel-upcoming');
  }));
  $('#calAll').addEventListener('click', () => { calMonth = null; renderUpcoming(); play('#panel-upcoming'); });
  $('#months').addEventListener('click', ev => {
    const b = ev.target.closest('[data-month]');
    if (!b || b.disabled) return;
    const m = +b.dataset.month;
    calMonth = calMonth === m ? null : m; // 같은 달을 다시 누르면 전체로
    renderUpcoming();
    play('#panel-upcoming');
  });
  document.querySelectorAll('[data-search]').forEach(inp => inp.addEventListener('input', () => {
    query[inp.dataset.search] = inp.value.trim();
    if (inp.dataset.search === 'current') renderCurrent();
    else if (inp.dataset.search === 'upcoming') renderUpcoming();
    else renderPast();
  }));
  document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelector('main').classList.toggle('list-view', b.dataset.view === 'list');
  }));
  ['#backTop', '#backBtn'].forEach(s => $(s).addEventListener('click', () => { location.hash = '#' + lastTab; }));
  $('#sPrev').addEventListener('click', () => move(-1));
  $('#sNext').addEventListener('click', () => move(1));
  /* no pause button any more: hovering or focusing the banner pauses auto-play */
  const heroBox = $('.hero-wrap');
  heroBox.addEventListener('mouseenter', () => { paused = true; startTimer(); });
  heroBox.addEventListener('mouseleave', () => { paused = false; startTimer(); });
  heroBox.addEventListener('focusin', () => { paused = true; startTimer(); });
  heroBox.addEventListener('focusout', () => { paused = false; startTimer(); });
  addEventListener('hashchange', route);

  /* menu bar: fixed on scroll, same as 메인 */
  const hd = document.querySelector('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });

  renderCurrent();
  renderUpcoming();
  renderPast('all');
  route();
})();
