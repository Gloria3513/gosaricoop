// 고사리협동조합 사업 기록 — 출처: 『고사리협동조합 2023-2013』 10주년 기념 책자(2023.11.30 발행)
// 사진은 책자에 실린 사진을 그대로 씀. 2024년 이후 사업은 자료를 받으면 덧붙인다.

export type FieldKey =
  | "heritage"
  | "museum"
  | "tour"
  | "digital"
  | "video"
  | "materials"
  | "together";

export const FIELDS: {
  key: FieldKey;
  title: string;
  lead: string;
  body: string;
  cover: string;
}[] = [
  {
    key: "heritage",
    cover: "/photos/p42-210.jpg",
    title: "문화유산 활용 프로그램",
    lead: "유적·향교·서원·지질공원을 배움터로",
    body: "국가유산청 생생문화재, 향교·서원 활용사업, 지역문화유산 활용사업을 지자체와 함께 기획하고 운영합니다. 시흥 오이도, 김포, 양평, 파주, 연천 등에서 현장을 살아있는 교실로 만들었습니다.",
  },
  {
    key: "museum",
    cover: "/photos/p40-202.jpg",
    title: "박물관 교육",
    lead: "박물관과 함께 만드는 체험 수업",
    body: "경기도박물관, 국립항공박물관, 전곡선사박물관, 토지주택박물관, 국가기록원 등과 함께 교육 프로그램을 기획하고 진행합니다. 강의에 그치지 않고 만들기·발굴·관찰·놀이로 배웁니다.",
  },
  {
    key: "tour",
    cover: "/photos/p12-059.jpg",
    title: "답사·투어·캠프",
    lead: "2005년부터 이어 온 고사리의 뿌리",
    body: "어린이 문화유산 지역 답사로 시작한 고사리의 중심 프로그램입니다. 경기문화유산투어, 박물관대학 답사, 남한산성 산성스테이, 전곡 선사캠프처럼 하루 답사부터 1박 2일 캠프까지 운영합니다.",
  },
  {
    key: "digital",
    cover: "/photos/p16-071.jpg",
    title: "디지털 기록 · 3D 스캔 · VR · AR",
    lead: "사라지는 것을 생생하게 남깁니다",
    body: "드론 촬영, 3D 스캔, VR로 재개발 지역과 산업 현장, 유적과 박물관을 기록합니다. 유물을 AR로 만들어 활동지와 체험에 씁니다.",
  },
  {
    key: "video",
    cover: "/photos/p11-052.jpg",
    title: "교육 영상 제작",
    lead: "2019년부터 영상팀 운영",
    body: "지질공원 교육·홍보 영상, 박물관 교육 영상, 비대면 온라인 답사를 만듭니다. 유튜브 채널 「스문TV(스마트 문화 TV)」에서 자체 콘텐츠도 제작합니다.",
  },
  {
    key: "materials",
    cover: "/photos/p39-196.jpg",
    title: "교재·교구 개발",
    lead: "손으로 만져 보는 역사",
    body: "박물관·교육지원청과 함께 교육 교재, 활동지, 팝업북 키트, 복제 유물 상자를 만듭니다. 3D 프린터로 교보재를 개발합니다.",
  },
  {
    key: "together",
    cover: "/photos/p14-064.jpg",
    title: "모두를 위한 문화유산 교육",
    lead: "누구도 빠지지 않는 배움",
    body: "장애아동 가족의 박물관 캠프, 발달장애인과 함께한 모내기·추수, 지역아동센터 역사교육처럼 문화유산을 누리기 어려운 이웃과 함께합니다.",
  },
];

export type Project = {
  id: string;
  year: number;
  title: string;
  partner?: string;
  fields: FieldKey[];
  summary: string;
  photos: string[];
  prehistory?: boolean;
  featured?: boolean;
};

const p = (n: string) => `/photos/${n}.jpg`;

