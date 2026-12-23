import cinema from "../../assets/exploration/movie/cinema.webp";
import astronaut from "../../assets/exploration/vault/astronaut.webp";

const stack = [
  ["Vue.js", "영화 목록, 검색 결과, 상세 화면을 컴포넌트로 구성"],
  ["TMDB API", "영화 목록, 검색 결과, 출연진 및 예고편 데이터 조회"],
  ["Axios", "카테고리·검색어·영화 ID에 맞는 API 요청 처리"],
  ["SCSS", "포스터 목록과 상세 화면 스타일 구성"],
  ["Postman", "TMDB 요청과 응답 확인"],
];

const panels = {
  overview: ["프로젝트 소개", "서비스 개요", 19, 68],
  browse: ["영화 탐색", "카테고리별 조회", 24, 43],
  search: ["영화 검색", "검색어 기반 조회", 34, 65],
  details: ["영화 상세 정보", "줄거리 · 출연진 · 예고편", 52, 52],
  development: ["개발 환경", "기술 스택 · API 연동", 84, 55],
  website: ["웹사이트 방문", "Lee.TV 바로가기", 66, 72],
  github: ["GitHub", "소스 코드", 93, 48],
};

export const movieLinks = {
  website: "https://lee-movie.netlify.app/",
  github: "https://github.com/L-jy16/movie_vue",
};

export const movieProject = {
  id: "movie",
  showDialoguePreview: false,
  title: "Lee.TV (영화 정보 탐색 서비스)",
  type: "개인 프로젝트",
  room: "영화 정보 서비스",
  artwork: cinema,
  guideId: "astronaut",
  speaker: "굿삐 (Guppy)",
  theme: { "--room-accent": "#e8b5ff", "--room-trim": "#9868e6" },
  summary: "TMDB API로 영화를 탐색하고 줄거리, 출연진, 예고편을 확인하는 웹 서비스.",
  facts: [
    ["주요 기술", "Vue.js · TMDB API · Axios · SCSS"],
    ["프로젝트 유형", "개인 프로젝트"],
  ],
  stack,
  outcomes: [
    "최신 · 인기 · 개봉 예정 · 최고 평점 영화 탐색",
    "검색어 기반 영화 검색",
    "줄거리와 출연진 조회",
    "예고편 재생 및 포스터 대체 표시",
  ],
  intro: "Lee.TV에 오신 것을 환영해요! 영화관의 안내판을 눌러 탐색, 검색, 상세 정보 기능을 살펴보세요.",
  dialogue: [
    "Lee.TV에 오신 것을 환영해요! 영화 탐색에서는 카테고리별 목록을 볼 수 있어요.",
    "찾고 있는 영화가 있다면 검색을, 줄거리나 출연진이 궁금하다면 상세 정보를 살펴보세요.",
    "웹사이트 방문에서 서비스를 열고, GitHub에서 프로젝트 코드를 확인할 수 있어요.",
  ],
  objects: [
    ...Object.entries(panels).map(([id, [label, hint, x, y]], index) => ({
      id, label, hint, zone: "center", art: id, plaqueOnly: true, dialogVariant: "demo",
      dialogTitle: id === "overview" ? "프로젝트 소개 (Lee.TV)" : label,
      position: { x, y, width: 13 },
      portrait: { x: 18 + (index % 3) * 32, y: 29 + Math.floor(index / 3) * 24, width: 30 },
    })),
    { id: "astronaut", label: "우주비행사", art: "astronaut", zone: "crew", sprite: astronaut,
      position: { x: 20, y: 82, width: 10 }, portrait: { x: 52, y: 80, width: 15, maxHeight: 23 } },
  ],
};
