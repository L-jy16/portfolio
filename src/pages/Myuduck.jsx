import React from "react";
import { useLocation } from "react-router-dom";
import ProjectRoom, { CharacterDialogue } from "../components/exploration/ProjectRoom";
import computer from "../assets/exploration/vault/computer.webp";
import film from "../assets/exploration/gootppi/demo.webp";
import { myuduckLinks, myuduckProject } from "../features/myuduck/project";

const panelContent = {
  overview: [
    ["프로젝트 개요", myuduckProject.summary],
    ["서비스 이용 흐름", "검색 결과에서 작품·배우·공연장 상세 정보를 열고, 관심 있는 작품과 배우를 마이페이지에 모아 볼 수 있어요."],
  ],
  browse: [
    ["카테고리 검색", "전체 또는 뮤지컬·배우·공연장 카테고리를 선택해 검색할 수 있어요."],
    ["검색 결과", "결과에 이미지와 상세 페이지 링크를 표시하고, 일치하는 항목이 없으면 안내 문구를 보여줘요."],
  ],
  details: [
    ["작품과 배우", "작품과 배우의 정보를 확인하고 관심 항목을 찜할 수 있어요."],
    ["공연장", "공연장 주소와 주요 작품을 확인하고, 카카오 지도에서 위치를 살펴볼 수 있어요."],
    ["게시판", "게시글 목록에서 제목을 검색하고, 상세 페이지에서 글과 댓글을 볼 수 있어요."],
  ],
  development: [
    ["HTML · CSS · JavaScript", "검색 폼과 목록, 상세 페이지를 구성하고 화면 상호작용을 처리했어요."],
    ["PHP · MySQL", "회원과 게시글, 찜 정보를 조회하고 저장하는 데 사용했어요."],
    ["jQuery · Kakao Maps API", "입력 검증과 비동기 요청, 공연장 위치 표시에 사용했어요."],
  ],
};

const previews = {
  overview: ["index.html", "메인 화면"],
  website: ["index.html", "메인 화면"],
  browse: ["musicals.html", "뮤지컬 목록"],
  details: ["musical-detail.html", "뮤지컬 상세 정보"],
};

function MyuduckPanel({ id }) {
  const guide = myuduckProject.objects.find(object => object.id === myuduckProject.guideId);
  const [previewFile, previewLabel] = previews[id] ?? [];
  const previewUrl = previewFile && `${myuduckLinks.previewBase}/${previewFile}`;

  return (
    <div className="gootppi-demo">
      <div className="gootppi-demo-details">
        {previewUrl ? (
          <div className="gootppi-demo-screen movie-site-screen movie-site-screen--with-link">
            <iframe src={previewUrl} title={`뮤덕 원본 ${previewLabel} 미리보기`} sandbox="" />
            <a className="mission-button" href={previewUrl} target="_blank" rel="noreferrer">
              원본 화면 미리보기 새 탭에서 열기 ↗
            </a>
          </div>
        ) : (
          <figure className="gootppi-overview-preview movie-panel-art">
            <img src={id === "development" ? computer : film} alt="" />
          </figure>
        )}
        <div className="gootppi-demo-guide">
          <img src={guide.sprite} alt="" />
          <div>
            <strong>{myuduckProject.speaker}</strong>
            <p>{previewUrl ? `뮤덕 원본의 ${previewLabel}을 살펴보세요.` : myuduckProject.intro}</p>
          </div>
        </div>
      </div>
      <div className="gootppi-demo-details">
        {panelContent[id]?.map(([title, text]) => (
          <section className="gootppi-demo-card" key={title}><h3>{title}</h3><p>{text}</p></section>
        ))}
        {id === "overview" && (
          <section className="gootppi-demo-card">
            <h3>주요 구현 기능</h3>
            <ul className="movie-overview-features">
              {myuduckProject.outcomes.map(text => <li key={text}><span aria-hidden="true">✓</span>{text}</li>)}
            </ul>
          </section>
        )}
        {previewUrl && (
          <section className="gootppi-demo-card">
            <h3>화면 미리보기</h3>
            <p>원본 HTML과 예시 이미지로 화면을 표시해요. 검색 결과 조회와 찜 저장은 PHP와 데이터베이스가 연결된 환경에서 동작해요.</p>
          </section>
        )}
        {id === "github" && (
          <section className="gootppi-demo-card">
            <h3>프로젝트 저장소</h3>
            <p>화면 코드와 PHP 구현을 확인할 수 있어요.</p>
            <a className="mission-button movie-panel-link" href={myuduckLinks.github} target="_blank" rel="noreferrer">
              GitHub 소스 코드 열기 ↗
            </a>
          </section>
        )}
      </div>
    </div>
  );
}

function renderContent(object, { calm, close }) {
  if (object.id === myuduckProject.guideId) {
    return <CharacterDialogue lines={myuduckProject.dialogue} calm={calm} onClose={close} />;
  }
  return <MyuduckPanel id={object.id} />;
}

export default function Myuduck() {
  const { state } = useLocation();
  return <ProjectRoom project={myuduckProject} initialCalm={Boolean(state?.calm)} renderContent={renderContent} />;
}
