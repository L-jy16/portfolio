import React, { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import ProjectRoom, { CharacterDialogue } from "../components/exploration/ProjectRoom";
import appPreview from "../assets/exploration/gootppi/app-preview.webp";
import landingPreview from "../assets/exploration/gootppi/landing-preview.webp";
import searchPreview from "../assets/exploration/gootppi/feature-search.webp";
import storePreview from "../assets/exploration/gootppi/feature-store.webp";
import arPreview from "../assets/exploration/gootppi/feature-ar.webp";
import visitPreview from "../assets/exploration/gootppi/feature-visit.webp";
import exchangePreview from "../assets/exploration/gootppi/feature-exchange.webp";
import { gootppiAchievements, gootppiActivities, gootppiMedia, gootppiProject, gootppiStack } from "../features/gootppi/project";

const features = [
  ["AI 이미지 검색", "굿즈 사진으로 관련 상품과 판매 매장 정보를 탐색해요."],
  ["텍스트 검색", "검색어로 원하는 굿즈와 관련 정보를 조회해요."],
  ["매장 위치 안내", "굿즈를 판매하는 매장의 위치를 지도에서 확인해요."],
  ["AR 길 안내", "증강현실을 활용해 실제 공간에서 매장까지 길을 안내해요."],
  ["방문 인증", "매장 방문을 기록해 굿즈 탐색에서 오프라인 방문으로 이어져요."],
];

const guide = gootppiProject.objects.find(object => object.id === gootppiProject.guideId);
const shoppingBag = gootppiProject.objects.find(object => object.id === "overview").sprite;

function drivePreviewUrl(url) {
  const match = /^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)(?:[/?#]|$)/.exec(url || "");
  return match ? `https://drive.google.com/file/d/${match[1]}/preview` : null;
}

function VideoPlayer({ object, url }) {
  const preview = drivePreviewUrl(url);
  if (preview) {
    return <iframe className="mission-media-player" src={preview} title={object.label} allowFullScreen />;
  }
  if (/^(?:https?:\/\/|\/(?!\/))[^?#]+\.(mp4|m4v|webm|ogv)(?:[?#]|$)/i.test(url || "")) {
    return <video className="mission-media-player" src={url} controls playsInline preload="metadata" aria-label={object.label} />;
  }
  return <img className="mission-media-art" src={object.sprite} alt="" />;
}

const promoScreening = [
  ["상영 장소", "오션비스타 (OceanVista)"],
  ["상영 기간", "2026.10.01 ~ 2026.10.31"],
  ["상영 형태", "선내 공용 스크린"],
];

const promoHighlights = [
  ["서비스 콘셉트", "굿즈를 더 쉽고 편하게 탐색하는 경험."],
  ["핵심 기능", "이미지·텍스트 검색, 매장 위치, AR 길 안내, 방문 인증."],
  ["기대 효과", "온라인 굿즈 탐색에서 오프라인 매장 방문으로 연결."],
];

function VideoInfoCard({ title, columns = false, children }) {
  return (
    <section className={`gootppi-demo-card ${columns ? "gootppi-demo-card--columns" : ""}`} aria-label={title}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function VideoFacts({ items }) {
  return <dl>{items.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>;
}

function DemoDetails() {
  return (
    <>
      <VideoInfoCard title="시연 영상 소개">
        <p>우리동네 오타쿠의 <strong>핵심 기능과 이용 흐름</strong>을 담은 MVP 데모예요. 검색으로 굿즈를 찾고, 매장 위치를 확인해 AR 길 안내와 방문 인증으로 이어지는 과정을 보여줘요.</p>
      </VideoInfoCard>
      <VideoInfoCard title="주요 시연 기능"><VideoFacts items={features} /></VideoInfoCard>
    </>
  );
}

function PromoDetails() {
  return (
    <>
      <VideoInfoCard title="홍보 영상 소개">
        <p>우리동네 오타쿠의 서비스 콘셉트와 주요 기능을 소개하는 영상이에요. 크루즈선 <strong>오션비스타에서 한 달간 상영</strong>됐어요.</p>
      </VideoInfoCard>
      <VideoInfoCard title="상영 정보" columns><VideoFacts items={promoScreening} /></VideoInfoCard>
      <VideoInfoCard title="영상 주요 내용" columns><VideoFacts items={promoHighlights} /></VideoInfoCard>
    </>
  );
}

const interviewTopics = [
  ["공식 상품 이미지 검색 · 0:28", "SNS에 올릴 공식 이미지를 찾는 데 상품 하나당 2~3분 정도 걸렸고, 못 찾으면 직접 스캔하거나 게시를 생략했어요."],
  ["매장 내 굿즈 교환 · 1:15", "교환 공간에는 긍정적이었지만, 상품을 맡기는 방식은 매칭이나 회수가 지연되면 매장에 부담이 된다고 했어요."],
  ["매장 홍보와 재고 · 2:33", "계절에 따라 방문객과 매출 차이가 컸어요. 밖에서 잘 보이지 않는 3층 매장은 전광판과 SNS 이벤트로 알렸고, 남은 재고는 랜덤 박스나 할인 판매로 소진했어요."],
];

function InterviewDetails() {
  return (
    <>
      <VideoInfoCard title="인터뷰 영상 소개">
        <p><strong>홍대 유미상점 사장님</strong>에게 굿즈샵을 연 계기와 실제 운영 경험을 들은 현장 인터뷰예요.</p>
      </VideoInfoCard>
      <VideoInfoCard title="인터뷰 목적">
        <ul className="gootppi-interview-goals">
          <li>매장에서 상품 정보를 찾아 SNS에 소개하는 과정 파악</li>
          <li>현장 굿즈 교환 공간의 가능성과 운영 부담 확인</li>
          <li>매장을 알리고 재고를 관리하는 방식 이해</li>
        </ul>
      </VideoInfoCard>
      <VideoInfoCard title="주요 인터뷰 내용" columns><VideoFacts items={interviewTopics} /></VideoInfoCard>
    </>
  );
}

function FeaturedPanel({ media, action, guideLine, children }) {
  return (
    <div className="gootppi-demo">
      <div className="gootppi-demo-view">
        <div className="gootppi-demo-screen">{media}</div>
        {action}
        <div className="gootppi-demo-guide">
          <img src={guide.sprite} alt="" />
          <div><strong>{gootppiProject.speaker}</strong><p>{guideLine}</p></div>
        </div>
      </div>
      <div className="gootppi-demo-details">{children}</div>
    </div>
  );
}

function FeaturedVideoPanel({ object, guideLine, children }) {
  const url = gootppiMedia[object.id];
  return (
    <FeaturedPanel
      media={<VideoPlayer object={object} url={url} />}
      action={<a className="gootppi-demo-external" href={url} target="_blank" rel="noreferrer">{object.label} 새 탭에서 열기 ↗</a>}
      guideLine={guideLine}
    >
      {children}
    </FeaturedPanel>
  );
}

const landingSections = [
  ["서비스 소개", "굿즈를 찾고 매장 방문으로 이어지는 서비스 개요."],
  ["주요 기능", "AI 검색, 매장 위치 안내, AR 길 안내, 방문 인증."],
  ["영상 콘텐츠", "홍보 영상과 굿즈샵 점주 인터뷰."],
  ["매장 참여 안내", "굿즈샵 파트너 참여 방법."],
];

function LandingPanel() {
  const landingUrl = gootppiMedia.landing;
  const action = landingUrl ? (
    <a className="gootppi-landing-action" href={landingUrl} target="_blank" rel="noreferrer">랜딩페이지 바로가기 ↗</a>
  ) : (
    <div className="gootppi-landing-fallback">
      <p>공개 주소 준비 중</p>
      <a className="gootppi-landing-action" href="https://github.com/L-jy16/dongnechingudeul-landing-page" target="_blank" rel="noreferrer">랜딩페이지 코드 보기 ↗</a>
    </div>
  );

  return (
    <FeaturedPanel
      media={<img className="gootppi-landing-preview" src={landingPreview} alt="밤거리와 굿삐 캐릭터가 있는 우리동네 오타쿠 랜딩페이지 첫 화면" />}
      action={action}
      guideLine="우리동네 오타쿠가 처음이라면, 이 페이지에서 서비스가 무엇인지와 어떻게 이용하는지 확인할 수 있어요."
    >
      <VideoInfoCard title="랜딩페이지 소개">
        <p>우리동네 오타쿠의 <strong>서비스 콘셉트와 주요 기능</strong>을 소개하는 페이지예요. 굿즈를 찾는 팬과 오프라인 매장이 어떻게 연결되는지 보여줘요.</p>
      </VideoInfoCard>
      <VideoInfoCard title="제작 목적">
        <ul className="gootppi-interview-goals">
          <li>서비스의 핵심 가치와 이용 방법 소개</li>
          <li>대회·발표 등에서 프로젝트를 소개할 자료 마련</li>
          <li>팬과 굿즈샵에 이용·참여 방법 안내</li>
        </ul>
      </VideoInfoCard>
      <VideoInfoCard title="주요 구성"><VideoFacts items={landingSections} /></VideoInfoCard>
    </FeaturedPanel>
  );
}

const projectBackground = [
  "원하는 굿즈를 어디에서 판매하는지, 재고가 있는지 확인하기 어려웠어요.",
  "매장 위치와 방문 동선을 따로 확인해야 했어요.",
];

const projectGoals = [
  "AI 이미지·텍스트 검색으로 원하는 굿즈를 쉽게 찾을 수 있게 하기",
  "지도와 AR 길 안내로 오프라인 매장 방문 돕기",
  "방문 인증으로 굿즈 탐색을 실제 방문 경험까지 연결하기",
];

const serviceFlow = ["굿즈 검색", "매장 확인", "AR 길 안내", "방문 인증"];

function OverviewPanel() {
  return (
    <div className="gootppi-demo">
      <div className="gootppi-demo-view">
        <div className="gootppi-overview-preview">
          <span className="gootppi-overview-stars" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></span>
          <div className="gootppi-overview-device">
            <img className="gootppi-overview-phone" src={appPreview} alt="우리동네 오타쿠 MVP 앱 로그인 화면 목업" />
          </div>
          <div className="gootppi-overview-guide">
            <div className="gootppi-overview-bubble">
              <strong><span aria-hidden="true">★</span> {gootppiProject.speaker}</strong>
              <p>좋아하는 굿즈를 검색하고, 판매 매장까지 찾아갈 수 있는 서비스예요! <span aria-hidden="true">♥</span></p>
            </div>
            <div className="gootppi-overview-character" aria-hidden="true">
              <img className="gootppi-overview-bag" src={shoppingBag} alt="" />
              <img className="gootppi-overview-mascot" src={guide.sprite} alt="" />
            </div>
          </div>
        </div>
        <VideoInfoCard title="프로젝트 정보" columns>
          <VideoFacts items={[
            ["프로젝트 상태", "MVP 개발 · 미출시"],
            gootppiProject.facts[0],
            gootppiProject.facts[1],
          ]} />
        </VideoInfoCard>
      </div>
      <div className="gootppi-demo-details">
        <VideoInfoCard title="프로젝트 한 줄 소개"><p>{gootppiProject.summary}</p></VideoInfoCard>
        <VideoInfoCard title="개발 배경">
          <ul className="gootppi-interview-goals">{projectBackground.map(problem => <li key={problem}>{problem}</li>)}</ul>
        </VideoInfoCard>
        <VideoInfoCard title="프로젝트 목표">
          <ul className="gootppi-interview-goals">{projectGoals.map(goal => <li key={goal}>{goal}</li>)}</ul>
        </VideoInfoCard>
        <VideoInfoCard title="서비스 이용 흐름">
          <ol className="gootppi-overview-flow">{serviceFlow.map(step => <li key={step}>{step}</li>)}</ol>
        </VideoInfoCard>
      </div>
    </div>
  );
}

const appFeatures = [
  ["AI 굿즈 검색", "굿즈 사진이나 검색어로 상품 정보를 찾아요.", searchPreview],
  ["매장 정보 확인", "검색한 굿즈를 판매하는 매장의 위치를 지도에서 확인해요.", storePreview],
  ["AR 길 안내", "거리 위에 표시되는 AR 화살표를 따라 매장까지 찾아가요.", arPreview],
  ["방문 인증", "매장에서 굿즈 사진을 찍어 방문 인증 이벤트에 참여해요.", visitPreview],
  ["교환 요청", "서로의 굿즈를 비교하고, 장소와 시간을 정해 교환을 요청해요.", exchangePreview],
];

function FeaturesPanel() {
  const [selected, setSelected] = useState(null);
  const preview = useRef(null);

  function selectFeature(feature) {
    setSelected(feature);
    if (window.matchMedia?.("(max-width: 740px)").matches) {
      preview.current?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <div className="gootppi-demo gootppi-features">
      <div ref={preview} className="gootppi-overview-preview gootppi-features-scene">
        <span className="gootppi-overview-stars" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></span>
        <div className="gootppi-overview-device">
          <img className="gootppi-overview-phone" src={selected?.[2] ?? appPreview}
            alt={selected ? `${selected[0]} 화면 목업` : "우리동네 오타쿠 앱 로그인 화면 목업"} />
        </div>
        <img className="gootppi-features-guide" src={guide.sprite} alt="" />
        <p className="gootppi-features-caption" aria-live="polite">
          {selected ? <><strong>{selected[0]}</strong> 화면이에요!</> : <>기능을 선택하면 굿삐가 <strong>앱 화면</strong>을 보여줄게요!</>}
        </p>
      </div>
      <ol className="gootppi-features-list" aria-label="우리동네 오타쿠 주요 기능">
        {appFeatures.map((feature, index) => {
          const [name, description] = feature;
          return (
            <li key={name}>
              <button type="button" className="gootppi-feature-button" aria-pressed={selected === feature}
                onClick={() => selectFeature(feature)}>
                <span className="gootppi-feature-icon" aria-hidden="true">{name === "교환 요청" && "⇄"}</span>
                <span>
                  <span className="gootppi-feature-title"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{name}</span>
                  <span className="gootppi-feature-description">{description}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function DevelopmentPanel() {
  const details = [
    ["개발 형태", "MVP"],
    gootppiProject.facts[0],
    ["프로젝트 유형", gootppiProject.type],
    ["플랫폼", "모바일 앱"],
  ];

  return (
    <div className="gootppi-demo gootppi-development">
      <div className="gootppi-demo-details">
        <div className="gootppi-overview-preview gootppi-development-art" aria-hidden="true">
          <span className="gootppi-overview-stars" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></span>
          <span className="gootppi-development-bubble">{"</>"}</span>
          <span className="gootppi-development-bubble">⚙</span>
          <img src={guide.sprite} alt="" />
        </div>
        <VideoInfoCard title="프로젝트 정보"><VideoFacts items={details} /></VideoInfoCard>
      </div>
      <div className="gootppi-demo-details gootppi-development-details">
        <VideoInfoCard title="개발 환경 개요">
          <p>AI로 굿즈를 찾고 AR로 오프라인 매장까지 안내하는 모바일 앱 MVP예요.</p>
        </VideoInfoCard>
        <VideoInfoCard title="주요 기술 스택">
          <dl className="gootppi-development-stack">
            {gootppiStack.map(({ area, tools, detail }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd><strong>{tools.join(" · ")}</strong>{detail && <span>{detail}</span>}</dd>
              </div>
            ))}
          </dl>
        </VideoInfoCard>
        <VideoInfoCard title="앱 이용 흐름">
          <ol className="gootppi-overview-flow gootppi-development-flow">
            {serviceFlow.map(step => (
              <li key={step}><span className="gootppi-feature-icon" aria-hidden="true" />{step}</li>
            ))}
          </ol>
        </VideoInfoCard>
      </div>
    </div>
  );
}

function AchievementsPanel({ trophy }) {
  return (
    <div className="gootppi-demo gootppi-achievements">
      <div className="gootppi-overview-preview gootppi-achievements-art">
        <span className="gootppi-overview-stars" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></span>
        <p className="gootppi-achievements-bubble">우리동네 오타쿠의 <strong>도전과 성과</strong>를 소개할게요!</p>
        <div className="gootppi-achievements-stage" aria-hidden="true">
          <div className="gootppi-achievements-podium">★ ★ ★</div>
          <img className="gootppi-achievements-guide" src={guide.sprite} alt="" />
          <img className="gootppi-achievements-trophy" src={trophy} alt="" />
        </div>
      </div>
      <div className="gootppi-demo-details">
        <ul className="gootppi-achievement-list" aria-label="수상 및 본선 진출">
          {gootppiAchievements.map(({ category, title, image, description }) => (
            <li key={title} data-awarded={category === "수상"}>
              <div className="gootppi-achievement-icon"><img src={image} alt="" /></div>
              <div className="gootppi-achievement-summary">
                <span className="gootppi-achievement-category">{category}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
        <VideoInfoCard title="주요 활동">
          <ul className="gootppi-achievement-activities">
            {gootppiActivities.map(({ title, image, description }) => (
              <li key={title}>
                <img src={image} alt="" />
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </VideoInfoCard>
      </div>
    </div>
  );
}

function renderContent(object, { calm, close }) {
  switch (object.id) {
    case "demo":
      return (
        <FeaturedVideoPanel object={object}
          guideLine="굿즈를 찾는 순간부터 매장 방문을 인증하기까지, 실제 이용 흐름을 시연 영상에서 확인해 보세요.">
          <DemoDetails />
        </FeaturedVideoPanel>
      );
    case "promo":
      return (
        <FeaturedVideoPanel object={object}
          guideLine="오션비스타 선내에서 한 달간 상영된 홍보 영상이에요. 우리동네 오타쿠가 어떤 서비스인지 살펴보세요!">
          <PromoDetails />
        </FeaturedVideoPanel>
      );
    case "interview":
      return (
        <FeaturedVideoPanel object={object}
          guideLine="공식 상품 사진을 찾는 과정과 매장을 알리는 데 겪은 어려움은 굿즈 탐색과 오프라인 방문을 연결하는 서비스 배경을 이해하는 데 도움이 돼요.">
          <InterviewDetails />
        </FeaturedVideoPanel>
      );
    case "landing":
      return <LandingPanel />;
    case "overview":
      return <OverviewPanel />;
    case "features":
      return <FeaturesPanel />;
    case "dev":
      return <DevelopmentPanel />;
    case "award":
      return <AchievementsPanel trophy={object.sprite} />;
    case "astronaut":
      return <CharacterDialogue lines={gootppiProject.dialogue} calm={calm} onClose={close} />;
    default:
      return null;
  }
}

export default function Gootppi() {
  const { state } = useLocation();
  return <ProjectRoom project={gootppiProject} initialCalm={Boolean(state?.calm)} renderContent={renderContent} />;
}
