/** @format */

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useNavigate } from "react-router-dom";
import LandingTransition from "../components/exploration/LandingTransition";
import flightBackground from "../assets/exploration/project-flight.webp";
import previousPortfolioHome from "../assets/exploration/previous-portfolio-home.png";
import resumeArchive from "../assets/exploration/vault/archive.webp";
import contactDesk from "../assets/exploration/contact-desk.png";
import githubLogo from "../assets/exploration/youtube/github.svg";
import githubDesk from "../assets/exploration/youtube/github-desk.webp";
import rocket from "../assets/exploration/project-rocket.png";
import vaultArtwork from "../assets/exploration/vault/room-wall.webp";
import gootppiArtwork from "../assets/exploration/gootppi/lounge.webp";
import movieArtwork from "../assets/exploration/movie/cinema.webp";
import youtubeArtwork from "../assets/exploration/youtube/studio.webp";
import myuduckArtwork from "../assets/exploration/myuduck/theater.webp";
import studyplanArtwork from "../assets/exploration/study-plan/studio.webp";

const projects = [
  {
    name: "금고 통합 관리 시스템",
    route: "/projects/vault",
    artwork: vaultArtwork,
    x: 512,
    y: 185,
    width: 254,
    height: 235,
  },
  {
    name: "우리동네 오타쿠",
    route: "/projects/gootppi",
    artwork: gootppiArtwork,
    x: 1157,
    y: 192,
    width: 240,
    height: 245,
  },
  {
    name: "영화 프로젝트",
    route: "/projects/movie",
    artwork: movieArtwork,
    x: 312,
    y: 443,
    width: 216,
    height: 230,
  },
  {
    name: "유튜브 프로젝트",
    route: "/projects/youtube",
    artwork: youtubeArtwork,
    x: 1360,
    y: 448,
    width: 226,
    height: 238,
  },
  {
    name: "뮤덕",
    route: "/projects/myuduck",
    artwork: myuduckArtwork,
    x: 579,
    y: 639,
    width: 245,
    height: 226,
  },
  {
    name: "졸업 프로젝트",
    route: "/projects/study-plan",
    artwork: studyplanArtwork,
    x: 1080,
    y: 641,
    width: 234,
    height: 215,
  },
];

const places = [
  {
    name: "GitHub 인공위성",
    kind: "github",
    x: 180,
    y: 195,
    width: 167,
    height: 205,
  },
  {
    name: "소개 · 연락처",
    kind: "contact",
    x: 1529,
    y: 231,
    width: 130,
    height: 163,
  },
  { name: "이력서", kind: "resume", x: 180, y: 687, width: 197, height: 155 },
  {
    name: "숨겨진 보물",
    kind: "bonus",
    x: 1475,
    y: 694,
    width: 171,
    height: 177,
  },
];

const destinations = [...projects, ...places];
const bounds = ([x, y, width, height]) => ({ x, y, width, height });

const layouts = {
  desktop: {
    image: `${process.env.PUBLIC_URL}/exploration/map/project-map.webp`,
    width: 1672,
    height: 941,
    left: 0,
    top: 0,
    targets: destinations,
    cornerPatch: [96, 46, 152, 60],
    start: [837, 522],
    explore: [838, 421, 320, 64],
  },
  tablet: {
    image: `${process.env.PUBLIC_URL}/exploration/map/tablet-projects.webp`,
    width: 886,
    height: 926,
    left: 51,
    top: 62,
    cornerPatch: [150, 105, 150, 56],
    targets: [
      [302, 336, 242, 168],
      [714, 339, 208, 166],
      [258, 508, 202, 153],
      [746, 509, 219, 153],
      [301, 663, 225, 153],
      [696, 663, 215, 153],
      [157, 898, 127, 122],
      [651, 898, 122, 122],
      [314, 898, 131, 122],
      [839, 899, 146, 122],
    ].map(bounds),
    start: [508, 493],
    explore: [512, 250, 310, 50],
    titlePatch: [515, 205, 351, 143],
    rocketPatch: [510, 492, 84, 124],
  },
  mobile: {
    image: `${process.env.PUBLIC_URL}/exploration/map/mobile-projects.webp`,
    width: 492,
    height: 926,
    left: 995,
    top: 62,
    cornerPatch: [1067, 93, 107, 38],
    targets: [
      [1106, 309, 143, 146],
      [1367, 346, 152, 115],
      [1213, 440, 149, 115],
      [1390, 501, 150, 130],
      [1078, 565, 132, 137],
      [1276, 616, 172, 133],
      [1055, 921, 111, 89],
      [1299, 922, 112, 88],
      [1178, 921, 113, 89],
      [1420, 920, 105, 91],
    ].map(bounds),
    start: [1240, 761],
    explore: [1240, 191, 265, 44],
    titlePatch: [1243, 163, 275, 103],
    rocketPatch: [1240, 760, 66, 99],
  },
};