export const PROJECTS: Project[] = [
  // 2023
  {
    id: "oido-gobackjump",
    year: 2023,
    title: "시흥 오이도 Go, Back, Jump!",
    partner: "국가유산청 생생문화재 · 시흥시",
    fields: ["heritage", "digital", "together"],
    summary:
      "문화재교육 프로그램으로 인증받은 고사리의 대표 프로그램입니다. 구석기·신석기·청동기 시대로 꾸민 상상의 마을로 시간여행을 떠나고, 시흥오이도박물관에서 QR코드로 AR 유물을 관찰합니다. 누구나 만질 수 있는 무장애 복제유물 체험과 선사축제 「오이도 유적 체험의 날」을 함께 열었습니다.",
    photos: [p("p9-037"), p("p9-036"), p("p9-035")],
    prehistory: true,
    featured: true,
  },
  {
    id: "sejong-farming",
    year: 2023,
    title: "세종 농사직설",
    partner: "세종대왕유적관리소",
    fields: ["heritage", "together"],
    summary:
      "영릉의 위토답(位土畓)이 가진 뜻을 알리려 모내기와 추수 행사를 열었습니다. 한내초등학교 특수교육대상 학생들, 더열린숲복지센터와 함께해 더 뜻깊었습니다.",
    photos: [p("p10-044"), p("p10-045")],
    featured: true,
  },
  {
    id: "yeoju-bondi-sejong",
    year: 2023,
    title: "본디세종 프로젝트",
    partner: "여주교육지원청",
    fields: ["materials"],
    summary:
      "여주의 학생들과 세종대왕을 알아보고, 세종대왕이 발전시킨 금속활자를 3D펜으로 직접 만들었습니다.",
    photos: [p("p10-047"), p("p10-046")],
  },
  {
    id: "museum-vr-2023",
    year: 2023,
    title: "박물관 VR 제작",
    partner: "경기도자박물관 · 아주대학교박물관",
    fields: ["digital"],
    summary:
      "더 많은 사람이 문화재를 누릴 수 있도록 박물관 전시실과 묘비를 3D 스캔하고 VR로 만들었습니다.",
    photos: [p("p11-050"), p("p11-051")],
  },
  {
    id: "hantan-video-yeoncheon",
    year: 2023,
    title: "한탄강 유네스코 세계지질공원 교육영상 — 연천편",
    partner: "연천군",
    fields: ["video"],
    summary:
      "2022년 철원편에 이어 한탄강 세계지질공원 연천 지역을 알리는 교육 영상을 기획·제작했습니다. 연천·포천·철원 해설사가 모이는 「지질공원 해설사 한마당」도 진행했습니다.",
    photos: [p("p11-052"), p("p12-057")],
  },
  {
    id: "lh-museum-college",
    year: 2023,
    title: "토지주택박물관 박물관대학 답사",
    partner: "토지주택박물관",
    fields: ["tour"],
    summary:
      "2012년부터 해마다 이어 온 답사입니다. 2023년 하반기에는 「한국의 피라미드」를 주제로 경주·함안·창녕의 능과 고분군을 둘러보았습니다.",
    photos: [p("p12-056"), p("p12-059"), p("p12-058")],
  },
  // 2022
  {
    id: "hambak-stay",
    year: 2022,
    title: "함께하는 박물관 스테이(함박스테이)",
    partner: "장애아동 문화예술체험",
    fields: ["together", "museum", "tour"],
    summary:
      "코로나19로 바깥과 단절된 장애아동과 가족을 위해 2021년부터 운영한 박물관 캠프입니다. 활동지원사와 아이가 1:1로 처음부터 끝까지 함께하고, 함께 연주하는 공연과 부모님을 위한 심리치유 프로그램도 엽니다. 전곡선사박물관, 경기북부어린이박물관, 경기도박물관에서 진행했습니다.",
    photos: [p("p14-064"), p("p15-067"), p("p15-068"), p("p14-062")],
    featured: true,
  },
  {
    id: "redevelopment-archive",
    year: 2022,
    title: "재개발지역 VR 기록화",
    partner: "김포 북변동 · 성남 금토동 · 성호시장",
    fields: ["digital"],
    summary:
      "철거를 앞둔 동네를 드론 스캔, 3D 스캔, VR로 기록해 도시역사문화 아카이브 자료로 남겼습니다.",
    photos: [p("p16-071"), p("p16-073"), p("p16-072")],
    featured: true,
  },
  {
    id: "hantan-video-cheorwon",
    year: 2022,
    title: "한탄강 세계지질공원 교육·홍보영상 — 철원편",
    partner: "철원군",
    fields: ["video"],
    summary:
      "지질·생태·고고·역사 가치를 두루 지닌 한탄강 지질공원 명소 7곳을 영상으로 담았습니다. 롯데 직원 심리상담 프로그램 홍보영상 「조이스가 간다」도 제작했습니다.",
    photos: [p("p16-074"), p("p16-070")],
  },
  {
    id: "gyeonggi-heritage-tour-2022",
    year: 2022,
    title: "경기문화유산투어 — 경기도의 근대문화유산",
    partner: "경기문화재연구원",
    fields: ["tour"],
    summary:
      "시흥·의왕·파주·양평·고양·수원·안산 등 경기도 곳곳의 근대문화유산을 함께 둘러보았습니다.",
    photos: [p("p18-084"), p("p18-082"), p("p18-083")],
  },
  {
    id: "coop-fair-2022",
    year: 2022,
    title: "소상공인 협동조합 판매전 · 사회적경제 장터",
    partner: "킨텍스 · 용인 「마켓 알차다오」",
    fields: [],
    summary:
      "소상공인협동조합 판로지원사업에 선정되어 킨텍스 공동 판매전에 참여했고, 용인 사회적경제기업 장터에서 고사리를 알렸습니다. 연천군 해설사 역량 강화 교육도 진행했습니다.",
    photos: [p("p17-078"), p("p17-080")],
  },
  // 2021
  {
    id: "aviation-davinci",
    year: 2021,
    title: "국립항공박물관 「항공다빈치클럽」",
    partner: "국립항공박물관",
    fields: ["museum", "materials"],
    summary:
      "「다빈치가 꿈꾸는 미래 항공 세계」를 주제로 항공 교육, 만들기, 견학, 드론, 코딩을 엮었습니다. 교재와 교보재 제작에도 직접 참여했습니다.",
    photos: [p("p20-086"), p("p20-087"), p("p21-092")],
  },
  {
    id: "dmz-research",
    year: 2021,
    title: "경기도박물관 DMZ 연구용역",
    partner: "경기도박물관",
    fields: ["museum"],
    summary:
      "DMZ 특별전시를 준비하며 아이들의 시선에 맞추려고 군내초등학교에서 수업을 진행하고, 학생들이 주변 분단 시설을 직접 소개하게 했습니다.",
    photos: [p("p21-098"), p("p21-100")],
  },
  {
    id: "lh-3d-scan",
    year: 2021,
    title: "토지주택박물관 유물 3D 스캔 · 온라인 강의",
    partner: "토지주택박물관 · 경기문화재연구원",
    fields: ["digital", "video"],
    summary:
      "토지주택박물관 유물을 3D 스캔해 AR로 만들고 영상·교재에 활용했습니다. 경기문화유산투어는 온라인 강의 영상으로 바꾸어 진행했습니다.",
    photos: [p("p22-102"), p("p22-103")],
  },
  {
    id: "childcare-history",
    year: 2021,
    title: "지역아동센터 역사교육",
    partner: "수원·용인 지역아동센터",
    fields: ["together"],
    summary:
      "수원·용인 지역아동센터 아이들과 복제 유물을 만지고 한국사 문제를 풀며 역사를 배웠습니다.",
    photos: [p("p22-104"), p("p22-105")],
  },
  {
    id: "textbooks-2021",
    year: 2021,
    title: "교육 교재 제작 — 「연천여행」 · 「흙으로 만든 둥근해」",
    partner: "연천교육지원청 · 진주청동기박물관",
    fields: ["materials"],
    summary:
      "연천 초·중학생을 위한 평화·역사 융합체험 디지털 교육 콘텐츠를 만들었습니다. 진주청동기박물관 활동지는 「노랑선」 그림 작가와 함께 귀엽고 딱딱하지 않게 다듬었습니다.",
    photos: [p("p23-111"), p("p23-108"), p("p23-109")],
    prehistory: true,
  },
  // 2020
  {
    id: "lh-live-talk",
    year: 2020,
    title: "LH 비대면 특강 「생생역사토크」",
    partner: "토지주택박물관",
    fields: ["video", "tour"],
    summary:
      "서울 문래동에서 남해 물건마을까지, 쉽게 가 보기 어려운 역사·문화 현장에서 전문가의 이야기를 듣는 온라인 답사를 6회 제작했습니다.",
    photos: [p("p25-124"), p("p25-123"), p("p26-126"), p("p26-127")],
  },
  {
    id: "yeoncheon-station",
    year: 2020,
    title: "연천역 VR 기록화",
    partner: "연천군",
    fields: ["digital"],
    summary:
      "경원선 복선화로 사라지게 된 연천역을 VR로 기록했습니다.",
    photos: [p("p26-128")],
  },
  {
    id: "jeju-samyang",
    year: 2020,
    title: "제주 삼양동 유적 VR · 3D 스캔",
    partner: "제주 삼양동 유적 및 박물관",
    fields: ["digital", "materials"],
    summary:
      "선사시대 제주인의 삶을 품은 삼양동 유적과 박물관을 VR과 3D 스캔으로 디지털화했습니다. 「삼양동식 토기」로 홍보용 캐릭터도 만들었습니다.",
    photos: [p("p27-131")],
    prehistory: true,
  },
  {
    id: "yeongneung-popup",
    year: 2020,
    title: "세종대왕역사문화관 원정대 · 영릉 팝업북",
    partner: "세종대왕유적관리소",
    fields: ["materials", "museum"],
    summary:
      "전시관에 오기 어려운 초등학생과 비대면 수업을 하며, 조선 왕릉의 구조를 알 수 있는 「영릉 팝업북」 키트를 만들었습니다.",
    photos: [p("p27-134"), p("p27-132"), p("p27-136")],
  },
  {
    id: "edu-video-2020",
    year: 2020,
    title: "교육 영상 「그림으로 보는 의복」 · 화성시 교육 교재",
    partner: "국립대구박물관 · 화성시역사박물관",
    fields: ["video", "materials"],
    summary:
      "「무신진찬도」 속 조선시대 복식을 찾아보는 교육 영상과, 화성시 문화유산 숨바꼭질 교재를 만들었습니다.",
    photos: [p("p28-149"), p("p28-140")],
  },
  {
    id: "jeongok-camp",
    year: 2020,
    title: "전곡선사박물관 선사캠프",
    partner: "전곡선사박물관",
    fields: ["tour", "museum"],
    summary:
      "가족이 1박 2일 동안 구석기 사람이 되어 막집을 짓고, 활비비로 불을 피우고, 투창으로 사냥하고, 동굴을 탐험합니다.",
    photos: [p("p29-163"), p("p29-161"), p("p29-160"), p("p29-164")],
    prehistory: true,
    featured: true,
  },
  // 2019
  {
    id: "oda-drc",
    year: 2019,
    title: "ODA 「DR콩고 국립박물관 운영 역량 강화」",
    partner: "공적개발원조 사업",
    fields: ["museum"],
    summary:
      "한국을 찾은 DR콩고 국립박물관 관계자들과 우리 박물관 교육을 나누었습니다. 3D 프린터·레진아트 시연, 팝업북·배지 만들기를 함께했습니다.",
    photos: [p("p31-167"), p("p31-170")],
  },
  {
    id: "hwaseong-tour",
    year: 2019,
    title: "화성시 문화유산 답사 프로그램",
    partner: "화성시",
    fields: ["tour"],
    summary:
      "「역사탐험대, 특명 가마를 구워라」, 「고택에서 화성을 만나다」, 「응답하라 1919」 등 화성의 문화유산 답사를 기획하고 진행했습니다.",
    photos: [p("p32-173"), p("p32-172")],
  },
  {
    id: "gimpo-hyanggyo",
    year: 2019,
    title: "향교! 3D 스캔을 만나 움직이다",
    partner: "김포시 · 김포향교",
    fields: ["heritage", "digital"],
    summary:
      "향교·서원 문화유산 활용사업으로 명륜당에서 전교님께 직접 향교 이야기를 듣고, 마을 축제 「반상회」를 열었습니다. 용인시박물관과는 유물 AR 활동지를 만들었습니다.",
    photos: [p("p33-177"), p("p33-175")],
  },
  {
    id: "award-2019",
    year: 2019,
    title: "사회적기업 인증 · 모범소상공인 행정안전부장관 표창",
    fields: [],
    summary:
      "2019년 9월 사회적기업으로 인증받고, 10월 대한민국 소상공인대회에서 모범소상공인으로 표창을 받았습니다.",
    photos: [p("p33-176")],
  },
  // 2018
  {
    id: "seongnam-pilot",
    year: 2018,
    title: "성남 제1공단 광대역 3D 스캔 · VR",
    partner: "성남시 · 한국파이롯트",
    fields: ["digital"],
    summary:
      "철거를 앞둔 한국파이롯트 신흥동 공장과 문구 생산 기계를 3D 스캔과 VR로 기록했습니다.",
    photos: [p("p36-187"), p("p36-185")],
  },
  {
    id: "namhansanseong",
    year: 2018,
    title: "남한산성 성곽투어 · 산성스테이",
    partner: "남한산성세계문화유산센터",
    fields: ["tour", "heritage"],
    summary:
      "반나절 성곽투어와, 조명 하나 들고 캄캄한 성곽을 오르는 야간 산행이 더해진 1박 2일 산성스테이를 운영했습니다.",
    photos: [p("p37-189"), p("p37-190"), p("p38-193"), p("p38-192")],
    featured: true,
  },
  {
    id: "oido-museum-kit",
    year: 2018,
    title: "시흥오이도박물관 어린이 교구재",
    partner: "시흥오이도박물관",
    fields: ["materials", "museum"],
    summary:
      "사적 오이도 유적에 자리한 시흥오이도박물관과 유적지에서 쓸 구석기·신석기·청동기 유물 상자를 만들었습니다. 결합식 낚싯바늘, 작살로 쓴 흑요석기 같은 복제 유물이 들어 있습니다.",
    photos: [p("p39-196"), p("p39-200"), p("p39-199")],
    prehistory: true,
  },
  {
    id: "starmap",
    year: 2018,
    title: "경기도박물관 「경기도 밤하늘, 별자리 지도 만들기」",
    partner: "경기도박물관",
    fields: ["museum"],
    summary:
      "천상열차분야지도 속 우리 별자리를 손으로 찍어 나만의 무드등을 만들었습니다.",
    photos: [p("p40-202"), p("p40-201"), p("p40-204")],
  },
  {
    id: "archives-haewooje",
    year: 2018,
    title: "국가기록원 방학 프로그램 · 해우재 「똥놀이터」",
    partner: "국가기록원 · 수원 해우재",
    fields: ["museum"],
    summary:
      "국가기록원 「기록문화 체험 교실」에서 의궤 에코백, 반구대 암각화 탁본을 진행했습니다. 변기 모양 박물관 해우재에서는 토요 가족 프로그램을 운영했습니다.",
    photos: [p("p40-206"), p("p39-194")],
  },
  // 2017–2013
  {
    id: "ungye-seowon",
    year: 2017,
    title: "미션! 사라진 동재·서재를 찾아라",
    partner: "양평 운계서원 · 국가유산청 지역문화유산 활용사업",
    fields: ["heritage"],
    summary:
      "재실과 사당만 남은 운계서원에서 아이들이 사라진 동재·서재를 직접 짓고, 현판을 만들어 학교에 걸었습니다. 경기도시공사와는 지평향교에서 「학교말고 향교!」를 열었습니다.",
    photos: [p("p42-210"), p("p42-212")],
  },
  {
    id: "jeongok-africa",
    year: 2017,
    title: "지역문화예술 활성화사업 「역사의 시작! 그리고 오늘」",
    partner: "연천군",
    fields: ["heritage", "museum"],
    summary:
      "지역 박물관과 연계해 선사와 역사시대를 체험하는 답사 프로그램입니다. 한탄·임진강 국가지질공원 재인폭포 활성화 사업, 연천군민 관광해설 경연대회도 함께했습니다.",
    photos: [p("p42-215")],
    prehistory: true,
  },
  {
    id: "gunpo-free-semester",
    year: 2016,
    title: "군포 자유학기제 「역사랑 꿈이랑」 · 길 위의 인문학",
    partner: "군포시 · 경기도박물관",
    fields: ["museum"],
    summary:
      "역사 속 열정적인 인물을 오늘의 직업과 이어 중학생이 꿈을 그려 보는 자유학기제 수업입니다. 경기도박물관과 「길 위의 인문학」을 운영했습니다.",
    photos: [p("p43-221"), p("p43-223")],
  },
  {
    id: "yeoncheon-paleolithic",
    year: 2015,
    title: "연천 구석기축제 · 박물관 교육 · 한탄강 지질답사",
    partner: "연천군 · 경기도박물관 · 전곡선사박물관",
    fields: ["museum", "tour"],
    summary:
      "연천 구석기축제 체험 부스, 경기도박물관 겨울방학 프로그램 「찰칵! 도록을 내가 디자인해 볼까?」, 한탄강 지질답사를 진행했습니다.",
    photos: [p("p44-236"), p("p44-234")],
    prehistory: true,
  },
  {
    id: "janggok-archaeology",
    year: 2014,
    title: "장곡중학교 고고학 체험 · 꿈다락 토요문화학교",
    partner: "시흥 장곡중학교 · 경기도박물관",
    fields: ["museum", "heritage"],
    summary:
      "시흥 장곡중학교 학생들과 발굴이 무엇인지 배우고, 직접 발굴해 찾은 유물을 복원했습니다. 경기도박물관과 「옛 문화 속의 아름다움」 토요문화학교를 열었습니다.",
    photos: [p("p45-245"), p("p45-247"), p("p45-244")],
    prehistory: true,
  },
  {
    id: "founding-2013",
    year: 2013,
    title: "고사리협동조합 설립 · 어린이 문화유산 지역 답사",
    fields: ["tour"],
    summary:
      "2005년 「퍼니 고사리」로 시작해 2013년 8월 협동조합이 되었습니다. 어린이 문화유산 지역 답사는 지금도 이어지는 고사리의 중심 프로그램입니다. 전곡선사박물관 교육프로그램을 기획·운영했습니다.",
    photos: [p("p46-254"), p("p46-255"), p("p46-252")],
    prehistory: true,
  },
];

