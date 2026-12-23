import React from "react";
import { useLocation } from "react-router-dom";
import ProjectRoom, { CharacterDialogue } from "../components/exploration/ProjectRoom";
import { ArchiveSimulation, AuthSimulation, ExportSimulation, MonitoringSimulation } from "../features/vault/Simulations";
import ProjectDetailCard from "../components/exploration/ProjectDetailCard";
import { vaultProject } from "../features/vault/project";

const vaultGuide = vaultProject.objects.find(({ id }) => id === vaultProject.guideId);

function VaultOverview({ object }) {
  const { company, period, role, summary, duties } = vaultProject;
  return (
    <div className="vault-detail-grid vault-overview">
      <div className="vault-detail-column">
        <div className="vault-detail-art vault-overview-art">
          <img src={object.sprite} alt="" />
          <div className="vault-overview-guide">
            <div className="gootppi-overview-bubble">
              <strong>{vaultProject.speaker}</strong>
              <p>금고 상태와 이벤트를 실시간으로 확인하는 관제센터예요!</p>
            </div>
            <img src={vaultGuide.sprite} alt="" />
          </div>
        </div>
        <ProjectDetailCard title="프로젝트 정보">
          <dl className="vault-state">
            <div><dt>소속</dt><dd>{company}</dd></div>
            <div><dt>근무 기간</dt><dd>{period}</dd></div>
            <div><dt>담당 역할</dt><dd>{role}</dd></div>
          </dl>
        </ProjectDetailCard>
      </div>
      <div className="vault-detail-column">
        <ProjectDetailCard title="프로젝트 소개"><p>{summary}</p></ProjectDetailCard>
        <ProjectDetailCard title="담당 업무와 구현 성과">
          <ul className="vault-work-list">
            {Object.values(duties).map(({ title, overview }) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{overview}</p>
              </li>
            ))}
          </ul>
        </ProjectDetailCard>
      </div>
    </div>
  );
}

function TechnologyLog({ object }) {
  return (
    <div className="vault-detail-grid">
      <div className="vault-detail-column">
        <div className="vault-detail-art"><img src={object.sprite} alt="" /></div>
        <ProjectDetailCard title="개발 및 협업">
          <p>{vaultProject.duties.computer.work}</p>
        </ProjectDetailCard>
      </div>
      <ProjectDetailCard title="기술 스택과 사용 목적">
        <dl className="vault-state">
          {vaultProject.stack.map(([name, purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}
        </dl>
      </ProjectDetailCard>
    </div>
  );
}

function VaultFeature({ id, log, children }) {
  const { work, result } = vaultProject.duties[id];
  return (
    <div className={log ? "vault-detail-grid vault-monitor-grid" : "vault-detail-grid"}>
      <div className="vault-detail-column">
        <ProjectDetailCard title="담당 업무"><p>{work}</p></ProjectDetailCard>
        <ProjectDetailCard title="구현 성과"><p>{result}</p></ProjectDetailCard>
      </div>
      <ProjectDetailCard title="기능 시뮬레이션">{children}</ProjectDetailCard>
      {log && <ProjectDetailCard title="이벤트 로그">{log}</ProjectDetailCard>}
    </div>
  );
}

function renderVaultContent(object, { calm, close }) {
  switch (object.id) {
    case "safe": return <VaultOverview object={object} />;
    case "monitor":
      return <MonitoringSimulation render={(controls, log) => <VaultFeature id={object.id} log={log}>{controls}</VaultFeature>} />;
    case "auth": return <VaultFeature id={object.id}><AuthSimulation /></VaultFeature>;
    case "computer": return <TechnologyLog object={object} />;
    case "export": return <VaultFeature id={object.id}><ExportSimulation calm={calm} /></VaultFeature>;
    case "archive": return <VaultFeature id={object.id}><ArchiveSimulation /></VaultFeature>;
    case "astronaut": return <CharacterDialogue lines={vaultProject.dialogue} calm={calm} onClose={close} />;
    default: return null;
  }
}

export default function Vault() {
  const { state } = useLocation();
  return <ProjectRoom project={vaultProject} initialCalm={Boolean(state?.calm)} renderContent={renderVaultContent} />;
}
