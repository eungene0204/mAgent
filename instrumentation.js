export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || process.env.NEXT_PHASE === 'phase-production-build') return;
  const { runAgent } = await import('./lib/agent');
  if (globalThis.magentWorker) return;
  globalThis.magentWorker = true;

  async function tick() {
    try {
      await runAgent(null, { tick: true });
    } catch {
      console.error('mAgent 예약 확인 실패');
    } finally {
      setTimeout(tick, 3000).unref();
    }
  }

  void tick();
}
