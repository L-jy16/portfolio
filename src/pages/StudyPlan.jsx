import React from "react";
import { useLocation } from "react-router-dom";
import ProjectRoom, { CharacterDialogue } from "../components/exploration/ProjectRoom";
import ProjectDetailCard from "../components/exploration/ProjectDetailCard";
import StudyPlanScreens from "../components/exploration/StudyPlanScreens";
import developmentDesk from "../assets/exploration/youtube/development-desk.webp";
import studio from "../assets/exploration/study-plan/studio.webp";
import gootppi from "../assets/exploration/vault/astronaut.webp";
import cat from "../assets/exploration/vault/cat.webp";

const repository = "https://github.com/L-jy16/stuby_plan_project";

const developmentPeriod = "2025.10.14 ~ 2025.10.24";

const stations = [
  { id: "overview", label: "프로젝트 소개", hint: "서비스 개요", x: 19, y: 38, mobileX: 17, mobileY: 27,
    dialogTitle: "프로젝트 소개 (학습 비서)" },
  { id: "screens", label: "주요 화면", hint: "학습 비서 기능", x: 51, y: 35, mobileX: 50, mobileY: 27,
    dialogTitle: "주요 기능 (학습 비서)" },
  { id: "ai", label: "AI 기능", dialogTitle: "AI 기능 (학습 비서)", hint: "학습 일정 추천", x: 30, y: 55, mobileX: 17, mobileY: 53,
    dialogDescription: "Gemini API를 활용해 학습 목표와 기간에 맞는 일정을 추천합니다." },
  { id: "development", label: "개발 환경", hint: "기술 스택", x: 71, y: 53, mobileX: 83, mobileY: 27 },
  { id: "retrospective", label: "개발 회고", hint: "프로젝트에서 다룬 점", x: 79, y: 70, mobileX: 50, mobileY: 53,
    sections: [["프로젝트에서 다룬 점", "직접 등록한 일정과 AI가 제안하는 일정을 학습 목표와 연결하고, 목표별로 진행 상황을 확인할 수 있도록 구성했어요."]] },
  { id: "github", label: "소스 코드", hint: "GitHub 저장소", x: 91, y: 46, mobileX: 83, mobileY: 53,
    sections: [["GitHub 저장소", "프로젝트 소스 코드와 주요 기능 설명을 확인할 수 있어요."]] },
];

const project = {
  id: "study-plan",
  title: "stuby_plan_project",
  type: "졸업 프로젝트",
  room: "학습 계획 관리 웹 서비스",
  artwork: studio,
  guideId: "astronaut",
  speaker: "굿삐 (Guppy)",
  summary: "학습 목표 설정부터 일정 계획과 진행 관리까지 지원하는 학습 플래너 웹 서비스.",
  facts: [
    ["주요 기술", "React · Redux · SCSS · Node.js · Express"],
    ["데이터베이스", "MongoDB Atlas"],
    ["AI 기능", "Gemini 2.5 Flash"],
  ],
  outcomes: ["학습 목표 및 일정 관리", "Gemini 기반 학습 일정 추천", "캘린더와 목표별 진행 상황 확인"],
  dialogue: ["여기는 stuby_plan_project의 학습 계획 작업실이에요.", "학습 목표를 세우고, 캘린더에서 일정과 진행 상황을 확인할 수 있어요."],
  objects: [
    ...stations.map(({ id, label, hint, x, y, mobileX, mobileY, dialogTitle, dialogDescription }) => ({
      id, label, hint, dialogTitle, dialogDescription, zone: "center", art: id, plaqueOnly: true, dialogVariant: "demo",
      position: { x, y, width: 13 },
      portrait: { x: mobileX, y: mobileY, width: 30 },
    })),
    { id: "astronaut", label: "굿삐", zone: "crew", art: "astronaut", sprite: gootppi,
      position: { x: 17, y: 68, width: 12 }, portrait: { x: 28, y: 82, width: 18, maxHeight: 25 } },
    { id: "cat", label: "고양이", zone: "crew", art: "cat", sprite: cat,
      position: { x: 27, y: 76, width: 7 }, portrait: { x: 45, y: 86, width: 13, maxHeight: 16 },
      reactionDuration: 1200, reaction: "고양이가 눈을 떴어요." },
  ],
};

const overviewFeatures = [
  "학습 목표 설정 및 일정 등록",
  "Gemini API 기반 AI 일정 추천",
  "캘린더 및 날짜별 일정 관리",
  "목표별 진행률 및 남은 기간 확인",
  "사용자 인증 및 회원 정보 관리",
];

