import React, { useEffect, useReducer, useState } from "react";
import records from "./sampleRecords.json";

const eventSequence = [
  { unit: "DEMO-01", status: "준비", message: "상태 수신" },
  { unit: "DEMO-02", status: "점검 요청", message: "가상 점검 이벤트 수신" },
  { unit: "DEMO-02", status: "준비", message: "가상 점검 종료" },
];

export function MonitoringSimulation({ render }) {
  const [running, setRunning] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!running) return undefined;

    const source = new EventTarget();
    let index = 0;
    function receive(event) {
      const payload = JSON.parse(event.data);
      setEvents(previous => [...previous.slice(-5), payload]);
    }
    source.addEventListener("message", receive);
    const interval = setInterval(() => {
      const payload = { ...eventSequence[index % eventSequence.length], id: index++ };
      source.dispatchEvent(new MessageEvent("message", { data: JSON.stringify(payload) }));
    }, 900);

    return () => {
      clearInterval(interval);
      source.removeEventListener("message", receive);
    };
  }, [running]);

  function start() {
    setEvents([]);
    setRunning(true);
  }

  const latest = Object.fromEntries(events.map(event => [event.unit, event.status]));

  const controls = (
    <div className="vault-simulation">
      <p>가상 발신기의 JSON 메시지가 들어오면 React 화면의 금고 상태가 갱신돼요.</p>
      <div className="vault-signal" data-running={running} aria-hidden="true"><span>가상 발신기</span><i /><span>React 화면</span></div>
      <button type="button" onClick={running ? () => setRunning(false) : start}>{running ? "이벤트 중지" : "가상 이벤트 시작"}</button>
      <dl className="vault-state" aria-live="polite">
        {["DEMO-01", "DEMO-02"].map(unit => <div key={unit}><dt>{unit}</dt><dd>{latest[unit] || "수신 대기"}</dd></div>)}
      </dl>
    </div>
  );
  const log = (
    <div className="vault-monitor-log" role="log" aria-label="수신한 가상 이벤트">
      {events.length
        ? <ol>{events.map(event => <li key={event.id}>{event.unit} · {event.message}</li>)}</ol>
        : <p>수신한 이벤트가 없습니다.</p>}
    </div>
  );

  return render(controls, log);
}

function sessionReducer(state, action) {
  if (action.type === "login") return { user: action.user };
  if (action.type === "logout") return { user: null };
  return state;
}

export function AuthSimulation() {
  const [role, setRole] = useState("viewer");
  const [session, dispatch] = useReducer(sessionReducer, { user: null });
  const [notice, setNotice] = useState("");
  const hasEditPermission = session.user === "operator";

  return (
    <div className="vault-simulation">
      <h3>가상 로그인과 화면 권한</h3>
      <p>실무에서는 Redux Toolkit으로 로그인 상태와 권한을 관리했습니다. 이 화면은 브라우저에서 동작하는 독립적인 역할 예시입니다.</p>
      <div className="mission-actions">
        <label>가상 사용자 <select value={role} disabled={!!session.user} onChange={event => setRole(event.target.value)}>
          <option value="viewer">조회 사용자</option><option value="operator">관리 사용자</option>
        </select></label>
        <button type="button" onClick={() => {
          setNotice("");
          dispatch(session.user ? { type: "logout" } : { type: "login", user: role });
        }}>{session.user ? "가상 로그아웃" : "가상 로그인"}</button>
      </div>
      <p role="status">{session.user ? `${hasEditPermission ? "관리" : "조회"} 사용자로 접속 중` : "로그아웃 상태"}</p>
      {session.user && (
        <div className="mission-actions">
          <button type="button" onClick={() => setNotice("가상 운영 기록을 조회했습니다.")}>가상 운영 기록 조회</button>
          {hasEditPermission && <button type="button" onClick={() => setNotice("가상 운영 기록을 수정했습니다.")}>가상 운영 기록 수정</button>}
        </div>
      )}
      <p role="status">{notice}</p>
    </div>
  );
}

export function ArchiveSimulation() {
  const [unit, setUnit] = useState("");
  const visible = unit ? records.filter(record => record.unit === unit) : records;
  return (
    <div className="vault-simulation">
      <p>운영 데이터 조회 화면과 사용자 활동 로그 조회 기능을 개발했습니다. 아래는 선택한 가상 금고의 기록을 조회하는 예시입니다.</p>
      <label>금고 필터 <select value={unit} onChange={event => setUnit(event.target.value)}>
        <option value="">전체</option><option>DEMO-01</option><option>DEMO-02</option>
      </select></label>
      <div className="vault-table">
        <table>
          <caption>가상 운영 데이터 및 사용자 활동 로그</caption>
          <thead><tr>{["시간", "금고", "상태", "사용자", "이벤트"].map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{visible.map(record => <tr key={record.time}>
            <td>{record.time}</td><td>{record.unit}</td><td>{record.status}</td><td>{record.actor}</td><td>{record.event}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

export function ExportSimulation({ calm }) {
  const [format, setFormat] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!format || ready) return undefined;
    const timer = setTimeout(() => setReady(true), 480);
    return () => clearTimeout(timer);
  }, [format, ready]);

  function prepare(nextFormat) {
    setReady(calm);
    setFormat(nextFormat);
  }

  return (
    <div className="vault-simulation">
      <p>실무에서 운영 데이터의 Excel/PDF 내보내기를 개발했습니다. 이 장치에서는 가상 활동 로그를 각각의 파일로 내려받을 수 있습니다.</p>
      <div className="mission-actions">
        <button type="button" onClick={() => prepare("xlsx")}>Excel 준비</button>
        <button type="button" onClick={() => prepare("pdf")}>PDF 준비</button>
      </div>
      {format && !ready && <div className="vault-paper"><p role="status">가상 보고서 준비 중…</p><button type="button" onClick={() => setReady(true)}>연출 건너뛰기</button></div>}
      {ready && <p><a download href={`${process.env.PUBLIC_URL}/exploration/vault/sample-log.${format}`}>{format === "xlsx" ? "Excel" : "PDF"} 다운로드</a></p>}
    </div>
  );
}
