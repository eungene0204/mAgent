'use client';

import { useEffect, useState } from 'react';

async function load(op, fields = {}, signal) {
  const response = await fetch('/action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ op, ...fields }),
    signal,
  });
  const data = await response.json();
  if (!response.ok || data.error) throw new Error(data.error || 'AllRanks에 연결할 수 없습니다.');
  return data;
}

export default function Workspace() {
  const [entries, setEntries] = useState(null);
  const [preview, setPreview] = useState(null);
  const [selectedPath, setSelectedPath] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function refresh(signal) {
    setError('');
    try {
      const result = await load('published_content', {}, signal);
      setEntries(result.entries);
    } catch (failure) {
      if (!signal?.aborted) setError(failure.message);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void refresh(controller.signal);
    return () => controller.abort();
  }, []);

  async function select(path) {
    setSelectedPath(path);
    setPreview(null);
    setError('');
    setBusy(true);
    try {
      setPreview(await load('share_preview', { path }));
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  return <>
    <header><a className="brand" href="/">mAgent <span>AllRanks</span></a></header>
    <div className="workspace-title"><h1>AllRanks 콘텐츠 공유</h1></div>
    <main>
      <section>
        <div className="section-heading">
          <h2>{preview ? 'X에 공유할 내용' : '공개된 콘텐츠 선택'}</h2>
          {selectedPath && <button className="quiet" disabled={busy} onClick={() => {
            setSelectedPath('');
            setPreview(null);
            setError('');
          }}>다른 콘텐츠 선택</button>}
        </div>
        {error && <p className="notice" role="alert">{error}</p>}
        {busy && <p role="status">AllRanks 공유 내용을 불러오는 중…</p>}
        {!selectedPath && (entries ? <div className="choices">
          {entries.map(entry => <button key={entry.path} onClick={() => select(entry.path)}>
            <span>{entry.title}</span>
            <small>{entry.path.startsWith('/columns/') ? '칼럼' : '순위'} →</small>
          </button>)}
          {!entries.length && <p>공개된 콘텐츠가 없습니다.</p>}
        </div> : error ? <button onClick={() => refresh()}>다시 불러오기</button>
          : <p role="status">공개된 콘텐츠를 불러오는 중…</p>)}
        {preview && <>
          <article className="post">
            <p className="post-copy">{preview.text}</p>
            <a href={preview.link} target="_blank" rel="noreferrer">AllRanks 원문 ↗</a>
          </article>
          <div className="references">
            <a className="share-button" href={preview.intent} target="_blank" rel="noreferrer">X에서 게시하기 ↗</a>
            <small>X 작성창에서 로그인 계정을 확인하고 게시하세요.</small>
          </div>
          {preview.card && <details><summary>원문 공유 카드 보기</summary>
            <img className="source-card" src={preview.card} alt={preview.title} />
          </details>}
        </>}
      </section>
    </main>
  </>;
}
