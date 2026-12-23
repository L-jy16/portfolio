import studio from "../../assets/exploration/youtube/studio.webp";
import astronaut from "../../assets/exploration/vault/astronaut.webp";
import cat from "../../assets/exploration/vault/cat.webp";

export const youtubeLinks = {
  website: "https://lee-youtube-project.netlify.app/",
  github: "https://github.com/L-jy16/youtube-project",
};

const panels = [
  ["overview", "프로젝트 소개", "서비스 개요", 17, 44, 18, 18],
  ["screens", "주요 화면", "서비스 미리보기", 81, 51, 51, 18],
  ["development", "개발 환경", "기술 스택 및 개발 도구", 52, 70, 83, 18],
  ["retrospective", "개발 회고", "구현 경험과 개선 방향", 86, 67, 50, 64],
  ["github", "GitHub", "소스 코드", 87, 87, 82, 64],
];

export const youtubeProject = {
  id: "youtube",
  title: "유튜브 프로젝트",
  type: "개인 프로젝트",
  room: "애니메이션 영상 스튜디오",
  artwork: studio,
  guideId: "astronaut",
  speaker: "굿삐 (Guppy)",
  theme: { "--room-accent": "#f0b7ff", "--room-trim": "#a46fe7" },
  summary: "애니메이션 리뷰 채널을 탐색하고 관련 영상을 검색해 볼 수 있는 웹 서비스.",
  facts: [
    ["개발 기간", "2023.07 ~ 2023.11", "▦"],
    ["주요 기술", "React · SCSS · YouTube API", "‹/›"],
    ["프로젝트 유형", "개인 웹 서비스", "▱"],
  ],
  dialogue: [
    "애니메이션 추천 영상과 리뷰 채널을 한곳에서 살펴볼 수 있어요.",
    "주요 화면 안내판을 눌러 실제 서비스에서 영상과 채널을 찾아보세요.",
  ],
  objects: [
    ...panels.map(([id, label, hint, x, y, portraitX, portraitY]) => ({
      id, label, hint, zone: "center", art: id, plaqueOnly: true, dialogVariant: "demo",
      position: { x, y, width: 14 },
      portrait: { x: portraitX, y: portraitY, width: 30 },
    })),
    { id: "astronaut", label: "우주비행사", zone: "crew", art: "astronaut", sprite: astronaut,
      position: { x: 18, y: 79, width: 13 }, portrait: { x: 17, y: 75, width: 24, maxHeight: 25 } },
    { id: "cat", label: "고양이", zone: "crew", art: "cat", sprite: cat,
      position: { x: 30, y: 87, width: 7 }, portrait: { x: 33, y: 85, width: 15, maxHeight: 14 },
      reactionDuration: 1200, reaction: "고양이가 눈을 떴어요." },
  ],
};
