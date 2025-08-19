// src/lib/recorder.ts
import { eventWithTime } from '@/types/rrweb';
import { record } from 'rrweb';
import { sanitizeEvent } from './sanitizer';

let stopFn: (() => void) | null | undefined = null;

export function startRecording(onEvent: (e: eventWithTime) => void) {
  stopFn = record({
    emit(event) {
      // event is serializable. Send to server in batches.
     const safeEvent = sanitizeEvent(event);
        onEvent(safeEvent);
    },
    packFn: undefined, // default batching
    maskInputOptions: { password: true, text: true }, // rrweb built-in masking for password and text inputs
    // add options if needed (maskInput, sampling)
  });
}

export function stopRecording() {
  if (stopFn) {
    stopFn();
    stopFn = null;
  }
}
