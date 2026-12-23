/** @format */

import lounge from "../../assets/exploration/gootppi/lounge.webp";
import bag from "../../assets/exploration/gootppi/bag.webp";
import phone from "../../assets/exploration/gootppi/phone.webp";
import demo from "../../assets/exploration/gootppi/demo.webp";
import promo from "../../assets/exploration/gootppi/promo.webp";
import dev from "../../assets/exploration/gootppi/dev.webp";
import camera from "../../assets/exploration/gootppi/camera.webp";
import award from "../../assets/exploration/gootppi/award.webp";
import landing from "../../assets/exploration/gootppi/landing.webp";
import astronaut from "../../assets/exploration/vault/astronaut.webp";
import cat from "../../assets/exploration/vault/cat.webp";

const object = (
  id,
  label,
  sprite,
  [x, y, width],
  [mobileX, mobileY, mobileWidth, maxHeight]
) => ({
  id,
  label,
  art: id,
  sprite,
  zone: "center",
  position: { x, y, width },
  portrait: { x: mobileX, y: mobileY, width: mobileWidth, maxHeight },
});

export const gootppiStack = [
  { area: "모바일 앱", tools: ["Unity 6", "C#"], detail: "앱 화면과 기능 구현" },
  { area: "서버 API", tools: ["FastAPI"], detail: "앱과 서버 간 API 통신" },
  { area: "백엔드 서비스", tools: ["Firebase"] },
  { area: "AR", tools: ["AR Foundation"], detail: "카메라 화면 위에 매장까지의 경로 표시" },
];

export const gootppiAchievements = [
  { category: "수상", title: "이노베이션아카데미 학장상 수상", image: award, description: "우리동네 오타쿠 프로젝트로 이노베이션아카데미 학장상을 수상했어요." },
  { category: "본선 진출", title: "AI·XR 경진대회 본선 진출", image: demo, description: "AI 굿즈 검색과 AR 길 안내를 결합한 프로젝트로 본선에 진출했어요." },
  { category: "본선 진출", title: "모두의 창업 본선 진출", image: landing, description: "우리동네 오타쿠 프로젝트로 모두의 창업 본선에 진출했어요." },
];

export const gootppiActivities = [
  { title: "MVP 개발 및 사업화", image: dev, description: "굿즈 검색·AR 길 안내·방문 인증 구현" },
  { title: "시장조사", image: bag, description: "굿즈 시장 및 오프라인 매장 조사" },
  { title: "굿즈샵 점주 인터뷰", image: camera, description: "상품 사진 확보와 매장 홍보의 어려움 파악" },
  { title: "홍보 활동", image: promo, description: "오션비스타 선내 홍보 영상 1개월간 상영" },
];

export const gootppiProject = {
  id: "gootppi",
  title: "우리동네 오타쿠",
  type: "팀 프로젝트",
  room: "굿삐 탐사실",
  artwork: lounge,
  guideId: "astronaut",
  speaker: "굿삐 (Gootppi)",
  theme: { "--room-accent": "#e3a3ff", "--room-trim": "#c178ec" },
  summary:
    "AI·AR로 굿즈를 찾고 오프라인 매장 방문으로 이어지는 팬 취향 기반 오타쿠 플랫폼 MVP.",
  disclaimer: "앱은 MVP로 제작했으며 미출시 상태입니다.",
  facts: [
    ["개발 기간", "2026.06 ~ 2026.11"],
    ["주요 기술", gootppiStack.flatMap(({ tools }) => tools).join(" · ")],
    ["대회 성과", "AI·XR 경진대회 본선 진출 · 학장상 수상 · 모두의 창업 본선 진출"],
  ],
  outcomes: [
    "AI 검색·위치 안내·AR 길 안내·방문 인증 MVP 구현",
    "AI·XR 경진대회 본선 진출 및 학장상 수상",
    "서비스 랜딩페이지 구축 및 공개",
  ],
  dialogue: [
    "안녕! 우리동네 오타쿠는 좋아하는 굿즈를 더 쉽게 찾고, 오프라인 매장까지 방문할 수 있도록 기획한 서비스예요.",
    "왼쪽의 스마트폰에서 AI 검색, 위치 안내, AR 길 안내, 방문 인증을 확인할 수 있어요.",
    "오른쪽의 트로피를 눌러 우리동네 오타쿠의 활동 및 성과를 살펴보세요.",
  ],
  objects: [
    {
      ...object("overview", "프로젝트 소개", bag, [12, 43, 10], [14, 29, 18, 29]),
      dialogTitle: "프로젝트 소개 (우리동네 오타쿠)",
      dialogVariant: "demo",
    },
    {
      ...object("features", "주요 기능", phone, [33, 49, 9], [31, 52, 16, 34]),
      dialogTitle: "주요 기능 (우리동네 오타쿠)",
      dialogVariant: "demo",
    },
    {
      ...object("demo", "시연 영상", demo, [50, 39, 19], [50, 25, 35, 34]),
      dialogTitle: "시연 영상 (MVP 데모)",
      dialogVariant: "demo",
    },
    {
      ...object("promo", "홍보 영상", promo, [69, 43, 14], [80, 35, 25, 28]),
      dialogTitle: "홍보 영상 (오션비스타 상영)",
      dialogVariant: "demo",
    },
    {
      ...object("dev", "개발 환경", dev, [52, 66, 22], [50, 72, 29, 26]),
      dialogTitle: "개발 환경 (우리동네 오타쿠)",
      dialogVariant: "demo",
    },
    {
      ...object("interview", "인터뷰 영상", camera, [73, 67, 7], [64, 51, 13, 27]),
      dialogTitle: "인터뷰 영상 (굿즈샵 점주 인터뷰)",
      dialogVariant: "demo",
    },
    {
      ...object("award", "활동 및 성과(Achievements)", award, [90, 43, 10], [89, 57, 17, 26]),
      dialogVariant: "demo",
    },
    {
      ...object("landing", "랜딩페이지", landing, [88, 68, 14], [82, 81, 22, 24]),
      dialogTitle: "랜딩페이지 (서비스 소개 페이지)",
      dialogVariant: "demo",
    },
    object(
      "astronaut",
      "우주비행사",
      astronaut,
      [27, 71, 11],
      [17, 77, 17, 28]
    ),
    {
      ...object("cat", "고양이", cat, [40, 78, 6], [38, 88, 12, 18]),
      reactionDuration: 1200,
      reaction: "고양이가 눈을 떴어요.",
    },
  ],
};

export const gootppiMedia = {
  demo:
    process.env.REACT_APP_GOOTPPI_DEMO_URL ||
    "https://drive.google.com/file/d/1xno0Z2hxoJMUkIAUv9tQLC6MEnhzE8db/view?usp=sharing",
  promo: process.env.REACT_APP_GOOTPPI_PROMO_URL ||
    `${process.env.PUBLIC_URL}/exploration/gootppi/oceanvista-promo.m4v`,
  interview:
    process.env.REACT_APP_GOOTPPI_INTERVIEW_URL ||
    "https://drive.google.com/file/d/1ib4O868lvx1DkvabfH_Qkf3tVEqbMa0G/view?usp=sharing",
  landing: process.env.REACT_APP_GOOTPPI_LANDING_URL,
};
