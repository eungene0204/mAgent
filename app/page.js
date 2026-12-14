'use client';

import { useEffect, useState } from 'react';

const stages = [
  ['서비스 등록', '분석할 공개 서비스의 주소를 등록합니다.'],
  ['서비스 분석', '서비스가 제공하는 가치와 첫 고객을 정의합니다.'],
  ['홍보 기회', '고객이 자료를 찾는 순간과 배포 경로를 확인합니다.'],
  ['전략 수립', '채널, 원문, 성과 기준을 한 실험으로 묶습니다.'],
  ['실행', '허용한 범위에서 캠페인을 모의 실행합니다.'],
  ['성과 분석', '관측 기간의 유입, 전환, 비용을 비교합니다.'],
  ['전략 개선', '다음에 바꿀 변수 하나를 정하고 실험을 반복합니다.'],
];
const storageKey = 'magent-marketing-workspace-v1';
const allRanks = url => ['allranks.world', 'www.allranks.world'].includes(new URL(url).hostname);
const channels = ['검색', '외부 매체', 'X', 'LinkedIn'];
const numberFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });

export default function Workspace() {
  const [project, setProject] = useState(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [entries, setEntries] = useState(null);
  const [feedState, setFeedState] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setProject(JSON.parse(saved));
    } catch {
      setError('저장된 작업실을 읽을 수 없습니다.');
    }
  }, []);

  useEffect(() => {
    if (!project || !allRanks(project.url) || project.step !== 1 || entries || feedState) return;
    void readFeed();
  }, [project, entries, feedState]);

  async function readFeed() {
    setFeedState('공개 피드 확인 중…');
    try {
      const response = await fetch('/action', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ op: 'published_content' }),
      });
      const data = await response.json();
      if (!response.ok || !Array.isArray(data.entries)) throw new Error();
      setEntries(data.entries);
      setFeedState('');
    } catch {
      setFeedState('공개 피드를 불러오지 못했습니다.');
    }
  }

  function save(next) {
    setProject(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setError('브라우저 저장소에 기록할 수 없습니다.');
    }
  }

  function register(event) {
    event.preventDefault();
    setError('');
    try {
      const raw = input.trim();
      const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : 'https://' + raw);
      if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.') || url.username || url.password) throw new Error();
      url.hash = '';
      const ranks = allRanks(url.href);
      save({
        url: url.href, step: 1, round: 1, history: [],
        value: ranks ? '출처를 확인할 수 있는 국가별 순위, 비교 차트와 칼럼' : '',
        audience: ranks ? '영어권 경제 뉴스레터 편집자와 데이터 기자' : '',
        demand: ranks ? '공식 경제 통계 발표 시점의 국가별 비교 수요' : '',
        evidence: ranks ? 'https://ec.europa.eu/eurostat/news/release-calendar' : '',
        channel: ranks ? 'X' : '검색',
        asset: ranks ? 'https://allranks.world/columns/eu-employment-and-labour-market-slack-2026-q3' : url.href,
        goal: ranks ? '원문에서 출처 또는 관련 순위 열기' : '',
        allowed: false, receipt: '', visits: '', conversions: '', cost: '', decision: '',
      });
    } catch {
      setError('서비스의 공개 HTTP 또는 HTTPS 주소를 입력하세요.');
    }
  }

  const step = project?.step ?? 0;
  const ranks = project && allRanks(project.url);
  const update = (key, value) => save({ ...project, [key]: value });
  const forward = () => update('step', step + 1);
  const field = (label, key, options = {}) => <label className="field">{label}
    <input value={project[key]} onChange={event => update(key, event.target.value)} {...options} />
  </label>;
  const hasText = (...keys) => keys.every(key => project[key].trim());
  const isWebUrl = value => { try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; } };
  const metricsReady = step >= 5 && hasText('visits', 'conversions', 'cost')
    && /^\d+$/.test(project.visits) && /^\d+$/.test(project.conversions)
    && /^\d+(\.\d+)?$/.test(project.cost)
    && [project.visits, project.conversions, project.cost].every(value => Number.isFinite(Number(value)))
    && Number(project.conversions) <= Number(project.visits);

  return <div className="marketing">
    <header><span className="wordmark">mAgent<span>.</span></span><span className="header-label">마케팅 작업실</span>
      {project && <details className="service-menu"><summary>서비스 변경</summary>
        <p>현재 작업실을 새 서비스의 작업실로 교체합니다.</p>
        <button onClick={() => { localStorage.removeItem(storageKey); setInput(project.url); setProject(null); setError(''); }}>새 서비스 등록</button>
      </details>}
    </header>
    {!project ? <main className="landing">
      <div className="hero">
        <p className="eyebrow">서비스 마케팅</p>
        <h1>서비스를 알리는 일,<br/>URL 하나로 시작하세요.</h1>
        <p>고객을 정의하고 홍보 기회를 찾아, 첫 캠페인부터 성과 분석까지 한곳에서 진행하세요.</p>
        <form onSubmit={register}>
          <label htmlFor="service-url">서비스 URL</label>
          <div className="url-entry">
            <input id="service-url" inputMode="url" autoComplete="url" placeholder="https://your-service.com" value={input} onChange={event => setInput(event.target.value)} required />
            <button className="primary">시작하기 →</button>
          </div>
        </form>
        <button className="example" onClick={() => setInput('https://allranks.world')}>AllRanks 주소 입력</button>
      </div>
      <ol className="landing-flow">{stages.map(([title]) => <li key={title}>{title}</li>)}</ol>
    </main> : <main className="workspace-grid">
      <aside className="stage-nav">
        <strong>{new URL(project.url).hostname}</strong>
        <small>{project.round}차 실험</small>
        <ol>{stages.map(([title], index) => <li key={title}>
          <span className={index === step ? 'current' : index < step ? 'done' : ''} aria-current={index === step ? 'step' : undefined}>
            <i>{index < step ? '✓' : index + 1}</i>{title}
          </span>
        </li>)}</ol>
        {project.history.length > 0 && <details><summary>이전 실험 {project.history.length}건</summary>{project.history.map(round =>
          <p key={round.round}>{round.round}차 · {round.channel}<br />유입 {round.visits} · 전환 {round.conversions}<br />{round.decision}</p>)}</details>}
      </aside>
      <section className="stage-panel">
        <p className="eyebrow">{step + 1} / {stages.length}</p>
        <h1>{stages[step][0]}</h1><p className="stage-description">{stages[step][1]}</p>
        {step === 1 && <>
          <div className="context"><strong>{ranks ? 'AllRanks 공개 자료' : '서비스 검토'}</strong>
            {ranks ? <p>{entries ? `피드에서 공개 순위·칼럼 ${entries.length}건을 확인했습니다. 아래 고객 정의는 검증할 초기 가설입니다.` : feedState || '공개 피드를 확인합니다.'}</p>
              : <p>등록한 사이트를 열어 실제 기능과 제공 가치를 확인한 뒤 아래에 기록하세요.</p>}
            <a href={project.url} target="_blank" rel="noreferrer">서비스 원문 ↗</a>
            {feedState.includes('못했습니다') && <button className="example" onClick={readFeed}>다시 확인</button>}
          </div>
          {field('서비스가 제공하는 가치', 'value')}{field('첫 고객', 'audience')}
          <button className="primary" disabled={!hasText('value', 'audience')} onClick={forward}>홍보 기회로 →</button>
        </>}
        {step === 2 && <>
          {field('관찰한 수요 또는 검증할 가설', 'demand')}{field('근거 URL', 'evidence', { type: 'url' })}
          <label className="field">먼저 검증할 채널<select value={project.channel} onChange={event => update('channel', event.target.value)}>{channels.map(channel => <option key={channel}>{channel}</option>)}</select></label>
          <button className="primary" disabled={!hasText('demand') || !isWebUrl(project.evidence)} onClick={forward}>전략 수립으로 →</button>
        </>}
        {step === 3 && <>
          <div className="context"><strong>{project.channel} 실험</strong><p>{project.audience} · {project.demand}</p></div>
          {field('배포할 기존 콘텐츠 URL', 'asset', { type: 'url' })}
          {ranks && entries && <label className="field">AllRanks 공개 자료에서 선택<select value="" onChange={event => { if (event.target.value) update('asset', new URL(event.target.value, project.url).href); }}>
            <option value="">순위 또는 칼럼 선택</option>{entries.map(entry => <option key={entry.path} value={entry.path}>{entry.title}</option>)}
          </select></label>}
          {field('측정할 전환 행동', 'goal')}
          <button className="primary" disabled={!isWebUrl(project.asset) || !hasText('goal')} onClick={forward}>실행 범위 확인 →</button>
        </>}
        {step === 4 && <>
          <div className="context"><strong>{project.channel} · 모의 실행</strong><p>{project.goal}</p><a href={project.asset} target="_blank" rel="noreferrer">배포 원문 ↗</a></div>
          <label className="permission"><input type="checkbox" checked={project.allowed} onChange={event => update('allowed', event.target.checked)} /> 이 캠페인의 로컬 모의 실행을 허용합니다.</label>
          <button className="primary" disabled={!project.allowed} onClick={() => save({ ...project, receipt: new Date().toISOString(), step: 5 })}>모의 실행 →</button>
          {ranks && project.channel === 'X' && <a className="secondary-link" href="/share" target="_blank" rel="noreferrer">AllRanks 수동 공유 열기 ↗</a>}
        </>}
        {step === 5 && <>
          <div className="context"><strong>모의 실행 기록</strong><p>{new Date(project.receipt).toLocaleString('ko-KR')} · {project.channel}</p><small>실측 집계 또는 리허설 값을 직접 입력하세요.</small></div>
          <div className="metric-grid">{field('유입 세션', 'visits', { inputMode: 'numeric' })}{field('전환 세션', 'conversions', { inputMode: 'numeric' })}{field('비용 (원)', 'cost', { inputMode: 'decimal' })}</div>
          {metricsReady && <p className="result">전환율 {Number(project.visits) ? numberFormat.format(100 * project.conversions / project.visits) + '%' : '—'} · 전환당 비용 {Number(project.conversions) ? numberFormat.format(project.cost / project.conversions) + '원' : '—'}</p>}
          {!metricsReady && <small>유입과 전환은 정수로 입력하세요. 전환은 유입 이하여야 합니다.</small>}
          <div><button className="primary" disabled={!metricsReady} onClick={forward}>전략 개선으로 →</button></div>
        </>}
        {step === 6 && <>
          <div className="context"><strong>{project.channel} 실험 결과</strong><p>유입 {project.visits} · 전환 {project.conversions} · 비용 {project.cost}원</p></div>
          {field('다음 실험에서 바꿀 한 가지', 'decision')}
          <button className="primary" disabled={!hasText('decision')} onClick={() => save({
            ...project, step: 2, round: project.round + 1, allowed: false, receipt: '',
            visits: '', conversions: '', cost: '', demand: project.decision, decision: '',
            history: [...project.history, { ...project, history: undefined }],
          })}>기록하고 다음 실험 시작 →</button>
        </>}
        {step > 1 && <button className="example back" onClick={() => update('step', step - 1)}>← 이전 단계</button>}
      </section>
    </main>}
    {error && <p className="notice" role="alert">{error}</p>}
  </div>;
}
