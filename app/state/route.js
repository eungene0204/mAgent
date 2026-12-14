import { agentResponse, allowedHost, reply } from '../../lib/agent';

export function GET(request) {
  if (!allowedHost(request)) return reply({ error: '접근할 수 없습니다.' }, 403);
  return agentResponse();
}
