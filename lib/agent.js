import { execFile } from 'node:child_process';
import { join } from 'node:path';

export function runAgent(action = null, { tick = false } = {}) {
  const args = [join(process.cwd(), 'agent_cli.py')];
  if (tick) args.push('--tick');

  return new Promise((resolve, reject) => {
    const child = execFile('python3', args, { maxBuffer: 64 * 1024 * 1024, timeout: 130_000 }, (error, output) => {
      if (error) return reject(error);
      if (tick) return resolve();
      try {
        resolve(JSON.parse(output));
      } catch (error) {
        reject(error);
      }
    });
    child.stdin.on('error', reject);
    child.stdin.end(tick ? undefined : JSON.stringify(action));
  });
}

export function allowedHost(request) {
  return /^127\.0\.0\.1:\d+$/.test(request.headers.get('host') ?? '');
}

export function reply(data, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function agentResponse(action) {
  try {
    return reply(await runAgent(action));
  } catch {
    return reply({ error: '연결 또는 데이터 형식을 확인하세요.' }, 500);
  }
}
