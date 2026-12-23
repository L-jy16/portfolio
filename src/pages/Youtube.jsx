import React from "react";
import { useLocation } from "react-router-dom";
import ProjectRoom, { CharacterDialogue } from "../components/exploration/ProjectRoom";
import cat from "../assets/exploration/vault/cat.webp";
import retrospectiveDesk from "../assets/exploration/youtube/retrospective-desk.webp";
import developmentDesk from "../assets/exploration/youtube/development-desk.webp";
import reactLogo from "../assets/exploration/youtube/react.svg";
import javascriptLogo from "../assets/exploration/youtube/javascript.svg";
import sassLogo from "../assets/exploration/youtube/sass.svg";
import youtubeLogo from "../assets/exploration/youtube/youtube.svg";
import githubLogo from "../assets/exploration/youtube/github.svg";
import githubBooks from "../assets/exploration/youtube/github-books.webp";
import githubFilm from "../assets/exploration/youtube/github-film.webp";
import githubDesk from "../assets/exploration/youtube/github-desk.webp";
import film from "../assets/exploration/gootppi/demo.webp";
import { youtubeLinks, youtubeProject } from "../features/youtube/project";

const panels = {
  overview: [
    ["프로젝트 개요", youtubeProject.summary],
    ["영상과 채널 탐색", "오늘의 추천 애니메이션을 확인하고, 메인 화면에서 리뷰 유튜버를 골라 채널 페이지로 이동할 수 있어요."],
    ["검색과 영상 상세", "검색어로 영상을 찾고, 상세 페이지에서 플레이어와 영상 정보, 댓글을 확인할 수 있어요."],
  ],
};

function StudioMonitor() {
  return (
    <div className="youtube-studio-monitor" aria-hidden="true">
      <div className="youtube-studio-player">
        <div className="youtube-studio-poster">
          <span>✦</span>
          <img src={film} alt="" />
          <span>✧</span>
        </div>
        <div className="youtube-studio-controls">
          <span>▶</span><span>◖))</span><i /><span>⚙</span><span>⛶</span>
        </div>
      </div>
      <div className="youtube-studio-queue">
        {["✦", "▶", "☾"].map(symbol => (
          <div key={symbol}><span>{symbol}</span><i /></div>
        ))}
      </div>
    </div>
  );
}

const panelArt = {
  overview: youtubeProject.artwork,
};

const guideCopy = {
  overview: "추천 영상에서 시작하거나 리뷰 채널을 골라 둘러보세요.",
};

const screenFeatures = [
  ["home", "메인 화면", "오늘의 추천 애니를 둘러보고, 리뷰 유튜버를 선택해 채널별 영상을 확인할 수 있어요."],
  ["search", "검색 기능", "작품 제목이나 채널명을 입력해 관련 영상을 찾고, ‘더 보기’로 결과를 이어서 볼 수 있어요."],
  ["video", "영상 상세", "영상을 재생하면서 설명과 댓글을 확인하고, 채널 링크로 다른 영상도 찾아볼 수 있어요."],
];

function YoutubeScreens() {
  return (
    <div className="gootppi-demo youtube-screens">
      <div className="gootppi-demo-screen movie-site-screen movie-site-screen--with-link">
        <iframe src={youtubeLinks.website} title="Animation Youtube 실제 서비스" loading="lazy" allowFullScreen />
        <a className="mission-button" href={youtubeLinks.website} target="_blank" rel="noreferrer">
          실제 사이트 새 탭에서 열기 ↗
        </a>
      </div>
      <div className="gootppi-demo-details">
        {screenFeatures.map(([icon, title, description]) => (
          <section className="gootppi-demo-card youtube-screen-feature" key={title}>
            <span className="youtube-feature-icon" data-icon={icon} aria-hidden="true" />
            <div><h3>{title}</h3><p>{description}</p></div>
          </section>
        ))}
      </div>
    </div>
  );
}

