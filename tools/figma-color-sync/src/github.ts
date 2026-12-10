import { mergeColors, type Snapshot } from './core.ts';

const endpoint =
  'https://api.github.com/repos/sushanta2018/attendance/contents/attendance.json';
function decode(value: string) {
  return new TextDecoder().decode(
    Uint8Array.from(atob(value.replace(/\n/g, '')), (c) => c.charCodeAt(0)),
  );
}
function encode(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export async function updateGithub(
  snapshot: Snapshot,
  credential: string,
  signal: AbortSignal,
  request: typeof fetch = fetch,
): Promise<boolean> {
  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${credential}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await request(`${endpoint}?ref=main`, { headers, signal });
    if (!response.ok)
      throw new Error(
        `GitHub read failed (${response.status}). Check the token and repository access.`,
      );
    const file = (await response.json()) as {
      sha?: string;
      content?: string;
      encoding?: string;
    };
    if (!file.sha || !file.content || file.encoding !== 'base64')
      throw new Error('GitHub returned an unsupported token file.');
    const result = mergeColors(JSON.parse(decode(file.content)), snapshot);
    if (!result.changed) return false;
    const update = await request(endpoint, {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': 'application/json' },
      signal,
      body: JSON.stringify({
        message: 'Sync Figma foundation variables',
        content: encode(`${JSON.stringify(result.data, null, 2)}\n`),
        sha: file.sha,
        branch: 'main',
      }),
    });
    if (update.status === 409 && attempt === 0) continue;
    if (!update.ok)
      throw new Error(
        `GitHub update failed (${update.status}). No foundation update was confirmed.`,
      );
    return true;
  }
  throw new Error(
    'GitHub file changed during sync. Retrying on the next check.',
  );
}
