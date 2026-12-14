import { agentResponse, allowedHost, reply } from '../../lib/agent';

const maxBytes = 10_000;

export async function POST(request) {
  if (!allowedHost(request) ||
      request.headers.get('origin') !== 'http://' + request.headers.get('host') ||
      request.headers.get('content-type') !== 'application/json') {
    return reply({ error: '접근할 수 없습니다.' }, 403);
  }

  try {
    let bytes = 0;
    const decoder = new TextDecoder();
    let body = '';
    for await (const chunk of request.body) {
      bytes += chunk.byteLength;
      if (bytes > maxBytes) return reply({ error: '요청이 너무 큽니다.' }, 413);
      body += decoder.decode(chunk, { stream: true });
    }
    const action = JSON.parse(body + decoder.decode());
    if (typeof action?.op !== 'string') return reply({ error: '작업을 확인하세요.' }, 400);
    return agentResponse(action);
  } catch {
    return reply({ error: '요청 형식을 확인하세요.' }, 400);
  }
}
