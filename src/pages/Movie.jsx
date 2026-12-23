import React from "react";
import { useLocation } from "react-router-dom";
import ProjectRoom, { CharacterDialogue } from "../components/exploration/ProjectRoom";
import computer from "../assets/exploration/vault/computer.webp";
import film from "../assets/exploration/gootppi/demo.webp";
import { movieLinks, movieProject } from "../features/movie/project";

const panelContent = {
  browse: [
    ["카테고리별 목록", "최신, 인기, 개봉 예정, 최고 평점 영화 목록을 제공해요."],
    ["구현 방식", "선택한 카테고리에 해당하는 TMDB API를 호출하고 응답 데이터를 영화 포스터 목록으로 표시했어요."],
  ],
  search: [
    ["제목으로 영화 찾기", "검색어를 입력하고 Enter를 누르거나 검색 버튼을 선택하면 관련 영화가 표시돼요."],
    ["구현 방식", "Vue의 ref로 입력값을 관리하고 Axios로 TMDB에 검색 요청을 보내 결과를 화면에 반영했어요."],
  ],
  details: [
    ["영화 상세 화면", "선택한 영화의 기본 정보와 줄거리, 키워드, 출연진을 확인할 수 있어요."],
    ["예고편 처리", "예고편이 있으면 상세 화면에서 재생하고, 예고편이 없는 경우 영화 포스터를 표시해요."],
  ],
};

const movieFeatureUrls = {
  browse: new URL("#main", movieLinks.website).href,
  search: new URL("#main", movieLinks.website).href,
  details: new URL("detail/438631#main", movieLinks.website).href,
};

function MovieSitePreview({ url, title, showLink = false }) {
  return (
    <div className={`gootppi-demo-screen movie-site-screen${showLink ? " movie-site-screen--with-link" : ""}`}>
      <iframe src={url} title={title} allowFullScreen />
      {showLink && (
        <a className="mission-button" href={url} target="_blank" rel="noreferrer">
          Lee.TV 새 탭에서 열기 ↗
        </a>
      )}
    </div>
  );
}

function MovieOverview() {
  return (
    <div className="gootppi-demo movie-overview">
      <MovieSitePreview url={movieLinks.website} title="Lee.TV 실제 메인 화면" showLink />
      <div className="gootppi-demo-details">
        <section className="gootppi-demo-card">
          <h3>프로젝트 개요</h3>
          <p>{movieProject.summary}</p>
        </section>
        <section className="gootppi-demo-card">
          <h3>개발 목적</h3>
          <ul className="movie-overview-goals">
            <li>원하는 영화 쉽게 찾기</li>
            <li>줄거리와 출연진 한눈에 보기</li>
            <li>예고편으로 영화 미리 보기</li>
          </ul>
        </section>
        <section className="gootppi-demo-card">
          <h3>주요 구현 기능</h3>
          <ul className="movie-overview-features">
            {["추천 영화 및 최신 영화 TOP 10 조회", ...movieProject.outcomes].map(feature => (
              <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function renderMovieContent(object, { calm, close }) {
  if (object.id === "astronaut") {
    return <CharacterDialogue lines={movieProject.dialogue} calm={calm} onClose={close} />;
  }

  const { id } = object;
  if (id === "overview") return <MovieOverview />;
  const guide = movieProject.objects.find(({ id }) => id === movieProject.guideId);
  const content = panelContent[id];
  const featureUrl = movieFeatureUrls[id];
  const link = featureUrl ?? movieLinks[id] ?? movieLinks.website;
  const linkLabel = id === "github" ? "GitHub 소스 코드 열기" : "Lee.TV 새 탭에서 열기";
  const preview = id === "development" ? computer : film;

  return (
    <div className="gootppi-demo movie-panel" data-feature={id}>
      <div className="gootppi-demo-details">
        {featureUrl ? (
          <MovieSitePreview url={featureUrl} title={`Lee.TV 실제 ${object.label} 화면`} />
        ) : (
          <figure className="gootppi-overview-preview movie-panel-art">
            <img src={preview} alt="" />
          </figure>
        )}
        <div className="gootppi-demo-guide">
          <img src={guide.sprite} alt="" />
          <div>
            <strong>{movieProject.speaker}</strong>
            <p>{{
              browse: "카테고리를 바꿔가며 보고 싶은 영화를 찾아보세요.",
              search: "제목을 입력해 원하는 영화를 찾아보세요.",
              details: "줄거리부터 출연진과 예고편까지 한곳에서 볼 수 있어요.",
              development: "영화 화면을 구성하고 데이터를 불러오는 데 사용한 기술이에요.",
              website: "Lee.TV에서 영화 탐색과 검색을 직접 사용해 보세요.",
              github: "GitHub에서 Vue 화면과 TMDB 연동 코드를 확인해 보세요.",
            }[id]}</p>
          </div>
        </div>
      </div>
      <div className="gootppi-demo-details">
        {content?.map(([title, description]) => (
          <section className="gootppi-demo-card" key={title}><h3>{title}</h3><p>{description}</p></section>
        ))}
        {id === "browse" && (
          <section className="gootppi-demo-card">
            <h3>탐색 메뉴</h3>
            <ul className="movie-panel-categories">
              {["최신 영화", "인기 영화", "개봉 예정", "최고 평점"].map(name => <li key={name}>{name}</li>)}
            </ul>
          </section>
        )}
        {id === "development" && (
          <section className="gootppi-demo-card">
            <h3>기술 스택과 사용 목적</h3>
            <dl>{movieProject.stack.map(([name, purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}</dl>
          </section>
        )}
        <section className="gootppi-demo-card">
          <h3>{id === "github" ? "프로젝트 저장소" : "서비스 바로가기"}</h3>
          <a className="mission-button movie-panel-link" href={link} target="_blank" rel="noreferrer">{linkLabel} ↗</a>
        </section>
      </div>
    </div>
  );
}

export default function Movie() {
  const { state } = useLocation();
  return <ProjectRoom project={movieProject} initialCalm={Boolean(state?.calm)} renderContent={renderMovieContent} />;
}
