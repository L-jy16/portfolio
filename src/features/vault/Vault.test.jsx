import React from "react";
import "@testing-library/jest-dom";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../../App";

const media = (query) => ({
  matches: query === "(prefers-reduced-motion: reduce)",
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
});

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute("open"); };
});

beforeEach(() => {
  window.matchMedia = jest.fn(media);
});

function renderAt(path) {
  return render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></MemoryRouter>);
}

function openObject(label, dialogTitle = label) {
  fireEvent.click(screen.getByRole("button", { name: label }));
  return screen.getByRole("dialog", { name: dialogTitle });
}

test("the vault planet enters the control room while the other projects remain on the map", () => {
  renderAt("/");
  for (const name of ["우리동네 오타쿠", "영화 프로젝트", "유튜브 프로젝트", "뮤덕", "졸업 프로젝트"]) {
    expect(screen.getByRole("button", { name })).toBeInTheDocument();
  }
  fireEvent.click(screen.getByRole("button", { name: "금고 통합 관리 시스템" }));
  expect(screen.getByRole("heading", { name: "금고 통합 관리 시스템" })).toBeInTheDocument();
  expect(screen.getByText(/실제 기업의 시스템 및 운영 데이터와 무관합니다/)).toBeInTheDocument();
});

test("mobile selects its own map and starts flight before the landing transition", () => {
  window.matchMedia.mockImplementation(query => ({ ...media(query), matches: query === "(max-width: 600px)" }));
  const { container } = renderAt("/");
  expect(container.querySelector(".exploration--mobile")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "금고 통합 관리 시스템" }));
  fireEvent.animationEnd(container.querySelector(".exploration-rocket"));
  expect(screen.getByText("착륙 중…")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "착륙 연출 건너뛰기" }));
  expect(screen.getByRole("heading", { name: "금고 통합 관리 시스템" })).toBeInTheDocument();
});

test("monitor receives fictional messages and stops producing events when closed", () => {
  jest.useFakeTimers();
  try {
    renderAt("/projects/vault");
    const dialog = openObject("실시간 관제 모니터", "실시간 관제 (SSE)");
    fireEvent.click(within(dialog).getByRole("button", { name: "가상 이벤트 시작" }));
    act(() => jest.advanceTimersByTime(1800));
    expect(within(dialog).getByText("DEMO-02 · 가상 점검 이벤트 수신")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "상세 닫기" }));
    act(() => jest.advanceTimersByTime(900));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  } finally {
    jest.useRealTimers();
  }
});

test("demo permission switches by role, and logout removes the actions", () => {
  renderAt("/projects/vault");
  const dialog = within(openObject("사용자 인증 장치", "로그인 및 권한별 화면"));
  fireEvent.click(dialog.getByRole("button", { name: "가상 로그인" }));
  expect(dialog.queryByRole("button", { name: "가상 운영 기록 수정" })).not.toBeInTheDocument();
  fireEvent.click(dialog.getByRole("button", { name: "가상 로그아웃" }));
  fireEvent.change(dialog.getByRole("combobox"), { target: { value: "operator" } });
  fireEvent.click(dialog.getByRole("button", { name: "가상 로그인" }));
  expect(dialog.getByRole("button", { name: "가상 운영 기록 수정" })).toBeInTheDocument();
  fireEvent.click(dialog.getByRole("button", { name: "가상 로그아웃" }));
  expect(dialog.queryByRole("button", { name: "가상 운영 기록 수정" })).not.toBeInTheDocument();
});

test("archive filters the sample records and export offers both document formats", () => {
  renderAt("/projects/vault");
  const archive = within(openObject("기록 보관함", "운영 데이터 및 활동 로그"));
  fireEvent.change(archive.getByRole("combobox"), { target: { value: "DEMO-02" } });
  expect(archive.getAllByRole("row")).toHaveLength(2);
  fireEvent.click(archive.getByRole("button", { name: "상세 닫기" }));
  const exporter = within(openObject("데이터 내보내기 장치", "Excel · PDF 내보내기"));
  fireEvent.click(exporter.getByRole("button", { name: "Excel 준비" }));
  expect(exporter.getByRole("link", { name: "Excel 다운로드" })).toHaveAttribute("href", "/exploration/vault/sample-log.xlsx");
  fireEvent.click(exporter.getByRole("button", { name: "PDF 준비" }));
  expect(exporter.getByRole("link", { name: "PDF 다운로드" })).toHaveAttribute("href", "/exploration/vault/sample-log.pdf");
});