export const YEARS = Array.from(new Set(PROJECTS.map((x) => x.year))).sort(
  (a, b) => b - a,
);

export const HISTORY: { date: string; text: string }[] = [
  { date: "2005", text: "문화·역사 답사 및 체험학습 단체 「퍼니 고사리」 결성" },
  { date: "2013.08", text: "고사리협동조합 설립" },
  { date: "2015.05", text: "분사무소 설립 (경기도 연천군)" },
  { date: "2016.07", text: "문화재청형 예비사회적기업" },
  { date: "2017.07", text: "경기도형 예비사회적기업" },
  { date: "2017.12", text: "우수협동조합 중소벤처기업부 장관상" },
  { date: "2019.09", text: "사회적기업 인증" },
  { date: "2019.10", text: "모범소상공인 행정안전부장관 표창" },
  { date: "2021.03", text: "분사무소 설립 (경기도 시흥시)" },
  { date: "2022.11", text: "경기지방중소벤처기업청장 표창" },
  { date: "2023.11", text: "설립 10주년 기념 책자 『고사리협동조합 2023–2013』 발간" },
];

export const MEMBERS = [
  { org: "퍼니고사리", name: "김미희", note: "고사리협동조합 대표" },
  { org: "한발두발", name: "박영재", note: "세종대학교 역사학과 박사수료" },
  { org: "해피트리북스", name: "박미경", note: "한양대학교 문화인류학과" },
  { org: "애듀장터", name: "이선의", note: "경기대학교 예술대학 석사" },
  { org: "경기문화강사모임", name: "성혜리", note: "경희대학교 교육대학원 석사" },
];

export const PARTNERS = [
  "국가유산청",
  "경기도박물관",
  "국립항공박물관",
  "전곡선사박물관",
  "시흥오이도박물관",
  "토지주택박물관",
  "국가기록원",
  "세종대왕유적관리소",
  "경기문화재연구원",
  "남한산성세계문화유산센터",
  "국립대구박물관",
  "진주청동기박물관",
  "화성시역사박물관",
  "용인시박물관",
  "경기도자박물관",
  "연천군",
  "시흥시",
  "김포시",
  "화성시",
  "성남시",
  "연천교육지원청",
  "여주교육지원청",
  "수원교육지원청",
];

export const CONTACT = {
  address: "경기도 용인시 기흥구 구성로 357, B동 810호",
  phone: "031-215-9042",
  branches: ["연천 분사무소", "시흥 분사무소"],
};