function StudyPlanOverview() {
  return (
    <div className="vault-detail-grid">
      <div className="vault-detail-column">
        <figure className="vault-detail-art study-plan-overview-preview">
          <img
            src={`${process.env.PUBLIC_URL}/exploration/study-plan/screens/home-signed-in.png`}
            alt="로그인 후 학습 비서 홈 화면"
            width="2850"
            height="1602"
          />
        </figure>
        <ProjectDetailCard title="프로젝트 정보">
          <dl className="vault-state">
            <div><dt>프로젝트명</dt><dd>학습 비서</dd></div>
            <div><dt>프로젝트 유형</dt><dd>대학교 졸업과제</dd></div>
            <div><dt>개발 기간</dt><dd>{developmentPeriod}</dd></div>
          </dl>
        </ProjectDetailCard>
      </div>
      <div className="vault-detail-column">
        <ProjectDetailCard title="프로젝트 소개">
          <p>대학교 졸업 과제로 개발한 AI 기반 개인 맞춤 학습 일정 관리 웹 서비스입니다.</p>
        </ProjectDetailCard>
        <ProjectDetailCard title="개발 배경 및 목적">
          <p>학습 계획 수립과 실천의 어려움을 해결하고, 목표 설정부터 진행 상황까지 체계적으로 관리할 수 있도록 개발했습니다.</p>
        </ProjectDetailCard>
        <ProjectDetailCard title="주요 구현 기능">
          <ul className="study-plan-overview-checklist">
            {overviewFeatures.map(feature => (
              <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
            ))}
          </ul>
        </ProjectDetailCard>
      </div>
    </div>
  );
}

const aiSteps = [
  ["학습 목표 및 기간 입력", "학습 목표와 시작일, 종료일을 입력합니다."],
  ["Gemini API를 통한 일정 생성", "입력한 목표와 기간에 맞춰 날짜별 학습 일정을 추천합니다."],
  ["추천 일정 확인 및 수정", "추천 일정을 확인하고 필요한 항목을 수정하거나 삭제합니다."],
  ["일정 저장 및 캘린더 조회", "확정한 일정을 저장하고 캘린더에서 날짜별로 확인합니다."],
];

const aiFeatures = [
  "목표와 기간에 맞는 학습 일정 추천",
  "최대 10개의 세부 일정 생성",
  "추천 일정 수정 및 삭제",
  "캘린더 및 진행 상황 관리 연계",
];

function StudyPlanAi() {
  const screenshot = `${process.env.PUBLIC_URL}/exploration/study-plan/screens/ai-results.png`;

  return (
    <div className="study-plan-ai">
      <div className="study-plan-ai-grid">
        <figure className="vault-detail-card study-plan-ai-preview">
          <a href={screenshot} target="_blank" rel="noreferrer" aria-label="AI 추천 결과 원본 열기 (새 탭)">
            <img src={screenshot} width="2850" height="1602" alt="아이엘츠 목표에 맞춰 추천된 학습 일정 10개가 표시된 실제 학습 비서 화면" />
          </a>
        </figure>
        <ProjectDetailCard title="주요 동작 과정">
          <ol className="vault-work-list study-plan-ai-steps">
            {aiSteps.map(([title, description], index) => (
              <li key={title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h4>{title}</h4><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </ProjectDetailCard>
      </div>
      <ProjectDetailCard title="주요 특징">
        <ul className="study-plan-ai-features">
          {aiFeatures.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}
        </ul>
      </ProjectDetailCard>
      <section className="study-plan-ai-tech" aria-labelledby="study-plan-ai-tech-title">
        <h3 id="study-plan-ai-tech-title">사용 기술</h3>
        <ul className="study-plan-ai-stack">
          <li><span aria-hidden="true">✓</span>Google Gemini 2.5 Flash</li>
          <li><span aria-hidden="true">✓</span>Gemini API</li>
        </ul>
      </section>
    </div>
  );
}

const developmentStack = [
  "Frontend · React, JavaScript, Redux, SCSS",
  "Backend · Node.js, Express",
  "Database · MongoDB Atlas",
  "AI · Google Gemini 2.5 Flash",
];

const developmentCards = [
  ["개발 기간", [`${developmentPeriod} (약 11일)`]],
  ["프로젝트 유형", ["대학교 졸업과제"]],
  ["사용 기술 스택", developmentStack],
  ["개발 도구", ["VS Code", "Git & GitHub", "MongoDB Atlas"]],
];

function StudyPlanDevelopment() {
  return (
    <div className="study-plan-development">
      <div className="study-plan-development-cards">
        {developmentCards.map(([title, items]) => (
          <ProjectDetailCard key={title} title={title}>
            <ul className="study-plan-development-list">
              {items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
            </ul>
          </ProjectDetailCard>
        ))}
      </div>
      <img className="study-plan-development-desk" src={developmentDesk} alt="" />
    </div>
  );
}

function renderContent(object, { calm, close }) {
  if (object.id === project.guideId) {
    return <CharacterDialogue lines={project.dialogue} calm={calm} onClose={close} />;
  }

  if (object.id === "screens") return <StudyPlanScreens />;
  if (object.id === "ai") return <StudyPlanAi />;
  if (object.id === "development") return <StudyPlanDevelopment />;

  const station = stations.find(item => item.id === object.id);
  if (object.id === "overview") return <StudyPlanOverview />;

  return (
    <div className="gootppi-demo-details">
      {station.sections.map(([title, description]) => (
        <section className="gootppi-demo-card" key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
          {object.id === "github" && (
            <a className="mission-button movie-panel-link" href={repository} target="_blank" rel="noreferrer">
              GitHub 저장소 열기 ↗
            </a>
          )}
        </section>
      ))}
    </div>
  );
}

export default function StudyPlan() {
  const { state } = useLocation();
  return <ProjectRoom project={project} initialCalm={Boolean(state?.calm)} renderContent={renderContent} />;
}
