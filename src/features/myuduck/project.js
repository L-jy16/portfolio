import theater from "../../assets/exploration/myuduck/theater.webp";
import astronaut from "../../assets/exploration/vault/astronaut.webp";

export const myuduckLinks = {
  previewBase: `${process.env.PUBLIC_URL}/exploration/myuduck`,
  github: "https://github.com/L-jy16/myuduck",
};

const stations = [
  ["overview", "프로젝트 소개", "서비스 개요", 26, 38],
  ["browse", "뮤지컬 목록", "작품 · 배우 · 공연장 검색", 12, 63],
  ["details", "뮤지컬 상세 정보", "작품 정보 · 찜 · 게시판", 52, 60],
  ["development", "개발 환경", "기술 스택과 사용 목적", 88, 52],
  ["website", "메인 화면 보기", "원본 화면 미리보기", 53, 79],
  ["github", "GitHub", "소스 코드", 71, 74],
];

export const myuduckProject = {
  id: "myuduck",
  showDialoguePreview: false,
  title: "뮤덕 (Myuduck)",
  type: "팀 프로젝트",
  room: "뮤지컬 극장",
  artwork: theater,
  guideId: "astronaut",
  speaker: "굿삐 (Guppy)",
  theme: { "--room-accent": "#f0b7ff", "--room-trim": "#a46fe7" },
  summary: "뮤지컬 작품, 배우, 공연장 정보를 찾아보고 좋아하는 작품과 배우를 저장할 수 있는 웹 서비스.",
  facts: [
    ["주요 기술", "HTML · CSS · JavaScript · PHP · MySQL"],
    ["프로젝트 유형", "3인 팀 웹 서비스"],
  ],
  outcomes: [
    "작품 · 배우 · 공연장 카테고리 검색",
    "작품과 배우 상세 조회 및 찜 목록",
    "공연장 정보와 카카오 지도",
    "회원가입 · 로그인 및 게시판",
  ],
  intro: "좋아하는 뮤지컬을 찾아볼까요? 극장 안내판에서 작품 탐색, 상세 정보와 개발 환경을 살펴보세요.",
  dialogue: [
    "뮤덕 극장에 오신 것을 환영해요! 작품, 배우, 공연장 정보를 찾아볼 수 있어요.",
    "관심 있는 작품과 배우는 찜하고 마이페이지에서 다시 확인할 수 있어요.",
    "개발 환경에서 화면과 데이터베이스에 사용한 기술을 살펴보세요.",
  ],
  objects: [
    ...stations.map(([id, label, hint, x, y], index) => ({
      id, label, hint, zone: "center", art: id, plaqueOnly: true, dialogVariant: "demo",
      position: { x, y, width: 14 },
      portrait: { x: 18 + (index % 3) * 32, y: 34 + Math.floor(index / 3) * 25, width: 30 },
    })),
    { id: "astronaut", label: "우주비행사", zone: "crew", art: "astronaut", sprite: astronaut,
      position: { x: 24, y: 80, width: 10 }, portrait: { x: 49, y: 83, width: 17, maxHeight: 25 } },
  ],
};