const projectLabels = {
  desktop: [
    null,
    null,
    [325, 488, 205, 44],
    [1344, 488, 228, 44],
    [568, 688, 211, 43],
    [1091, 687, 229, 44],
  ],
  tablet: [
    null,
    null,
    [257, 562, 202, 44],
    [749, 562, 221, 44],
    [302, 717, 222, 47],
    [695, 717, 216, 47],
  ],
  mobile: [
    null,
    null,
    [1213, 477, 151, 41],
    [1392, 546, 153, 42],
    [1077, 604, 130, 59],
    [1276, 660, 173, 41],
  ],
};

const layoutQueries = ["(max-width: 600px)", "(max-width: 1024px)"];

function subscribeToLayout(callback) {
  const queries = layoutQueries.map((query) => window.matchMedia(query));
  queries.forEach((query) => query.addEventListener("change", callback));
  return () =>
    queries.forEach((query) => query.removeEventListener("change", callback));
}

function getLayout() {
  if (window.matchMedia(layoutQueries[0]).matches) return "mobile";
  if (window.matchMedia(layoutQueries[1]).matches) return "tablet";
  return "desktop";
}

function mapPosition({ x, y, width, height }, layout) {
  return {
    left: `${((x - layout.left) / layout.width) * 100}%`,
    top: `${((y - layout.top) / layout.height) * 100}%`,
    width: `${(width / layout.width) * 100}%`,
    height: `${(height / layout.height) * 100}%`,
  };
}

function GitHubDestination({ title }) {
  return (
    <>
      <header className="exploration-github-header">
        <span className="exploration-github-badge">
          <img src={githubLogo} alt="" />
        </span>
        <div>
          <p className="exploration-log">탐사 기록 · 도착 완료</p>
          <h2 id="exploration-title">{title}</h2>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="GitHub 팝업 닫기">
            ×
          </button>
        </form>
      </header>
      <div className="exploration-github-content">
        <div className="exploration-github-art" aria-hidden="true">
          <img src={githubDesk} width="800" height="267" alt="" />
          <img
            className="exploration-github-desk-logo"
            src={githubLogo}
            alt=""
          />
        </div>
        <div className="exploration-github-copy">
          <p>
            공개 프로젝트의 소스 코드와 개발 기록을 <strong>GitHub</strong>에서
            확인할 수 있습니다.
          </p>
          <div className="exploration-github-actions">
            <a href={githubProfile} target="_blank" rel="noreferrer">
              <img src={githubLogo} alt="" />
              GitHub 열기 ↗
            </a>
            <form method="dialog">
              <button type="submit" autoFocus>
                ← 탐사 지도로
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

const contactEmail = "dlwldud0106@naver.com";
const githubProfile = "https://github.com/L-jy16";

const contactIconPaths = {
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 10 7 10-7",
  copy: "M8 8h12v12H8zM4 16V4h12",
  external: "M14 4h6v6m0-6-9 9m9 0v7H4V4h7",
  close: "m6 6 12 12M18 6 6 18",
  document: "M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h8",
};

function ContactIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={contactIconPaths[name]} />
    </svg>
  );
}

function ContactDestination() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("이메일 주소를 복사했어요.");
    } catch {
      setCopyStatus("복사할 수 없어요. 이메일 주소를 직접 선택해 주세요.");
    }
  }

  return (
    <>
      <header className="exploration-github-header">
        <span className="exploration-github-badge" aria-hidden="true">
          <ContactIcon name="mail" />
        </span>
        <div>
          <h2 id="exploration-title">연락하기</h2>
          <p>프로젝트, 협업, 기타 문의는 아래 연락처로 편하게 연락해 주세요.</p>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="연락하기 팝업 닫기" autoFocus>
            <ContactIcon name="close" />
          </button>
        </form>
      </header>
      <div className="exploration-contact-content">
        <img
          className="exploration-contact-desk"
          src={contactDesk}
          width="1254"
          height="1254"
          alt=""
        />
        <div className="exploration-contact-details">
          <ul className="exploration-contact-methods">
            <li>
              <span className="exploration-contact-label">
                <ContactIcon name="mail" /> 이메일
              </span>
              <a
                className="exploration-contact-address"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
              <button
                className="exploration-contact-action"
                type="button"
                onClick={copyEmail}
                aria-label="이메일 주소 복사"
              >
                <ContactIcon name="copy" />
              </button>
            </li>
            <li>
              <span className="exploration-contact-label">
                <img src={githubLogo} alt="" /> GitHub
              </span>
              <a
                className="exploration-contact-address"
                href={githubProfile}
                target="_blank"
                rel="noreferrer"
              >
                github.com/L-jy16
              </a>
              <a
                className="exploration-contact-action"
                href={githubProfile}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub 열기 (새 탭)"
              >
                <ContactIcon name="external" />
              </a>
            </li>
          </ul>
          <p className="exploration-contact-status" role="status">
            {copyStatus}
          </p>
        </div>
      </div>
    </>
  );
}

