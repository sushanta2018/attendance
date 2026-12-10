import type { Snapshot } from './core';
import { updateGithub } from './github';

const status = document.querySelector<HTMLParagraphElement>('#status')!;
const tokenInput = document.querySelector<HTMLInputElement>('#token')!;
const start = document.querySelector<HTMLButtonElement>('#start')!;
const stop = document.querySelector<HTMLButtonElement>('#stop')!;
let credential = '';
let running = false;
let busy = false;
let timer: ReturnType<typeof setTimeout> | undefined;
let controller: AbortController | undefined;
let responseTimer: ReturnType<typeof setTimeout> | undefined;
let lastSynced = '';
let generation = 0;

function schedule() {
  if (running) timer = setTimeout(requestColors, 30000);
}
function requestColors() {
  if (running && !busy) {
    busy = true;
    responseTimer = setTimeout(() => {
      if (!running || !busy) return;
      busy = false;
      status.textContent = 'Figma did not respond. Retrying shortly.';
      schedule();
    }, 10000);
    parent.postMessage(
      { pluginMessage: { type: 'read-colors', generation } },
      '*',
    );
  }
}
async function sync(snapshot: Snapshot, currentGeneration: number) {
  const fingerprint = JSON.stringify(snapshot);
  if (fingerprint === lastSynced) {
    status.textContent = 'Watching for foundation variable changes.';
    return;
  }
  controller = new AbortController();
  const changed = await updateGithub(snapshot, credential, controller.signal);
  if (!running || generation !== currentGeneration) return;
  lastSynced = fingerprint;
  status.textContent = changed
    ? 'Variables sent to GitHub. The token workflow will propose an update.'
    : 'Variables match GitHub. Watching for changes.';
}

start.addEventListener('click', () => {
  credential = tokenInput.value.trim();
  tokenInput.value = '';
  if (!credential) {
    status.textContent = 'Enter a GitHub token to start.';
    return;
  }
  generation++;
  running = true;
  busy = false;
  lastSynced = '';
  start.disabled = true;
  stop.disabled = false;
  tokenInput.disabled = true;
  status.textContent = 'Reading Figma variables…';
  requestColors();
});
stop.addEventListener('click', () => {
  generation++;
  running = false;
  credential = '';
  lastSynced = '';
  clearTimeout(timer);
  clearTimeout(responseTimer);
  controller?.abort();
  busy = false;
  start.disabled = false;
  stop.disabled = true;
  tokenInput.disabled = false;
  status.textContent =
    'Sync stopped. An update already accepted by GitHub may still finish.';
});
window.addEventListener('message', async (event: MessageEvent) => {
  if (!running || !busy) return;
  const message = event.data?.pluginMessage as
    | {
        type?: string;
        generation?: number;
        snapshot?: Snapshot;
        message?: string;
      }
    | undefined;
  if (
    message?.generation !== generation ||
    (message.type !== 'error' && message.type !== 'colors')
  )
    return;
  clearTimeout(responseTimer);
  if (message?.type === 'error') {
    busy = false;
    status.textContent = message.message ?? 'Could not read Figma variables.';
    schedule();
    return;
  }
  if (message?.type !== 'colors' || !message.snapshot) return;
  const currentGeneration = generation;
  try {
    await sync(message.snapshot, currentGeneration);
  } catch (error) {
    if (running && generation === currentGeneration)
      status.textContent =
        error instanceof Error ? error.message : 'Sync failed.';
  } finally {
    if (generation === currentGeneration) {
      busy = false;
      controller = undefined;
      schedule();
    }
  }
});
