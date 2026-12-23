import roomWall from "../../assets/exploration/vault/room-wall.webp";
import safe from "../../assets/exploration/vault/safe.webp";
import monitor from "../../assets/exploration/vault/monitor.webp";
import auth from "../../assets/exploration/vault/auth.webp";
import computer from "../../assets/exploration/vault/computer.webp";
import exporter from "../../assets/exploration/vault/export.webp";
import archiveSprite from "../../assets/exploration/vault/archive.webp";
import astronaut from "../../assets/exploration/vault/astronaut.webp";
import cat from "../../assets/exploration/vault/cat.webp";

export const vaultProject = {
  id: "vault",
  showDialoguePreview: false,
  title: "금고 통합 관리 시스템",
  type: "실무 프로젝트",
  room: "금고 관제센터",
  theme: { "--room-accent": "#83bcff", "--room-trim": "#9868e6" },
  background: "orbit",
  artwork: roomWall,
  guideId: "astronaut",
  speaker: "굿삐 (Guppy)",
  intro: "이곳은 제가 개발과 유지보수를 맡았던 금고 통합 관리 시스템의 관제센터예요. 장치를 선택하면 담당했던 업무와 기술 경험을 확인할 수 있어요.",
  outcomes: [
    "실시간 금고 운영 상태 모니터링",
    "사용자 인증 및 권한에 따른 UI 제어",
    "운영 데이터와 사용자 활동 로그 조회",
    "Excel · PDF 내보내기",
    "반응형 UI 개발 및 유지보수",
  ],
  company: "에이와이테크놀로지",
  period: "2024.05 ~ 2025.10",
  role: "프론트엔드 개발 및 유지보수",
  summary: "금고의 운영 상태와 이벤트 정보를 실시간으로 확인하고 운영 데이터를 조회 및 관리할 수 있는 내부 웹 시스템.",
  disclaimer: "본 화면은 실무에서 활용한 기술의 이해를 돕기 위해 별도로 제작한 시뮬레이션이며, 실제 기업의 시스템 및 운영 데이터와 무관합니다.",
  duties: {
    monitor: {
      title: "실시간 관제",
      overview: "API로 금고 상태를 조회하고 SSE 이벤트를 React에 반영해, 상태와 새 이벤트를 실시간으로 표시했습니다.",
      work: "백엔드 API에서 금고 운영 상태를 조회하고, SSE로 수신한 이벤트를 React 관제 화면에 반영했습니다.",
      result: "금고의 현재 운영 상태와 새 이벤트를 한 화면에서 실시간으로 확인할 수 있게 했습니다.",
    },
    auth: {
      title: "로그인 및 권한별 화면",
      overview: "로그인과 세션을 관리하고, 사용자 권한에 따라 메뉴와 사용할 수 있는 기능을 제어했습니다.",
      work: "로그인 상태와 세션을 관리하고, 사용자 권한에 따라 화면에 표시되는 메뉴와 사용할 수 있는 기능을 제어했습니다.",
      result: "사용자가 자신의 권한에 맞는 운영 화면과 기능을 이용할 수 있게 했습니다.",
    },
    archive: {
      title: "운영 데이터 및 활동 로그",
      overview: "백엔드 API를 연동해 운영 데이터 조회·관리와 사용자 활동 로그 조회 기능을 구현했습니다.",
      work: "백엔드 개발자와 API를 연동해 운영 데이터 조회·관리 화면과 사용자 활동 로그 조회 기능을 개발했습니다.",
      result: "운영 기록과 사용자 활동 내역을 화면에서 각각 확인할 수 있게 했습니다.",
    },
    export: {
      title: "Excel · PDF 내보내기",
      overview: "운영 데이터를 Excel·PDF로 내려받아 기록을 보관하고 활용할 수 있게 했습니다.",
      work: "웹 화면에서 운영 데이터를 Excel 또는 PDF로 내려받는 기능을 개발했습니다.",
      result: "조회한 운영 기록을 파일로 보관하고 활용할 수 있게 했습니다.",
    },
    computer: {
      title: "반응형 UI 및 유지보수",
      overview: "React·SCSS로 반응형 UI를 구현하고, 백엔드 개발자와 API를 연동하며 Git으로 변경 사항을 관리했습니다.",
      work: "React와 SCSS로 화면을 구성하고, 기기 너비에 맞게 레이아웃을 조정했습니다. 백엔드 개발자와 협업해 API를 연동하고 변경 사항을 Git으로 관리했습니다.",
      result: "다양한 화면 크기에서 운영 기능을 이용할 수 있게 했습니다.",
    },
  },
  stack: [
    ["React", "실시간 모니터링 및 운영 화면 UI 구성"],
    ["JavaScript", "API 응답 처리와 화면 상호작용 구현"],
    ["Redux Toolkit", "로그인 상태와 사용자 권한 등 공유 상태 관리"],
    ["SCSS", "공통 스타일과 반응형 레이아웃 구성"],
    ["SSE", "서버가 전송한 이벤트를 화면 상태에 반영"],
    ["Git", "변경 사항 관리와 개발자 간 협업"],
  ],
  objects: [
    { id: "safe", dialogVariant: "demo", dialogTitle: "프로젝트 소개 (금고 통합 관리 시스템)", label: "금고", hint: "프로젝트 소개", zone: "left", art: "safe", portrait: { x: 18, y: 52, width: 35, maxHeight: 67 }, sprite: safe, position: { x: 19, y: 51, width: 19 }, activateBeforeOpen: 440 },
    { id: "monitor", dialogVariant: "demo", dialogTitle: "실시간 관제 (SSE)", label: "실시간 관제 모니터", hint: "SSE 시뮬레이션", zone: "center", art: "monitor", portrait: { x: 51, y: 39, width: 32, maxHeight: 34 }, sprite: monitor, position: { x: 55, y: 44, width: 21 }, bootDelay: 420 },
    { id: "auth", dialogVariant: "demo", dialogTitle: "로그인 및 권한별 화면", label: "사용자 인증 장치", hint: "로그인과 권한", zone: "right", art: "auth", portrait: { x: 88, y: 60, width: 16, maxHeight: 47 }, sprite: auth, position: { x: 85, y: 59, width: 8 }, bootDelay: 420 },
    { id: "computer", dialogVariant: "demo", dialogTitle: "개발 환경 (금고 통합 관리 시스템)", label: "개발용 컴퓨터", hint: "기술 스택", zone: "center", art: "computer", portrait: { x: 48, y: 66, width: 32, maxHeight: 30 }, sprite: computer, position: { x: 48, y: 64, width: 22 }, bootDelay: 420 },
    { id: "export", dialogVariant: "demo", dialogTitle: "Excel · PDF 내보내기", label: "데이터 내보내기 장치", hint: "Excel · PDF", zone: "right", art: "export", portrait: { x: 71, y: 69, width: 21, maxHeight: 28 }, sprite: exporter, position: { x: 70, y: 65, width: 13 } },
    { id: "archive", dialogVariant: "demo", dialogTitle: "운영 데이터 및 활동 로그", label: "기록 보관함", hint: "운영 데이터와 활동 로그", zone: "right", art: "archive", portrait: { x: 91, y: 24, width: 12, maxHeight: 28 }, sprite: archiveSprite, position: { x: 93, y: 40, width: 8 } },
    { id: "astronaut", label: "우주비행사", hint: "개발자와 대화", zone: "crew", art: "astronaut", portrait: { x: 34, y: 81, width: 14, maxHeight: 32 }, sprite: astronaut, position: { x: 27, y: 74, width: 9 } },
    { id: "cat", label: "고양이", hint: "살짝 깨우기", zone: "crew", art: "cat", portrait: { x: 61, y: 88, width: 11, maxHeight: 18 }, sprite: cat, position: { x: 38, y: 77, width: 6 }, reactionDuration: 1200, reaction: "고양이가 눈을 떴어요." },
  ],
  dialogue: [
    "관제센터에 온 걸 환영해요. 저는 에이와이테크놀로지에서 금고 통합 관리 시스템의 프론트엔드 개발과 유지보수를 맡았어요.",
    "실시간 화면에서는 백엔드 API로 운영 정보를 조회하고 SSE 이벤트를 받아 UI에 반영했어요. 왼쪽 금고와 관제 모니터에서 이 작업을 살펴볼 수 있어요.",
    "로그인 상태와 권한에 맞춰 화면과 기능을 제어했고, 운영 데이터·활동 로그 조회와 Excel·PDF 내보내기도 개발했어요.",
    "화면마다 다른 크기의 기기에서 사용할 수 있도록 반응형 UI를 개발하고, API 연동은 백엔드 개발자와 협업했어요.",
  ],
};