function ResumeDestination() {
  const pdf = `${process.env.PUBLIC_URL}/exploration/resume/jiyoung-lee-resume.pdf`;

  return (
    <>
      <header className="exploration-github-header">
        <span className="exploration-github-badge" aria-hidden="true">
          <ContactIcon name="document" />
        </span>
        <div>
          <h2 id="exploration-title">
            이력서 <span>(Resume)</span>
          </h2>
          <p>개발자로서의 경험과 성장 기록을 확인해 보세요.</p>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="이력서 팝업 닫기" autoFocus>
            <ContactIcon name="close" />
          </button>
        </form>
      </header>
      <div className="exploration-resume-content">
        <img className="exploration-resume-art" src={resumeArchive} alt="" />
        <div>
          <h3>이지영 (Jiyoung Lee)</h3>
          <p className="exploration-resume-role">Software Developer</p>
          <p>데이터를 직관적인 화면으로 구현하는 개발자</p>
          <dl className="exploration-resume-facts">
            <div>
              <dt>개발 실무 경력</dt>
              <dd>1년 6개월</dd>
            </div>
            <div>
              <dt>전공</dt>
              <dd>소프트웨어공학과</dd>
            </div>
            <div>
              <dt>주요 분야</dt>
              <dd>Web · AI · AR · Data</dd>
            </div>
          </dl>
          <div className="exploration-resume-actions">
            <a href="https://app.notion.com/p/4bc0d15467918248827c8152a553edd4" target="_blank" rel="noreferrer">
              이력서 미리보기
            </a>
            <a href={pdf} download="jiyoung-lee-resume.pdf">
              PDF 다운로드
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function PreviousPortfolioDestination() {
  return (
    <>
      <header className="exploration-github-header">
        <span className="exploration-github-badge" aria-hidden="true">
          <ContactIcon name="document" />
        </span>
        <div>
          <p className="exploration-log">SECRET ARCHIVE · 숨겨진 보물</p>
          <h2 id="exploration-title">이전 탐사 기록</h2>
          <p>지금의 우주가 만들어지기까지</p>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="이전 탐사 기록 닫기" autoFocus>
            <ContactIcon name="close" />
          </button>
        </form>
      </header>
      <div className="exploration-bonus-content">
        <figure>
          <div className="exploration-bonus-preview">
            <img src={previousPortfolioHome} width="2808" height="1594" alt="PORTFOLIO 제목, 사진 썸네일, ENTER 버튼이 있는 이전 포트폴리오 첫 화면" />
          </div>
          <figcaption>PORTFOLIO · VER. 01</figcaption>
        </figure>
        <div className="exploration-bonus-copy">
          <h3>우주 탐사 지도가 되기 전의 포트폴리오</h3>
          <p>지금의 탐사 지도를 만들기 전에 프로젝트와 개발 경험을 담았던 이전 포트폴리오입니다.</p>
          <div className="exploration-bonus-change">
            <h4>주요 변화</h4>
            <p>사진 썸네일과 ENTER로 시작 <span aria-hidden="true">→</span> 탐사 지도에서 프로젝트 공간으로 이동</p>
          </div>
          <a className="exploration-bonus-link" href="https://github.com/L-jy16/jiyoung_portfolio02" target="_blank" rel="noreferrer">
            이전 포트폴리오 탐사하기 ↗
          </a>
        </div>
      </div>
      <p className="exploration-bonus-footer">모든 탐사에는 시작점이 있습니다.</p>
    </>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [arrived, setArrived] = useState(false);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const featuredPlanet = useRef(null);
  const flight = Boolean(destination);

  useEffect(() => {
    if (!arrived) return;
    if (destination?.route) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        navigate(destination.route, { state: { calm: true } });
      }
      return;
    }
    dialog.current?.showModal();
  }, [arrived, destination, navigate]);

  function launch(place, event) {
    if (destination) return;
    trigger.current = event.currentTarget;
    if (place.artwork) {
      const artwork = new Image();
      artwork.src = place.artwork;
    }
    setDestination(place);
    setArrived(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function reset() {
    setDestination(null);
    setArrived(false);
    trigger.current?.focus();
  }

  const layoutName = useSyncExternalStore(subscribeToLayout, getLayout);
  const layout = layouts[layoutName];
  const isDesktop = layoutName === "desktop";
  const [startX, startY] = layout.start;
  const liftY = startY - (layoutName === "mobile" ? 48 : 0);
  const target = flight && layout.targets[destinations.indexOf(destination)];
  const rocketStyle = target && {
    "--start-x": `${((startX - layout.left) / layout.width) * 100}%`,
    "--start-y": `${((startY - layout.top) / layout.height) * 100}%`,
    "--lift-y": `${((liftY - layout.top) / layout.height) * 100}%`,
    "--target-x": `${((target.x - layout.left) / layout.width) * 100}%`,
    "--target-y": `${((target.y - layout.top) / layout.height) * 100}%`,
    "--angle": `${
      (Math.atan2(target.x - startX, liftY - target.y) * 180) / Math.PI
    }deg`,
  };

  return (
    <div className={`exploration exploration--${layoutName}`}>
      <h1 className="exploration-sr">우주 탐사 포트폴리오</h1>
      <div
        className={`exploration-map ${
          arrived && destination?.route ? "is-landing" : ""
        }`}
        style={arrived && destination?.route ? rocketStyle : undefined}
      >
        <img
          className="exploration-art"
          src={layout.image}
          alt=""
          width={layout.width}
          height={layout.height}
          draggable="false"
        />
        <span
          className="exploration-corner-mask"
          style={mapPosition(bounds(layout.cornerPatch), layout)}
          aria-hidden="true"
        />
        {isDesktop ? (
          <img
            className={`exploration-plate ${flight ? "is-visible" : ""}`}
            src={flightBackground}
            alt=""
          />
        ) : (
          <>
            <span
              className={`exploration-mask exploration-mask--title ${
                flight ? "is-visible" : ""
              }`}
              style={mapPosition(bounds(layout.titlePatch), layout)}
              aria-hidden="true"
            />
            <span
              className={`exploration-mask ${flight ? "is-visible" : ""}`}
              style={mapPosition(bounds(layout.rocketPatch), layout)}
              aria-hidden="true"
            />
          </>
        )}
        {flight && (
          <img
            key={layoutName}
            className={`exploration-rocket ${
              arrived ? "has-landed" : "is-flying"
            }`}
            src={rocket}
            alt=""
            style={rocketStyle}
            onAnimationEnd={() => setArrived(true)}
          />
        )}
        {projects.map((project, index) => {
          const label = projectLabels[layoutName]?.[index];
          return (
            label && (
              <span
                key={project.name}
                className="exploration-project-label"
                style={mapPosition(bounds(label), layout)}
                aria-hidden="true"
              >
                {project.name}
              </span>
            )
          );
        })}
        {destinations.map((place, index) => (
          <button
            className={`exploration-target ${
              destination === place ? "is-selected" : ""
            }`}
            key={place.name}
            ref={place === projects[0] ? featuredPlanet : undefined}
            type="button"
            aria-label={place.name}
            aria-disabled={!!destination}
            style={mapPosition(layout.targets[index], layout)}
            onClick={(event) => launch(place, event)}
          />
        ))}
        {!flight && (
          <button
            className="exploration-target"
            type="button"
            aria-label="대표 프로젝트 행성으로 이동"
            style={mapPosition(bounds(layout.explore), layout)}
            onClick={() => featuredPlanet.current?.focus()}
          />
        )}
      </div>
      {arrived && destination?.route && (
        <LandingTransition
          style={rocketStyle}
          onEnter={() =>
            navigate(destination.route, { state: { calm: false } })
          }
        />
      )}
      <p className="exploration-sr" aria-live="polite">
        {flight && !arrived ? `${destination.name}(으)로 이동 중` : ""}
      </p>
      <dialog
        className="exploration-dialog"
        ref={dialog}
        data-destination={destination?.kind}
        aria-labelledby="exploration-title"
        onClose={reset}
      >
        {destination?.kind === "github" && (
          <GitHubDestination title={destination.name} />
        )}
        {destination?.kind === "contact" && <ContactDestination />}
        {destination?.kind === "resume" && <ResumeDestination />}
        {destination?.kind === "bonus" && <PreviousPortfolioDestination />}
      </dialog>
    </div>
  );
}