test("dialogue navigates in both directions and can be dismissed with Escape", () => {
  renderAt("/projects/vault");
  const dialog = openObject("우주비행사");
  const dialogue = within(dialog);
  expect(dialogue.getByRole("button", { name: "이전 대사" })).toBeDisabled();
  fireEvent.click(dialogue.getByRole("button", { name: "다음 대사" }));
  expect(dialogue.getByRole("button", { name: "이전 대사" })).toBeEnabled();
  fireEvent.click(dialogue.getByRole("button", { name: "이전 대사" }));
  expect(dialogue.getByRole("button", { name: "이전 대사" })).toBeDisabled();
  fireEvent(dialog, new Event("cancel", { bubbles: true, cancelable: true }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("the Gootppi planet shows awards, finalist results, and project activities", () => {
  renderAt("/");
  fireEvent.click(screen.getByRole("button", { name: "우리동네 오타쿠" }));
  expect(screen.getByRole("heading", { name: "우리동네 오타쿠" })).toBeInTheDocument();

  const panel = within(openObject("활동 및 성과(Achievements)"));
  const awards = within(panel.getByRole("list", { name: "수상 및 본선 진출" }));
  expect(awards.getAllByRole("listitem")).toHaveLength(3);
  expect(awards.getByRole("heading", { name: "이노베이션아카데미 학장상 수상" })).toBeInTheDocument();
  expect(awards.getByText("우리동네 오타쿠 프로젝트로 이노베이션아카데미 학장상을 수상했어요.")).toBeInTheDocument();
  expect(awards.getByRole("heading", { name: "AI·XR 경진대회 본선 진출" })).toBeInTheDocument();
  expect(awards.getByRole("heading", { name: "모두의 창업 본선 진출" })).toBeInTheDocument();

  const activities = within(panel.getByRole("region", { name: "주요 활동" }));
  expect(activities.getAllByRole("listitem")).toHaveLength(4);
  expect(activities.getByRole("heading", { name: "MVP 개발 및 사업화" })).toBeInTheDocument();
  expect(activities.getByText("오션비스타 선내 홍보 영상 1개월간 상영")).toBeInTheDocument();
});

test("the demo opens its player inside the project panel", () => {
  const label = "시연 영상";
  renderAt("/projects/gootppi");
  fireEvent.click(screen.getByRole("button", { name: label }));
  const panel = within(screen.getByRole("dialog", { name: "시연 영상 (MVP 데모)" }));

  expect(panel.getByRole("heading", { name: "주요 시연 기능" })).toBeInTheDocument();

  const external = panel.getByRole("link", { name: /새 탭에서 열기/ });
  const fileId = new URL(external.href).pathname.split("/")[3];
  expect(panel.getByTitle(label)).toHaveAttribute(
    "src", `https://drive.google.com/file/d/${fileId}/preview`
  );
  expect(external).toHaveAttribute("target", "_blank");
  fireEvent.click(panel.getByRole("button", { name: "상세 닫기" }));
  expect(screen.queryByTitle(label)).not.toBeInTheDocument();
});

test("the shop owner interview opens the video and its research findings", () => {
  renderAt("/projects/gootppi");
  fireEvent.click(screen.getByRole("button", { name: "인터뷰 영상" }));
  const panel = within(screen.getByRole("dialog", { name: "인터뷰 영상 (굿즈샵 점주 인터뷰)" }));
  const external = panel.getByRole("link", { name: /인터뷰 영상 새 탭에서 열기/ });
  const fileId = new URL(external.href).pathname.split("/")[3];
  expect(panel.getByTitle("인터뷰 영상")).toHaveAttribute(
    "src", `https://drive.google.com/file/d/${fileId}/preview`
  );
  expect(panel.getByText("홍대 유미상점 사장님")).toBeInTheDocument();
  expect(panel.getByText(/상품 하나당 2~3분/)).toBeInTheDocument();
});

test("the OceanVista promo immediately opens a video player with the screening details", () => {
  renderAt("/projects/gootppi");
  fireEvent.click(screen.getByRole("button", { name: "홍보 영상" }));
  const panel = within(screen.getByRole("dialog", { name: "홍보 영상 (오션비스타 상영)" }));
  const external = panel.getByRole("link", { name: /홍보 영상 새 탭에서 열기/ });
  const video = panel.queryByLabelText("홍보 영상");

  if (video) {
    expect(video.src).toBe(external.href);
    expect(video).toHaveAttribute("controls");
  } else {
    const fileId = new URL(external.href).pathname.split("/")[3];
    expect(panel.getByTitle("홍보 영상")).toHaveAttribute("src", `https://drive.google.com/file/d/${fileId}/preview`);
  }
  expect(panel.getByText("2026.10.01 ~ 2026.10.31")).toBeInTheDocument();
});

test("the landing panel shows its page preview and project sections", () => {
  renderAt("/projects/gootppi");
  fireEvent.click(screen.getByRole("button", { name: "랜딩페이지" }));
  const panel = within(screen.getByRole("dialog", { name: "랜딩페이지 (서비스 소개 페이지)" }));

  expect(panel.getByRole("img", { name: /랜딩페이지 첫 화면/ })).toBeInTheDocument();
  expect(panel.getByRole("heading", { name: "제작 목적" })).toBeInTheDocument();
  expect(panel.getByText("매장 참여 안내")).toBeInTheDocument();
  expect(panel.getByRole("link", { name: /랜딩페이지 (바로가기|코드 보기)/ })).toHaveAttribute("target", "_blank");
});

test("the Gootppi introduction describes the MVP and its service flow", () => {
  renderAt("/projects/gootppi");
  fireEvent.click(screen.getByRole("button", { name: "프로젝트 소개" }));
  const panel = within(screen.getByRole("dialog", { name: "프로젝트 소개 (우리동네 오타쿠)" }));
  const flow = within(panel.getByRole("region", { name: "서비스 이용 흐름" }));

  expect(panel.getByRole("img", { name: /MVP 앱 로그인 화면 목업/ })).toBeInTheDocument();
  expect(panel.getByText("MVP 개발 · 미출시")).toBeInTheDocument();
  expect(flow.getAllByRole("listitem").map(step => step.textContent)).toEqual(
    ["굿즈 검색", "매장 확인", "AR 길 안내", "방문 인증"]
  );
});

test("the Gootppi feature panel switches between app mockups", () => {
  renderAt("/projects/gootppi");
  fireEvent.click(screen.getByRole("button", { name: "주요 기능" }));
  const panel = within(screen.getByRole("dialog", { name: "주요 기능 (우리동네 오타쿠)" }));
  const options = within(panel.getByRole("list", { name: "우리동네 오타쿠 주요 기능" }));

  expect(panel.getByRole("img", { name: /로그인 화면 목업/ })).toBeInTheDocument();
  const features = [
    ["AI 굿즈 검색", "search"],
    ["매장 정보 확인", "store"],
    ["AR 길 안내", "ar"],
    ["방문 인증", "visit"],
    ["교환 요청", "exchange"],
  ];

  expect(options.getAllByRole("button")).toHaveLength(features.length);
  for (const [name, asset] of features) {
    const button = options.getByRole("button", { name: new RegExp(name) });
    fireEvent.click(button);
    expect(options.getByRole("button", { pressed: true })).toBe(button);
    expect(panel.getByRole("img", { name: `${name} 화면 목업` }))
      .toHaveAttribute("src", expect.stringContaining(`feature-${asset}.webp`));
  }
});

test("the Gootppi development panel shows the recorded project stack", () => {
  renderAt("/projects/gootppi");
  fireEvent.click(screen.getByRole("button", { name: "개발 환경" }));
  const panel = within(screen.getByRole("dialog", { name: "개발 환경 (우리동네 오타쿠)" }));
  const stack = within(panel.getByRole("region", { name: "주요 기술 스택" }));

  for (const name of ["Unity 6 · C#", "FastAPI", "Firebase", "AR Foundation"]) {
    expect(stack.getByText(name)).toBeInTheDocument();
  }
});

test("the movie planet opens Lee.TV and its project panels", () => {
  renderAt("/");
  fireEvent.click(screen.getByRole("button", { name: "영화 프로젝트" }));
  expect(screen.getByRole("heading", { name: "Lee.TV (영화 정보 탐색 서비스)" })).toBeInTheDocument();

  const search = within(openObject("영화 검색"));
  expect(search.getByRole("heading", { name: "제목으로 영화 찾기" })).toBeInTheDocument();
  fireEvent.click(search.getByRole("button", { name: "상세 닫기" }));

  const github = within(openObject("GitHub"));
  expect(github.getByRole("link")).toHaveAttribute("href", "https://github.com/L-jy16/movie_vue");
});

test("the Myuduck planet opens the theatre and shows the project stack", () => {
  renderAt("/");
  fireEvent.click(screen.getByRole("button", { name: "뮤덕", exact: true }));
  expect(screen.getByRole("heading", { name: "뮤덕 (Myuduck)" })).toBeInTheDocument();
  const development = within(openObject("개발 환경"));
  expect(development.getByRole("heading", { name: "PHP · MySQL" })).toBeInTheDocument();
  fireEvent.click(development.getByRole("button", { name: "상세 닫기" }));
  expect(within(openObject("GitHub")).getByRole("link")).toHaveAttribute("href", "https://github.com/L-jy16/myuduck");
});
