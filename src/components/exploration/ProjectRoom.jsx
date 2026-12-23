import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function OrbitWindow() {
  return (
    <div className="mission-window" aria-hidden="true">
      <span className="mission-stars" />
      <span className="mission-planet" />
      <span className="mission-satellite"><i /></span>
      <span className="mission-window-frame" />
    </div>
  );
}

function SceneObject({ object, activated, onActivate }) {
  const position = object.position && {
    "--object-x": `${object.position.x}%`,
    "--object-y": `${object.position.y}%`,
    "--object-width": `${object.position.width}%`,
    ...(object.portrait && {
      "--portrait-x": `${object.portrait.x}%`,
      "--portrait-y": `${object.portrait.y}%`,
      "--portrait-width": `${object.portrait.width}%`,
      "--portrait-max-height": `${object.portrait.maxHeight}cqh`,
    }),
  };
  if (object.sprite || object.plaqueOnly) {
    return (
      <button type="button" className="mission-object-slot" style={position} data-active={activated}
        data-art={object.art} onClick={onActivate} aria-label={object.label}>
        {object.sprite && <span className="mission-object-art" aria-hidden="true">
          <img src={object.sprite} alt="" draggable="false" />
          <i />
        </span>}
        <span className="mission-object-plaque" aria-hidden="true">
          {object.label}
          {(object.art === "safe" || object.plaqueOnly) && <small>{object.hint}</small>}
        </span>
      </button>
    );
  }

  return (
    <button type="button" className="mission-object" style={position} data-active={activated}
      data-art={object.art} onClick={onActivate} aria-label={object.label}>
      <span className="mission-sprite" aria-hidden="true"><i /><i /><i /></span>
      <span className="mission-object-label">{object.label}</span>
      <span className="mission-object-hint">{object.hint}</span>
    </button>
  );
}

function ProjectHeader({ project }) {
  return (
    <header className="mission-header">
      <Link className="mission-button" to="/">← 탐사 지도</Link>
      <div>
        <p>{project.type} / {project.room}</p>
        <h1>{project.title}</h1>
      </div>
    </header>
  );
}

