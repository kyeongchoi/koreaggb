# 한국지오지브라연구소 공식 웹사이트 (`geogebra.or.kr`)

한국지오지브라연구소(Korean GeoGebra Institute)의 공식 웹사이트 프로젝트입니다.  
별도의 빌드 과정 없이 정적 웹 호스팅(GitHub Pages, Cloudflare Pages, Netlify, 카페24·가비아 웹호스팅 등)에 그대로 업로드하여 바로 운영할 수 있도록 설계했습니다.

## 폴더 구조

```text
.
├── index.html          # 메인 페이지 (히어로, 추천 작품집, 자료실, 강의, 도서, 커뮤니티, 소개)
├── styles/
│   └── main.css        # 전체 디자인 시스템 및 반응형 스타일
├── data/
│   ├── resources.js    # geogebra.org/u/kyeong 142개 실자료 및 추천 컬렉션 데이터
│   └── content.js      # 동영상 강의, 출간 도서, 사용법 가이드, 밴드 태그, 연혁 데이터
└── js/
    └── app.js          # 검색·카테고리 필터·페이지네이션·GeoGebra 인터랙티브 뷰어 모달
```

## 로컬에서 미리보기

ES Module(`type="module"`)을 사용하므로 간단한 로컬 웹 서버로 실행하세요.

```bash
python3 -m http.server 8080
```

브라우저에서 `http://localhost:8080` 으로 접속하면 바로 확인할 수 있습니다.

## 자료 및 콘텐츠 추가 방법

1. **새 GeoGebra 자료 추가**: `data/resources.js`의 `RAW_RESOURCES` 배열 맨 위에 다음 형식으로 추가하면 자동으로 분류·표시됩니다.
   ```js
   {
     id: "자료ID",
     title: "자료 제목",
     type: "activity", // 또는 "book"
     thumb: "썸네일 이미지 URL (생략 가능)",
   }
   ```
2. **새 도서·강의·연혁 추가**: `data/content.js`에서 `BOOKS`, `WORKSHOP_VIDEOS`, `BASIC_LECTURES`, `INSTITUTE_TIMELINE` 배열을 수정하면 즉시 반영됩니다.

## `geogebra.or.kr` 배포 방법

현재 `http://www.geogebra.or.kr/`은 네이버 카페로 리다이렉트(`meta refresh`)되도록 설정되어 있습니다.

* **카페24 / 가비아 등 기존 웹호스팅 사용 시**: 기존 `index.html`을 백업한 뒤 이 폴더의 파일 전체(`index.html`, `styles/`, `data/`, `js/`)를 웹 루트(`public_html` 또는 `www`)에 업로드하면 즉시 적용됩니다.
* **무료 HTTPS 배포 (Cloudflare Pages / GitHub Pages / Vercel)**: 이 폴더를 GitHub 저장소에 올린 뒤 연결하고, 도메인 DNS에서 `www.geogebra.or.kr`을 연결하면 자동 SSL(HTTPS)과 함께 무료로 운영할 수 있습니다.
