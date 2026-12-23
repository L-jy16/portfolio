import React, { useState } from "react";
import gootppi from "../../assets/exploration/vault/astronaut.webp";

const groups = [
  {
    title: "메인 화면",
    description: "홈 화면에서 학습 목표, 캘린더, 진행 상황, 마이페이지로 이동할 수 있어요.",
    screens: [["home", "로그인 전 홈"], ["home-signed-in", "로그인 후 홈"]],
  },
  {
    title: "회원 관리",
    description: "회원가입과 로그인 화면을 제공하고, 마이페이지에서 프로필을 수정하거나 회원 탈퇴를 할 수 있어요.",
    screens: [["login", "로그인"], ["sign-up", "회원가입"], ["profile", "마이페이지"],
      ["edit-profile", "회원 정보 수정"], ["delete-account", "회원 탈퇴 확인"]],
  },
  {
    title: "학습 목표",
    description: "학습 목표와 기간을 정하고 날짜별 세부 일정을 최대 10개까지 등록할 수 있어요.",
    screens: [["goal", "학습 목표와 일정 등록"]],
  },
  {
    title: "AI 일정 추천",
    description: "목표와 기간을 입력하면 Gemini가 날짜별 학습 일정을 제안해요. 추천 목록을 검토한 뒤 저장할 수 있어요.",
    screens: [["ai-loading", "추천 일정 생성 중"], ["ai-results", "AI 추천 결과"]],
  },
  {
    title: "캘린더",
    description: "달력에서 날짜를 선택하면 그날의 학습 일정과 완료 여부를 확인할 수 있어요.",
    screens: [["calendar", "선택한 날짜의 일정"]],
  },
  {
    title: "진행 상황",
    description: "목표별 진행률을 확인하고, 목표 카드를 선택해 완료한 일정을 체크하고 저장할 수 있어요.",
    screens: [["progress", "목표별 진행률"], ["progress-selected", "목표 선택 후 일정 목록"],
      ["progress-checked", "일정 완료 알림"], ["progress-saved", "완료 상태 저장 후"]],
  },
];

export default function StudyPlanScreens() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);
  const { title, description, screens } = groups[groupIndex];
  const [file, caption] = screens[screenIndex];
  const image = `${process.env.PUBLIC_URL}/exploration/study-plan/screens/${file}.png`;

  return (
    <div className="study-plan-screens">
      <aside className="gootppi-demo-details">
        <nav className="study-plan-screen-menu" aria-label="학습 비서 기능">
          {groups.map((group, index) => (
            <button
              key={group.title}
              type="button"
              aria-pressed={groupIndex === index}
              onClick={() => {
                setGroupIndex(index);
                setScreenIndex(0);
              }}
            >
              {group.title}
            </button>
          ))}
        </nav>
        <div className="gootppi-demo-guide">
          <img src={gootppi} alt="" />
          <div>
            <strong>굿삐 (Guppy)</strong>
            <p>기능을 선택하면 실제 학습 비서 화면을 볼 수 있어요.</p>
          </div>
        </div>
      </aside>
      <section className="gootppi-demo-card study-plan-screen-panel" aria-label={title}>
        <h3>{title}</h3>
        <p>{description}</p>
        <figure>
          <a href={image} target="_blank" rel="noreferrer" aria-label={`${caption} 원본 이미지 열기 (새 탭)`}>
            <img src={image} alt={caption} width="2850" height="1602" />
          </a>
          <figcaption aria-live="polite">{caption}</figcaption>
        </figure>
        {screens.length > 1 && (
          <div className="study-plan-screen-picker" role="group" aria-label="기능별 스크린샷">
            {screens.map(([key, label], index) => (
              <button key={key} type="button" aria-pressed={screenIndex === index} onClick={() => setScreenIndex(index)}>
                {label}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
