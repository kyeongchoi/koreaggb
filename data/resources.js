// ============================================================================
// 한국지오지브라연구소 (Korean GeoGebra Institute)
// GeoGebra 공식 프로필(https://www.geogebra.org/u/kyeong) 자료 데이터베이스
// 총 142개 실자료 (Book 23권 / Activity 119개)
// ============================================================================

export const RESOURCE_CATEGORIES = [
  { id: "all", label: "전체 자료" },
  { id: "art3d", label: "3D · 예술 · 문화유산" },
  { id: "geometry", label: "기하 · 전개도 · 도형" },
  { id: "calculus", label: "미적분 · 함수 · 공학수학" },
  { id: "science", label: "과학 · 천문 · 융합" },
  { id: "games", label: "게임 · 퍼즐 · 사용법" },
];

export const HERO_SHOWCASE = [
  {
    id: "tqvpqkdk",
    shortLabel: "태양·지구·달 3D",
    title: "태양-지구-달 모델링",
    tag: "3D 천문 시뮬레이션",
    desc: "지구의 자전·공전과 달의 궤도를 3차원 공간에서 직접 회전하며 탐구합니다.",
    thumb: "https://www.geogebra.org/resource/bzuhmmh7/LeVCkkvPFetQlUJE/material-bzuhmmh7-thumb@l.png",
  },
  {
    id: "zxnhdf9s",
    shortLabel: "보로노이 분석",
    title: "세종시 소방서 - 보로노이 분석",
    tag: "실생활 응용 기하",
    desc: "보로노이 다이어그램을 활용해 세종시 소방서 관할 구역의 공간 최적화를 시각화합니다.",
    thumb: "https://www.geogebra.org/resource/zxnhdf9s/Tgk1TfttF6L0cSZy/material-zxnhdf9s-thumb.png",
  },
  {
    id: "wbyyp5es",
    shortLabel: "코사인 원리",
    title: "코사인 그래프의 형성 원리",
    tag: "동적 함수 탐구",
    desc: "단위원 위의 점의 회전과 코사인 함수 그래프의 생성 과정을 슬라이더로 직관적으로 확인합니다.",
    thumb: "https://www.geogebra.org/resource/qhfvjnwh/Bmy1EKVitOoF60cJ/material-qhfvjnwh-thumb.png",
  },
  {
    id: "aegxwkkb",
    shortLabel: "정육면체 전개도",
    title: "정육면체의 11가지 전개도",
    tag: "3D 입체 기하",
    desc: "정육면체를 이루는 11가지 전개도가 접히고 펼쳐지는 과정을 입체적으로 조작해 봅니다.",
    thumb: "https://www.geogebra.org/resource/aegxwkkb/2TsdzxFWzN6hNUi3/material-aegxwkkb-thumb@l.png",
  },
];

export const FEATURED_COLLECTIONS = [
  {
    id: "wehtqdub",
    title: "한국의 문화 유산 지오지브라 모델링",
    type: "book",
    category: "art3d",
    desc: "우리나라 대표 문화유산을 지오지브라 3D와 기하학적 원리로 정밀하게 모델링한 대표 작품집입니다.",
    thumb: "https://www.geogebra.org/resource/qmyxsdg8/CUUnNsvmG64sZ2iN/material-qmyxsdg8-thumb.png",
  },
  {
    id: "bfyfqch7",
    title: "고흐 작품 지오지브라 작도 (20작품)",
    type: "book",
    category: "art3d",
    desc: "빈센트 반 고흐의 명작 20점을 수학적 함수와 기하 작도로 재해석한 수학·예술 융합 컬렉션입니다.",
    thumb: "https://www.geogebra.org/resource/xhrcv6sy/pMf48f7gaLwsEgKC/material-xhrcv6sy-thumb.png",
  },
  {
    id: "dsnuxy4q",
    title: "뫼비우스의 띠와 클라인 병",
    type: "book",
    category: "geometry",
    desc: "위상수학의 대표적인 곡면인 뫼비우스의 띠와 클라인 병을 3차원 매개변수 곡면으로 탐구합니다.",
    thumb: "https://www.geogebra.org/resource/h4ejgtvj/c0gDrX0A1zttSTOI/material-h4ejgtvj-thumb.png",
  },
  {
    id: "jvedqxct",
    title: "지오지브라 공학수학",
    type: "book",
    category: "calculus",
    desc: "다항함수·미적분·테일러 급수·중적분·선적분·푸리에 급수·복소함수까지 대학 공학수학 전 단원 예제집입니다.",
    thumb: "https://www.geogebra.org/resource/jvedqxct/ZmUu3M3DqyiVICAs/material-jvedqxct-thumb@l.png",
  },
  {
    id: "ZnZ4WarU",
    title: "누구나 쉽게 따라 그리는 수학 아트 1",
    type: "book",
    category: "art3d",
    desc: "수학과 미술이 만나는 지오지브라 컬러링·패턴 아트를 초보자도 쉽게 따라 그릴 수 있도록 구성했습니다.",
    thumb: "https://www.geogebra.org/resource/ZnZ4WarU/VdpEBQGrLCopr6bh/material-ZnZ4WarU-thumb@l.png",
  },
  {
    id: "fny8ycpg",
    title: "체스판과 체스말",
    type: "book",
    category: "art3d",
    desc: "회전체와 공간좌표를 활용해 정교한 3D 체스말과 체스판을 직접 모델링한 입체 작품집입니다.",
    thumb: "https://www.geogebra.org/resource/kzrhqz3d/3DNPzjeQzBJlb5TQ/material-kzrhqz3d-thumb.png",
  },
];