const developmentStack = [
  ["React", reactLogo, "컴포넌트 기반으로 메인·검색·영상 상세 화면 구성"],
  ["JavaScript", javascriptLogo, "검색어와 사용자 이벤트 처리, API 응답 가공"],
  ["SCSS", sassLogo, "공통 스타일 및 화면 크기에 따른 레이아웃 구성"],
  ["YouTube API", youtubeLogo, "영상 검색과 채널·영상·댓글 정보 조회"],
];

const developmentTools = [
  ["코드 편집기", "저장소에서 확인 불가", "M4 4h16v12H4z M2 20h20 M8 20l1-4m7 4-1-4"],
  ["버전 관리", "Git / GitHub", "M6 5v14m0-3c0-5 12-3 12-9 M6 2v3m-2 0h4m8 0h4m-2-2v4"],
  ["패키지 관리", "npm", "m12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5"],
  ["로컬 개발 환경", "Node.js", "M4 5h16v14H4z m8 4 3 3-3 3 m5 0h4"],
];

function YoutubeDevelopment() {
  return (
    <div className="gootppi-demo youtube-development">
      <div className="gootppi-demo-details">
        <section className="gootppi-demo-card">
          <h3>기술 스택</h3>
          <ul className="youtube-stack-tiles">
            {developmentStack.map(([name, logo]) => (
              <li key={name}><img src={logo} alt="" /><span>{name}</span></li>
            ))}
          </ul>
        </section>
        <section className="gootppi-demo-card">
          <h3>사용 목적</h3>
          <dl className="youtube-stack-purpose">
            {developmentStack.map(([name, , purpose]) => (
              <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>
            ))}
          </dl>
        </section>
      </div>
      <div className="gootppi-demo-details">
        <section className="gootppi-demo-card">
          <h3>개발 환경</h3>
          <dl className="youtube-development-tools">
            {developmentTools.map(([name, tool, icon]) => (
              <div key={name}>
                <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>{name}</dt>
                <dd>{tool}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="youtube-development-art" aria-hidden="true">
          <img src={cat} alt="" />
          <img src={developmentDesk} alt="" />
        </div>
      </div>
    </div>
  );
}

const retrospectiveNotes = [
  ["개발 경험", "React로 화면을 구성하고 YouTube API로 영상 검색과 ‘더 보기’를 구현했어요.", "M3 4h18v12H3z M2 20h20 M8 20l1-4m7 4-1-4 M10 8l-2 2 2 2m4-4 2 2-2 2"],
  ["어려웠던 점", "검색어가 바뀌면 이전 결과를 비우고, ‘더 보기’에서는 새 결과를 기존 목록 뒤에 붙이는 흐름을 다뤘어요.", "M10.3 4.3 2.6 18a1.4 1.4 0 0 0 1.2 2h16.4a1.4 1.4 0 0 0 1.2-2L13.7 4.3a2 2 0 0 0-3.4 0z M12 9v4m0 3v.1"],
  ["배운 점", "API 응답에서 영상 목록과 다음 페이지 토큰을 꺼내 각각 화면 상태에 반영하는 방법을 익혔어요.", "M9 18v-2c0-2-3-2.8-3-6a6 6 0 1 1 12 0c0 3.2-3 4-3 6v2z M10 21h4 M12 1v1 M2.5 9h1m17 0h1"],
  ["개선 방향", "로딩, 결과 없음, 요청 실패를 화면에서 각각 구분해 안내하도록 개선할 수 있어요.", "M20 10a8 8 0 1 1-6-6m3 8a5 5 0 1 1-5-5m0 5 7-7m-1-2v3h3"],
];

function YoutubeRetrospective() {
  return (
    <div className="youtube-retrospective">
      <div className="youtube-retrospective-cards">
        {retrospectiveNotes.map(([title, description, icon]) => (
          <section className="gootppi-demo-card" key={title}>
            <h3>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
              {title}
            </h3>
            <p><span aria-hidden="true">✓</span>{description}</p>
          </section>
        ))}
      </div>
      <div className="youtube-retrospective-art" aria-hidden="true">
        <img className="youtube-retrospective-desk" src={retrospectiveDesk} alt="" />
        <img className="youtube-retrospective-cat" src={cat} alt="" />
      </div>
    </div>
  );
}

const githubDetails = [
  ["저장소명", "youtube-project", "M3 4h18v16H3z M7 4v16m3-5h7"],
  ["기본 브랜치", "main", "M6 6v12m0-3c0-5 12-3 12-9 M4 4h4v4H4z M16 2h4v4h-4z M4 16h4v4H4z"],
  ["사용 언어", "JavaScript (React)", "m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18"],
  ["최근 커밋", "2024.02.07", "M3 5h18v16H3z M3 10h18M7 3v4m10-4v4m-9 7h2m4 0h2m-8 3h2"],
];

function YoutubeGithub() {
  return (
    <div className="youtube-github">
      <div className="gootppi-demo youtube-github-cards">
        <section className="gootppi-demo-card youtube-github-source">
          <div>
            <img src={githubLogo} alt="" />
            <div>
              <h3>소스 코드</h3>
              <p>유튜브 프로젝트의 검색, 채널 목록, 영상 상세 화면을 구현한 소스 코드를 GitHub에서 확인할 수 있어요.</p>
            </div>
          </div>
          <a className="mission-button" href={youtubeLinks.github} target="_blank" rel="noreferrer">
            <img src={githubLogo} alt="" />
            GitHub 저장소 바로가기 <span aria-hidden="true">↗</span>
          </a>
        </section>
        <section className="gootppi-demo-card">
          <h3>저장소 정보</h3>
          <dl className="youtube-github-details">
            {githubDetails.map(([label, value, icon]) => (
              <div key={label}>
                <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <div className="youtube-github-decoration" aria-hidden="true">
        <img className="youtube-github-side-art" src={githubBooks} alt="" />
        <div className="youtube-github-art">
          <img className="youtube-github-desk" src={githubDesk} alt="" />
          <img className="youtube-github-laptop-logo" src={githubLogo} alt="" />
          <img className="youtube-github-cat" src={cat} alt="" />
        </div>
        <img className="youtube-github-side-art" src={githubFilm} alt="" />
      </div>
    </div>
  );
}

function YoutubePanel({ id }) {
  const guide = youtubeProject.objects.find(object => object.id === youtubeProject.guideId);

  return (
    <div className="gootppi-demo youtube-panel">
      <div className="gootppi-demo-details">
        <figure className={`gootppi-overview-preview movie-panel-art${id === "overview" ? " youtube-panel-studio" : ""}`}>
          <img src={panelArt[id]} alt="" />
        </figure>
        <div className="gootppi-demo-guide">
          <img src={guide.sprite} alt="" />
          <div>
            <strong>{youtubeProject.speaker}</strong>
            <p>{guideCopy[id]}</p>
          </div>
        </div>
      </div>
      <div className="gootppi-demo-details">
        {panels[id].map(([title, description]) => (
          <section className="gootppi-demo-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </section>
        ))}
        {id === "overview" && (
          <section className="gootppi-demo-card">
            <h3>프로젝트 정보</h3>
            <dl>
              {youtubeProject.facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}

function renderContent(object, { calm, close }) {
  if (object.id === youtubeProject.guideId) {
    return <CharacterDialogue lines={youtubeProject.dialogue} calm={calm} onClose={close} />;
  }
  if (object.id === "screens") return <YoutubeScreens />;
  if (object.id === "development") return <YoutubeDevelopment />;
  if (object.id === "retrospective") return <YoutubeRetrospective />;
  if (object.id === "github") return <YoutubeGithub />;
  return <YoutubePanel id={object.id} />;
}

export default function Youtube() {
  const { state } = useLocation();
  return <ProjectRoom project={youtubeProject} initialCalm={Boolean(state?.calm)}
    stageContent={<StudioMonitor />} renderContent={renderContent} />;
}