function RoomBriefing({ project }) {
  const facts = project.facts || [
    ["근무 기간", project.period], ["소속", project.company], ["역할", project.role],
  ];

  return (
    <div className="mission-briefing">
      <div className="mission-briefing-title">
        <p>✦ {project.type} ✦</p>
        <strong>{project.title}</strong>
        <p>{project.summary}</p>
      </div>
      <dl>
        {facts.map(([label, value, icon]) => (
          <div key={label}>
            {icon && <span className="mission-fact-icon" aria-hidden="true">{icon}</span>}
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function RoomDialoguePreview({ project, onOpen, character }) {
  return (
    <button className="mission-intro" type="button" onClick={onOpen} aria-label={`${project.speaker} 안내 대화 열기`}>
      <img src={character.sprite} alt="" />
      <span><strong>{project.speaker}</strong><span>{project.intro}</span></span>
      <span aria-hidden="true">▼</span>
    </button>
  );
}

export function ProjectOutcomes({ title = "담당 업무", items }) {
  return <div className="mission-outcomes"><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>;
}

export function CharacterDialogue({ lines, calm, onClose }) {
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(0);
  const line = lines[page];

  useEffect(() => {
    if (calm || count >= line.length) return undefined;
    const tick = window.setTimeout(() => setCount(count + 1), 24);
    return () => window.clearTimeout(tick);
  }, [calm, count, line]);

  function move(nextPage) {
    setCount(0);
    setPage(nextPage);
  }

  return (
    <div className="mission-dialogue">
      <p className="mission-dialogue-text">
        <span aria-hidden="true">{calm ? line : line.slice(0, count)}</span>
        <span className="exploration-sr">{line}</span>
      </p>
      <div className="mission-actions">
        <button type="button" disabled={page === 0} onClick={() => move(page - 1)}>이전 대사</button>
        {!calm && count < line.length &&
          <button type="button" onClick={() => setCount(line.length)}>즉시 표시</button>}
        <button type="button" disabled={page === lines.length - 1} onClick={() => move(page + 1)}>다음 대사</button>
        <button type="button" onClick={onClose}>대화 닫기</button>
      </div>
    </div>
  );
}

function ContentDialog({ object, ready, calm, disclaimer, onSkip, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  return (
    <dialog ref={ref} className="mission-modal" data-calm={calm} data-variant={object.dialogVariant} data-object={object.id}
      onCancel={event => { event.preventDefault(); onClose(); }} aria-labelledby="mission-modal-title"
      aria-describedby={object.dialogDescription ? "mission-modal-description" : undefined}>
      <header>
        <h2 id="mission-modal-title">{object.dialogTitle || object.label}</h2>
        <button className="mission-button" type="button" onClick={onClose} aria-label="상세 닫기">×</button>
        {object.dialogDescription && <p id="mission-modal-description">{object.dialogDescription}</p>}
      </header>
      {disclaimer && <p className="mission-disclaimer">{disclaimer}</p>}
      <div className="mission-modal-content">
        {ready ? children : (
          <div className="mission-boot">
            <p role="status">장치 가동 중…</p>
            <button className="mission-button" type="button" onClick={onSkip}>건너뛰기</button>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function ProjectRoom({ project, initialCalm = false, stageContent, renderContent }) {
  const [selected, setSelected] = useState(null);
  const [activated, setActivated] = useState(null);
  const calm = initialCalm;
  const [ready, setReady] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    if (!activated || selected) return undefined;
    const delay = activated.reactionDuration || activated.activateBeforeOpen;
    const timer = setTimeout(() => {
      if (!activated.reactionDuration) setSelected(activated);
      setActivated(null);
    }, delay);
    return () => clearTimeout(timer);
  }, [activated, selected]);

  useEffect(() => {
    if (!selected || ready) return undefined;
    const timer = setTimeout(() => setReady(true), selected.bootDelay);
    return () => clearTimeout(timer);
  }, [selected, ready]);

  function open(object, event) {
    trigger.current = event.currentTarget;
    const reduce = calm || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReady(reduce || !object.bootDelay);
    setActivated(null);
    if (object.reactionDuration || (!reduce && object.activateBeforeOpen)) setActivated(object);
    else setSelected(object);
  }

  function close() {
    setSelected(null);
    requestAnimationFrame(() => trigger.current?.focus());
  }

  const reducedMotion = calm || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const character = project.objects.find(object => object.id === project.guideId);

  return (
    <div className="mission-room" data-room={project.id} data-calm={calm} style={project.theme}>
      <ProjectHeader project={project} />
      <div className={`mission-scene ${project.artwork ? "mission-scene--illustrated" : ""}`} aria-label={project.room}>
        {project.artwork && <RoomBriefing project={project} />}
        <div className="mission-stage">
          {project.artwork && <img className="mission-room-artwork" src={project.artwork} alt="" />}
          {stageContent}
          {project.background === "orbit" && <OrbitWindow />}
          <div className="mission-floor" aria-hidden="true" />
          {["left", "center", "right", "crew"].map(zone => (
            <div key={zone} className={`mission-zone mission-zone--${zone}`}>
              {project.objects.filter(object => object.zone === zone).map(object => (
                <SceneObject key={object.id} object={object}
                  activated={activated?.id === object.id || selected?.id === object.id}
                  onActivate={event => open(object, event)} />
              ))}
            </div>
          ))}
        </div>
        {project.outcomes && <aside className="mission-scene-outcomes"><ProjectOutcomes title="핵심 성과" items={project.outcomes} /></aside>}
        {project.showDialoguePreview !== false && project.intro && character && (
          <RoomDialoguePreview project={project} character={character} onOpen={event => open(character, event)} />
        )}
      </div>
      {project.disclaimer && <p className="mission-disclaimer">{project.disclaimer}</p>}
      <span className="exploration-sr" role="status">{activated?.reaction || ""}</span>
      {selected && (
        <ContentDialog object={selected} ready={ready} calm={reducedMotion} disclaimer={project.disclaimer} onSkip={() => setReady(true)} onClose={close}>
          {renderContent(selected, { calm: reducedMotion, close })}
        </ContentDialog>
      )}
    </div>
  );
}