// Raw verified catalog from https://www.geogebra.org/u/kyeong (excluding 2 test items)
const RAW_RESOURCES = [
  { id: "fny8ycpg", title: "체스판과 체스말", type: "book", thumb: "https://www.geogebra.org/resource/kzrhqz3d/3DNPzjeQzBJlb5TQ/material-kzrhqz3d-thumb.png" },
  { id: "yej9fxzp", title: "리틀 놀이동산", type: "book", thumb: "https://www.geogebra.org/resource/evfhncm7/Ue1OGxGe3DmqhDRJ/material-evfhncm7-thumb.png" },
  { id: "p2qsutmw", title: "한가위 · 달빛 아래", type: "activity", thumb: "https://www.geogebra.org/resource/p2qsutmw/jsLQMO3hs1Tfb1Ta/material-p2qsutmw-thumb.png" },
  { id: "bhar2aye", title: "Ellipse and Hyperbola", type: "book", thumb: "https://www.geogebra.org/resource/ffckmzdh/6Fc3gr8Na5SWzd06/material-ffckmzdh-thumb.png" },
  { id: "zxnhdf9s", title: "세종시 소방서 - 보로노이 분석", type: "activity", thumb: "https://www.geogebra.org/resource/zxnhdf9s/Tgk1TfttF6L0cSZy/material-zxnhdf9s-thumb.png" },
  { id: "afhkdhct", title: "Two mirrors and a camera 2", type: "activity", thumb: "https://www.geogebra.org/resource/vdynhqmr/WenP46lZ04yE8YPo/material-vdynhqmr-thumb.png" },
  { id: "bfyfqch7", title: "고흐 작품 지오지브라 작도(20작품)", type: "book", thumb: "https://www.geogebra.org/resource/xhrcv6sy/pMf48f7gaLwsEgKC/material-xhrcv6sy-thumb.png" },
  { id: "kwqqwy3v", title: "사람들이 좋아하는 명화 20점", type: "book", thumb: "https://www.geogebra.org/resource/bfjfzssb/N2izUvItOjs5Tm97/material-bfjfzssb-thumb.png" },
  { id: "p5kdrhy6", title: "십이지(十二支)", type: "book", thumb: "https://www.geogebra.org/resource/rvxsxp7d/a6C61JebTXIJXa6h/material-rvxsxp7d-thumb.png" },
  { id: "hdfzcyc3", title: "건축물", type: "book", thumb: "https://www.geogebra.org/resource/dck4desa/hedsB51UTYYZ3JSo/material-dck4desa-thumb.png" },
  { id: "ypckz4qe", title: "정의 2.15", type: "activity", thumb: "https://www.geogebra.org/resource/fsjytfha/zosnpbXQJOSh7Edu/material-fsjytfha-thumb.png" },
  { id: "esqdppty", title: "정의 2.14", type: "activity", thumb: "https://www.geogebra.org/resource/yfcqbxqt/Wf0BL2VXVT3RDxBd/material-yfcqbxqt-thumb.png" },
  { id: "MzrZDHbD", title: "함수 그래프 맞추기 게임", type: "activity", thumb: "https://www.geogebra.org/resource/xnma4hk7/8iF1PXjK3hsE3uvM/material-xnma4hk7-thumb.png" },
  { id: "tcawwrsh", title: "지오지브라 노트 사용법", type: "book", thumb: "https://www.geogebra.org/resource/tcawwrsh/moBWlaaNbubtdN4J/material-tcawwrsh-thumb.png" },
  { id: "dsnuxy4q", title: "뫼비우스의 띠와 클라인 병", type: "book", thumb: "https://www.geogebra.org/resource/h4ejgtvj/c0gDrX0A1zttSTOI/material-h4ejgtvj-thumb.png" },
  { id: "yky49xtz", title: "슈푸스타 푸공주 푸바오", type: "activity", thumb: "https://www.geogebra.org/resource/sjucm3bn/MWMGrNF3d4sWKNUI/material-sjucm3bn-thumb.png" },
  { id: "wbyyp5es", title: "코사인 그래프의 형성 원리", type: "activity", thumb: "https://www.geogebra.org/resource/qhfvjnwh/Bmy1EKVitOoF60cJ/material-qhfvjnwh-thumb.png" },
  { id: "r3m3vbmg", title: "주사위 굴리기의 복사본", type: "activity", thumb: "https://www.geogebra.org/resource/cgg2x97z/EO9Cjd2wdEB7sHSz/material-cgg2x97z-thumb.png" },
  { id: "KCdAwSyG", title: "1.1 이차함수의 식 세우기", type: "activity", thumb: "https://www.geogebra.org/resource/geyKTzuh/mKn4M5oLECbS6N6U/material-geyKTzuh-thumb.png" },
  { id: "wehtqdub", title: "한국의 문화 유산 지오지브라 모델링", type: "book", thumb: "https://www.geogebra.org/resource/qmyxsdg8/CUUnNsvmG64sZ2iN/material-qmyxsdg8-thumb.png" },
  { id: "TjYZgJR6", title: "지오지브라를 이용한 태양계 모델링", type: "activity", thumb: "https://www.geogebra.org/resource/TjYZgJR6/k5xtQytwkHM0QYfH/material-TjYZgJR6-thumb.png" },
  { id: "wjrraevt", title: "지오지브라를 이용한 태양계 모델링 (2)", type: "activity", thumb: "https://www.geogebra.org/resource/wjrraevt/OxOqDGscYLQK3WCm/material-wjrraevt-thumb.png" },
  { id: "ysssb7nb", title: "눈사람", type: "activity", thumb: "https://www.geogebra.org/resource/tmw8njj4/dA2ukMQNi6OYmOYo/material-tmw8njj4-thumb@l.png" },
  { id: "qfkknq4b", title: "Modeling system of Sun-Earth-Moon", type: "activity", thumb: "https://www.geogebra.org/resource/bvybz2vh/imYXtH2c6GvU8kaF/material-bvybz2vh-thumb@l.png" },
  { id: "hcrssasn", title: "Crystal Structure of Metal", type: "book", thumb: "https://www.geogebra.org/resource/dwphhykh/wRFmVbgSd6DolaSe/material-dwphhykh-thumb@l.png" },
  { id: "tqvpqkdk", title: "태양-지구-달 모델링", type: "activity", thumb: "https://www.geogebra.org/resource/bzuhmmh7/LeVCkkvPFetQlUJE/material-bzuhmmh7-thumb@l.png" },
  { id: "ymvhp5cw", title: "스도쿠", type: "activity", thumb: "https://www.geogebra.org/resource/sqacgb6k/AKDegi6b8tULSsu4/material-sqacgb6k-thumb@l.png" },
  { id: "pgxarhag", title: "직교좌표와 극좌표", type: "activity", thumb: "https://www.geogebra.org/resource/satdfd9e/tEXeRRaiaS6GdtgI/material-satdfd9e-thumb@l.png" },
  { id: "nh7uc4d6", title: "자동 확인 예제", type: "activity", thumb: "https://www.geogebra.org/resource/e2zs2vdp/LgNRtwgqRmAzAnXF/material-e2zs2vdp-thumb@l.png" },
  { id: "urvrctwe", title: "베다 수학", type: "activity", thumb: "https://www.geogebra.org/resource/gna4mmbj/JijRd6pcyanUI7ec/material-gna4mmbj-thumb@l.png" },
  { id: "havhrxjp", title: "태양계", type: "activity", thumb: "https://www.geogebra.org/resource/ukpprjry/oMxwWbSqyXJwsEkq/material-ukpprjry-thumb@l.png" },
  { id: "f6w7p7jq", title: "우리나라 지도", type: "activity", thumb: "https://www.geogebra.org/resource/dbq42tf4/b2d5MOp8cZq4JaSY/material-dbq42tf4-thumb.png" },
  { id: "fxzcwadv", title: "해바라기 모델링", type: "activity", thumb: "https://www.geogebra.org/resource/ggp6vrxg/VLU1q4p3lroah8Xd/material-ggp6vrxg-thumb@l.png" },
  { id: "t8dbt5kv", title: "정삼각형 굴리기", type: "activity", thumb: "https://www.geogebra.org/resource/DFzUtMr8/UtOzqpzDkyxuuRnh/material-DFzUtMr8-thumb@l.png" },
  { id: "ewhjyd7p", title: "중요한 삼각함수의 극한", type: "activity", thumb: "https://www.geogebra.org/resource/sseehcap/OEcnj0o7CTiVcUrT/material-sseehcap-thumb@l.png" },
  { id: "hsaum4gn", title: "쌓기나무", type: "activity", thumb: "https://www.geogebra.org/resource/penb8tqg/4IBXJMsLVTdD5CO3/material-penb8tqg-thumb@l.png" },
  { id: "psfru83x", title: "무지개 지렁이", type: "activity", thumb: "https://www.geogebra.org/resource/bmfjvw3r/zfgVjyGyJGnjSBYS/material-bmfjvw3r-thumb@l.png" },
  { id: "nthfwu32", title: "물방울", type: "activity", thumb: "https://www.geogebra.org/resource/nthfwu32/V3FZorKY5bXCBtIA/material-nthfwu32-thumb@l.png" },
  { id: "fujq3rkr", title: "(두근거림이 느껴지는...) 하트", type: "activity", thumb: "https://www.geogebra.org/resource/y6fumkmc/tqsUKFxGDk5sdkM2/material-y6fumkmc-thumb@l.png" },
  { id: "gnf2b8rx", title: "역함수의 도함수", type: "activity", thumb: "https://www.geogebra.org/resource/gnf2b8rx/oYxlv2Estm3jzpWz/material-gnf2b8rx-thumb@l.png" },
  { id: "xhxdung3", title: "미끄러지는 사다리", type: "activity", thumb: "https://www.geogebra.org/resource/xhxdung3/notAcBgYHWOBbTwv/material-xhxdung3-thumb@l.png" },
  { id: "ya99n4vr", title: "탄젠트 함수의 도함수", type: "activity", thumb: "https://www.geogebra.org/resource/ya99n4vr/jFNN3EvBXDqwWoDU/material-ya99n4vr-thumb@l.png" },
  { id: "xj53fjkj", title: "변화율(3)", type: "activity", thumb: "https://www.geogebra.org/resource/xj53fjkj/NgCrMEOQQ2WxZjnH/material-xj53fjkj-thumb@l.png" },
  { id: "fdwvd7m2", title: "변화율(2)", type: "activity", thumb: "https://www.geogebra.org/resource/fdwvd7m2/K5fGNRfpLtZhDvIV/material-fdwvd7m2-thumb@l.png" },
  { id: "zhcff9hq", title: "변화율(1)", type: "activity", thumb: "https://www.geogebra.org/resource/fbd3f5zg/XfSFIOPA4sh51Rj5/material-fbd3f5zg-thumb@l.png" },
  { id: "rh3uxf8a", title: "dV/dt가 일정한 경우와 dh/dt가 일정한 경우", type: "activity", thumb: "https://www.geogebra.org/resource/rh3uxf8a/430oUaSETVcNWxgP/material-rh3uxf8a-thumb@l.png" },
  { id: "ap9y8cnk", title: "변화율(구르는 카트 문제)", type: "activity", thumb: "https://www.geogebra.org/resource/ap9y8cnk/jbKhqDtrb18KzOCm/material-ap9y8cnk-thumb@l.png" },
  { id: "svwy9hhc", title: "삼각형의 넓이 최소화하기", type: "activity", thumb: "https://www.geogebra.org/resource/svwy9hhc/UgLCdC10cdZYAjUs/material-svwy9hhc-thumb@l.png" },
  { id: "fqzbuee4", title: "구 안에 내접하는 원기둥", type: "activity", thumb: "https://www.geogebra.org/resource/fqzbuee4/UQiLQwa8hSWCckWn/material-fqzbuee4-thumb@l.png" },
  { id: "gysju43g", title: "정적분", type: "activity", thumb: "https://www.geogebra.org/resource/gysju43g/50PBTpOVivis2lrX/material-gysju43g-thumb@l.png" },
  { id: "f3fwabze", title: "패턴 블록", type: "activity", thumb: "https://www.geogebra.org/resource/hpebgspr/XOJiRASnZq72UUll/material-hpebgspr-thumb@l.png" },
  { id: "vppne72w", title: "이차함수 활동", type: "activity", thumb: "https://www.geogebra.org/resource/thhgdbzn/J7dwjrFl1ZDuS0i0/material-thhgdbzn-thumb@l.png" },
  { id: "zanjs2vz", title: "지구에서의 최단 거리", type: "activity", thumb: "https://www.geogebra.org/resource/zanjs2vz/UGPblqMW5nibVh4O/material-zanjs2vz-thumb@l.png" },
  { id: "pzzvxjar", title: "정사면체의 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/pzzvxjar/FXFwTJdL5KVphzwD/material-pzzvxjar-thumb@l.png" },
  { id: "cveuyymr", title: "평균값 정리의 이해", type: "activity", thumb: "https://www.geogebra.org/resource/cveuyymr/ZUlCgtQY40qBGB0c/material-cveuyymr-thumb@l.png" },
  { id: "rcfweaer", title: "평균값 정리", type: "activity", thumb: "https://www.geogebra.org/resource/rcfweaer/OMuVMKYl21TYJlJO/material-rcfweaer-thumb@l.png" },
  { id: "xd6y8yth", title: "도함수 그래프 그리는 원리", type: "activity", thumb: "https://www.geogebra.org/resource/xd6y8yth/LVWnmHowPROstuWZ/material-xd6y8yth-thumb@l.png" },
  { id: "zbr6kvap", title: "도함수 그래프의 개형 그리기", type: "activity", thumb: "https://www.geogebra.org/resource/xsvm9heh/aOkEFRKfB4UNAXRP/material-xsvm9heh-thumb@l.png" },
  { id: "eyqu4n9d", title: "채워진 사각형으로 모양 만들기", type: "activity", thumb: "https://www.geogebra.org/resource/eyqu4n9d/4EhjZlfWysBRiUpC/material-eyqu4n9d-thumb@l.png" },
  { id: "dan7t9dx", title: "원주율(π)의 의미", type: "activity", thumb: "https://www.geogebra.org/resource/dan7t9dx/HJROoUeU1QZmh7SK/material-dan7t9dx-thumb@l.png" },
  { id: "shnuawcj", title: "평행사변형의 넓이", type: "activity", thumb: "https://www.geogebra.org/resource/xrwntvjx/zMYTH7Hpgnq3chFu/material-xrwntvjx-thumb.png" },
  { id: "ajpm6bad", title: "마름모의 넓이", type: "activity", thumb: "https://www.geogebra.org/resource/ajpm6bad/j3ytoXrNauixQpyF/material-ajpm6bad-thumb@l.png" },
  { id: "muzfkhuk", title: "정삼각형 작도", type: "activity", thumb: "https://www.geogebra.org/resource/muzfkhuk/e0pj4M3fW5fZvmIY/material-muzfkhuk-thumb@l.png" },
  { id: "tcycfjf5", title: "삼각형의 세 내각의 합", type: "activity", thumb: "https://www.geogebra.org/resource/tcycfjf5/K7p3ak7ZrptlnY8f/material-tcycfjf5-thumb@l.png" },
  { id: "gtwwqba4", title: "원과 구의 정의", type: "activity", thumb: "https://www.geogebra.org/resource/gtwwqba4/K4VvYgIzTJRSCwST/material-gtwwqba4-thumb@l.png" },
  { id: "xq84emkw", title: "원과 관련된 용어", type: "activity", thumb: "https://www.geogebra.org/resource/b4utqamu/S9Bz0tgLGdwFQGO2/material-b4utqamu-thumb.png" },
  { id: "knvnae3w", title: "사각형 분류하기", type: "activity", thumb: "https://www.geogebra.org/resource/knvnae3w/uRnFNYOLv0ZKaC25/material-knvnae3w-thumb@l.png" },
  { id: "dmmym9kx", title: "대수타일 환경", type: "activity", thumb: "https://www.geogebra.org/resource/dmmym9kx/d8MGPmYvWZkIdOgJ/material-dmmym9kx-thumb@l.png" },
  { id: "xhw4cz2e", title: "데자르그의 정리(3차원)", type: "activity", thumb: "https://www.geogebra.org/resource/xhw4cz2e/DbYuXTZlFrNlXasL/material-xhw4cz2e-thumb@l.png" },
  { id: "vrdyzqvv", title: "파스칼의 신비한 육각형", type: "activity", thumb: "https://www.geogebra.org/resource/dRNbAGdt/iuX6dOIsCvNuxKsj/material-dRNbAGdt-thumb@l.png" },
  { id: "etxpqdsv", title: "정육면체의 단면", type: "activity", thumb: "https://www.geogebra.org/resource/etxpqdsv/zRj6HeTOi7MM1LiS/material-etxpqdsv-thumb@l.png" },
  { id: "unpfewde", title: "정12면체의 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/unpfewde/afXukLKL7NWQWdmV/material-unpfewde-thumb@l.png" },
  { id: "xrmhwy2m", title: "육각기둥의 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/xrmhwy2m/Ff3HdtX7IZzkkiGN/material-xrmhwy2m-thumb@l.png" },
  { id: "rwrqumhq", title: "원뿔의 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/rwrqumhq/dptEJ4b1Qqxj6XtO/material-rwrqumhq-thumb@l.png" },
  { id: "hqfhrrtj", title: "원기둥의 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/hqfhrrtj/Wb8q8T3uHwx0KnLM/material-hqfhrrtj-thumb@l.png" },
  { id: "dg7s8xcq", title: "정12면체 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/dg7s8xcq/nhGSpE6hASmpKKEY/material-dg7s8xcq-thumb@l.png" },
  { id: "adpwcpvb", title: "정육면체의 11가지 전개도가 만들어지는 이유", type: "activity", thumb: "https://www.geogebra.org/resource/adpwcpvb/g3oiGDuGQ1zxenst/material-adpwcpvb-thumb@l.png" },
  { id: "fbzxcem4", title: "아기상어 종이접기", type: "activity", thumb: "https://www.geogebra.org/resource/qy6vvyg3/1IDECfdWYNHbknew/material-qy6vvyg3-thumb@l.png" },
  { id: "jsktfzrf", title: "Pinkfong - Baby Shark", type: "activity", thumb: "https://www.geogebra.org/resource/dfc6bjq6/vwAYBLgvWpJ8ICDJ/material-dfc6bjq6-thumb@l.png" },
  { id: "nsrvhm4v", title: "정20면체의 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/nsrvhm4v/SOReSZ28WkCyhMxk/material-nsrvhm4v-thumb@l.png" },
  { id: "hubpjwsw", title: "기울기: 가로와 세로의 비율", type: "activity", thumb: "https://www.geogebra.org/resource/hjbaejq2/au6QoI384hy8WxVv/material-hjbaejq2-thumb@l.png" },
  { id: "aegxwkkb", title: "정육면체의 11가지 전개도", type: "activity", thumb: "https://www.geogebra.org/resource/aegxwkkb/2TsdzxFWzN6hNUi3/material-aegxwkkb-thumb@l.png" },
  { id: "n6c7dfhj", title: "양수와 음수", type: "activity", thumb: "https://www.geogebra.org/resource/tvumqcwz/ze0zmgiJINKSJtkh/material-tvumqcwz-thumb@l.png" },
  { id: "nuztefx5", title: "내심과 내접원 탐구", type: "activity", thumb: "https://www.geogebra.org/resource/nuztefx5/ycVL4jQtKURtEZX2/material-nuztefx5-thumb@l.png" },
  { id: "rnup6chy", title: "삼각비", type: "activity", thumb: "https://www.geogebra.org/resource/rnup6chy/GkDDuK7MKwD2MmqP/material-rnup6chy-thumb@l.png" },
  { id: "puk6yqaf", title: "시계 읽기", type: "activity", thumb: "https://www.geogebra.org/resource/ttghxgzm/6rc86LiSk5PH7dlw/material-ttghxgzm-thumb@l.png" },
  { id: "gx9gyv5x", title: "2020 수능 수학그림", type: "book", thumb: "https://www.geogebra.org/resource/zbdyv2rx/vHIOl8ccKtJS3gAB/material-zbdyv2rx-thumb@l.png" },
  { id: "xtbgxwat", title: "두 집합의 벤 다이어그램", type: "activity", thumb: "https://www.geogebra.org/resource/ht6dnpga/48uoq24Rn0dhxQeU/material-ht6dnpga-thumb@l.png" },
  { id: "gatuapwt", title: "세 집합의 벤 다이어그램", type: "activity", thumb: "https://www.geogebra.org/resource/wmgnnhdv/m5ydL25aTbAxRbs7/material-wmgnnhdv-thumb@l.png" },
  { id: "vtwvsfj9", title: "금속의 결정 구조", type: "book", thumb: "https://www.geogebra.org/resource/dwphhykh/wRFmVbgSd6DolaSe/material-dwphhykh-thumb@l.png" },
  { id: "pd6rt4pe", title: "일차식 정리하기", type: "activity", thumb: "https://www.geogebra.org/resource/xypnjqff/nnsXug5BDXDtAZz8/material-xypnjqff-thumb@l.png" },
  { id: "qks6rqgg", title: "Foxes and rabbits", type: "activity", thumb: "https://www.geogebra.org/resource/FwQfAxqE/64hQ4kYv4hL7S23h/material-FwQfAxqE-thumb@l.png" },
  { id: "G82XnePb", title: "융합교육 자료", type: "book", thumb: "https://www.geogebra.org/resource/G82XnePb/zO8nUjsdptqWOJZM/material-G82XnePb-thumb@l.png" },
  { id: "pzuvmfwm", title: "Bacteria Growth", type: "activity", thumb: "https://www.geogebra.org/resource/t26PmBMZ/VYGWKDYwvYQAFWch/material-t26PmBMZ-thumb@l.png" },
  { id: "j9x5ww3z", title: "Planetary Orbit by Kepler", type: "activity", thumb: "https://www.geogebra.org/resource/D6Czub9U/WTBUfD6ukK80rqC3/material-D6Czub9U-thumb@l.png" },
  { id: "kfdqa498", title: "Why does the moon change its phase?", type: "activity", thumb: "https://www.geogebra.org/resource/eeyzdmmc/vrDqOlDKQvAbX5bn/material-eeyzdmmc-thumb@l.png" },
  { id: "jahc96rf", title: "달의 모양(위상) 변화의 원리", type: "activity", thumb: "https://www.geogebra.org/resource/fteyv3jn/WGqdGkUYYdk5iPJn/material-fteyv3jn-thumb@l.png" },
  { id: "zsyj7cu6", title: "달의 위상(모양) 변화의 원리", type: "activity", thumb: "https://www.geogebra.org/resource/uhhyxs4u/A6WK0klQurjJN8tK/material-uhhyxs4u-thumb@l.png" },
  { id: "gcwamcst", title: "달의 공전", type: "activity", thumb: "https://www.geogebra.org/resource/rcdrfu8w/rHlq3DHZE4BiGmDo/material-rcdrfu8w-thumb@l.png" },
  { id: "fv8c3ej2", title: "태양, 지구, 달의 운동", type: "activity", thumb: "https://www.geogebra.org/resource/fv8c3ej2/Vt40IbRnyDKM4kCd/material-fv8c3ej2-thumb@l.png" },
  { id: "w93gyq2q", title: "GeoGebra Modelling works of Korean Cultural Heritage", type: "book", thumb: "https://www.geogebra.org/resource/qmyxsdg8/CUUnNsvmG64sZ2iN/material-qmyxsdg8-thumb@l.png" },
  { id: "rjxqdqzt", title: "태양-지구-달 모델(수정)", type: "activity", thumb: "https://www.geogebra.org/resource/m67uusvn/eh7rhDQ3cdvlsQq4/material-m67uusvn-thumb@l.png" },
  { id: "jvedqxct", title: "지오지브라 공학수학", type: "book", thumb: "https://www.geogebra.org/resource/jvedqxct/ZmUu3M3DqyiVICAs/material-jvedqxct-thumb@l.png" },
  { id: "jdabeqyc", title: "0.9 이변수함수의 편미분과 전미분(수정)", type: "activity", thumb: "https://www.geogebra.org/resource/attjvped/AMxCmlnYQndTYGdL/material-attjvped-thumb@l.png" },
  { id: "tjcmq7vu", title: "0.9 이변수함수의 편미분과 전미분", type: "activity", thumb: "" },
  { id: "drrspcz5", title: "0.16 벡터", type: "activity", thumb: "https://www.geogebra.org/resource/u49unbtb/tWhqXM1uXNj8W1wZ/material-u49unbtb-thumb@l.png" },
  { id: "csk7rhvf", title: "0.8 쌍곡함수의 미적분", type: "activity", thumb: "https://www.geogebra.org/resource/gs4xhrzd/QpwxZU7rGrFyd7KN/material-gs4xhrzd-thumb@l.png" },
  { id: "tkb3guz6", title: "0.6 삼각함수의 미적분", type: "activity", thumb: "https://www.geogebra.org/resource/mucy9eas/sSTqrv7FaehoRfp1/material-mucy9eas-thumb@l.png" },
  { id: "mdhftx7h", title: "0.12 여러 가지 적분", type: "activity", thumb: "https://www.geogebra.org/resource/bnpyrd6k/hGi6mjM6oZHFxQni/material-bnpyrd6k-thumb@l.png" },
  { id: "gvvusqth", title: "0.11 음함수의 미분", type: "activity", thumb: "https://www.geogebra.org/resource/ay73ujts/AbZ62ILzJG5mGhmb/material-ay73ujts-thumb@l.png" },
  { id: "exwhdasf", title: "0.10 합성함수의 미분", type: "activity", thumb: "https://www.geogebra.org/resource/wsqtxax3/qcsqVXwtApaC24ZD/material-wsqtxax3-thumb@l.png" },
  { id: "st2946mt", title: "0.7 역삼각함수의 미적분", type: "activity", thumb: "https://www.geogebra.org/resource/dquq9cpr/EFAKY1i4mFqGtd4c/material-dquq9cpr-thumb@l.png" },
  { id: "t2jnb8m7", title: "0.5 지수, 로그함수의 미분과 적분", type: "activity", thumb: "https://www.geogebra.org/resource/rw7pmvps/dtPAnaqPoNUKKsvJ/material-rw7pmvps-thumb@l.png" },
  { id: "yebehsmc", title: "0.4 치환적분법", type: "activity", thumb: "https://www.geogebra.org/resource/tgrk2yzx/pl5Eq6FzxJj8ld50/material-tgrk2yzx-thumb@l.png" },
  { id: "xt5n53dr", title: "0.3 다항함수의 적분", type: "activity", thumb: "https://www.geogebra.org/resource/vehykraq/Hf5IJzwD4MozaZgC/material-vehykraq-thumb@l.png" },
  { id: "e6zqurdp", title: "0.2 미분법", type: "activity", thumb: "https://www.geogebra.org/resource/hbfjrvbk/lLOT24J4HTzeNcmX/material-hbfjrvbk-thumb@l.png" },
  { id: "tpgkypdf", title: "0.1 다항함수", type: "activity", thumb: "https://www.geogebra.org/resource/vrybeak2/zSYxH8zfYDzuFLVy/material-vrybeak2-thumb@l.png" },
  { id: "s5gejccw", title: "0.15 행렬", type: "activity", thumb: "https://www.geogebra.org/resource/ca9er5qf/fxpZBAwX2tLqgCNb/material-ca9er5qf-thumb@l.png" },
  { id: "ny6ubzqq", title: "0.14 테일러 급수", type: "activity", thumb: "https://www.geogebra.org/resource/ys3uawsx/e8UVRdMnLcokpD4p/material-ys3uawsx-thumb@l.png" },
  { id: "xetd7xku", title: "0.13 중적분", type: "activity", thumb: "https://www.geogebra.org/resource/ys5wwavu/et8u34xZZXCN6Tqi/material-ys5wwavu-thumb@l.png" },
  { id: "yuq6wzeg", title: "예제 0.12.3", type: "activity", thumb: "https://www.geogebra.org/resource/nemgaryk/Hru5pSi73BUVJkbH/material-nemgaryk-thumb@l.png" },
  { id: "dzcz3bnb", title: "예제 0.9.2", type: "activity", thumb: "https://www.geogebra.org/resource/y7hucwgd/E44MYt5LxCvHITLu/material-y7hucwgd-thumb@l.png" },
  { id: "geh3zk6t", title: "예제 0.7.2", type: "activity", thumb: "https://www.geogebra.org/resource/kbkv9vr8/WChnUGbViHiIkgNa/material-kbkv9vr8-thumb@l.png" },
  { id: "t52mmsga", title: "예제 0.6.4", type: "activity", thumb: "https://www.geogebra.org/resource/vvmu6zrf/tE08lzy13o8Q2XS1/material-vvmu6zrf-thumb@l.png" },
  { id: "zdvncfzs", title: "예제 0.6.3", type: "activity", thumb: "https://www.geogebra.org/resource/xayyzxyc/JCuG3ppmsKfTPexl/material-xayyzxyc-thumb@l.png" },
  { id: "df6xfvts", title: "예제 0.6.2", type: "activity", thumb: "https://www.geogebra.org/resource/vbnetrwn/NLxNM1gygLyxKxbj/material-vbnetrwn-thumb@l.png" },
  { id: "vtbwacka", title: "예제 0.5.5", type: "activity", thumb: "https://www.geogebra.org/resource/akwttfm2/EmvZLv1lJIK6y8uG/material-akwttfm2-thumb@l.png" },
  { id: "wmjhvejb", title: "예제 0.5.4", type: "activity", thumb: "https://www.geogebra.org/resource/k6xcd3gn/lJkiIu4zRbsffMuy/material-k6xcd3gn-thumb@l.png" },
  { id: "swnuzrk2", title: "예제 0.5.3", type: "activity", thumb: "https://www.geogebra.org/resource/svdr4mfj/RnAuNkLeBTgvjIdd/material-svdr4mfj-thumb@l.png" },
  { id: "gqntzamj", title: "예제 0.2.3", type: "activity", thumb: "https://www.geogebra.org/resource/g42xpj2b/LNzINakaHQ1OsYuM/material-g42xpj2b-thumb@l.png" },
  { id: "kdxkemea", title: "12.1 반복법", type: "activity", thumb: "https://www.geogebra.org/resource/wuejezmd/Prb6Qw0ojtgDG4B1/material-wuejezmd-thumb@l.png" },
  { id: "pusd8ryg", title: "11.2 복소함수와 그 도함수", type: "activity", thumb: "https://www.geogebra.org/resource/wjkctcfk/ubIG4hmmjbFsSTUi/material-wjkctcfk-thumb@l.png" },
  { id: "ugmtfdjh", title: "11.1 복소수와 극형식", type: "activity", thumb: "https://www.geogebra.org/resource/gxvc4jyd/372aUd3MG4blPW3z/material-gxvc4jyd-thumb@l.png" },
  { id: "nycnuhjd", title: "유제 10.1.2", type: "activity", thumb: "https://www.geogebra.org/resource/hbcsxmm4/OhVd2lnypIbVMxQK/material-hbcsxmm4-thumb@l.png" },
  { id: "sbsjprpv", title: "10.1 푸리에 급수", type: "activity", thumb: "https://www.geogebra.org/resource/y2zhf3ms/IX6tlDDlb4EP4uTW/material-y2zhf3ms-thumb@l.png" },
  { id: "c7uezp56", title: "9.1 선적분", type: "activity", thumb: "https://www.geogebra.org/resource/yunau4c9/AFJYlrNYANYKWIo1/material-yunau4c9-thumb@l.png" },
  { id: "c4hz9fxa", title: "누구나 쉽게 따라 그리는 수학 아트 2", type: "book", thumb: "https://www.geogebra.org/resource/c4hz9fxa/KadM25ItlRdK6a4n/material-c4hz9fxa-thumb@l.png" },
  { id: "ZnZ4WarU", title: "누구나 쉽게 따라 그리는 수학 아트 1", type: "book", thumb: "https://www.geogebra.org/resource/ZnZ4WarU/VdpEBQGrLCopr6bh/material-ZnZ4WarU-thumb@l.png" },
  { id: "sZkIPbJY", title: "한 눈에 보이는 피타고라스 정리", type: "book", thumb: "https://www.geogebra.org/resource/sZkIPbJY/wI8kKVpoWWn1OOVQ/material-sZkIPbJY-thumb@l.png" },
  { id: "G8jdatAR", title: "지오지브라 고급예제 모델링 1", type: "book", thumb: "https://www.geogebra.org/resource/G8jdatAR/AuPRpeKJrUzBhsr3/material-G8jdatAR-thumb@l.png" },
  { id: "bHVaSmP9", title: "지오지브라 고급예제 모델링 2", type: "book", thumb: "https://www.geogebra.org/resource/bHVaSmP9/i4rQZfkOBDjUPlLL/material-bHVaSmP9-thumb@l.png" },
  { id: "sqtd4acv", title: "엄마와 함께하는 지오지브라 수학(각과 각도)", type: "book", thumb: "https://www.geogebra.org/resource/sqtd4acv/eEr5a2lcbeyHrHLc/material-sqtd4acv-thumb@l.png" },
];

function classifyResource(item) {
  const t = item.title.toLowerCase();

  // 1. Science, Astronomy & Interdisciplinary STEM
  if (
    /태양|지구|달의|moon|sun-earth|crystal|결정|kepler|bacteria|foxes|융합교육|mirror|camera|물방울/.test(t)
  ) {
    return "science";
  }

  // 2. 3D Art, Cultural Heritage & Creative Modeling
  if (
    /체스|놀이동산|한가위|고흐|명화|십이지|건축물|문화 유산|cultural heritage|푸바오|눈사람|지도|해바라기|지렁이|하트|수학 아트|아기상어|baby shark|고급예제 모델링/.test(t)
  ) {
    return "art3d";
  }

  // 3. Games, Puzzles, Teaching Tools & Guides
  if (
    /게임|스도쿠|사용법|주사위|자동 확인|베다|쌓기나무|패턴 블록|대수타일|시계 읽기|수능 수학그림|양수와 음수|일차식|벤 다이어그램|모양 만들기/.test(t)
  ) {
    return "games";
  }

  // 4. Geometry, Nets, Solids & Proofs
  if (
    /전개도|뫼비우스|클라인|보로노이|ellipse|hyperbola|삼각형|사각형|평행사변형|마름모|원주율|원과 |내심|삼각비|피타고라스|데자르그|파스칼|단면|원기둥|각과 각도/.test(t)
  ) {
    return "geometry";
  }

  // 5. Calculus, Functions & Engineering Math
  return "calculus";
}

export const GEOGEBRA_RESOURCES = RAW_RESOURCES.map((item) => ({
  ...item,
  category: classifyResource(item),
}));
