// Edit · Map "Set one tempo…": throw the map away for one steady tempo. Detected maps pin every beat they
// heard, so a wrong one is hundreds of pins to fix; this replaces them in one step that Undo takes back.
//
//   openSteadyTempo(mapSession, {feedback}) → Promise<boolean>   true when the map was replaced
//
// The form starts from the tempo that best fits the current pins and the meter most bars use. The selected
// line becomes a downbeat, so select a bar line you trust first; section labels move to the nearest bar.
import * as appFeedback from '../../app/feedback.js';
import {COPY} from './map.copy.js';
import {bpmText, clockText} from './session.js';

const invalid = (message, field) => Object.assign(new Error(message), {field});

export async function openSteadyTempo(mapSession, {feedback = appFeedback} = {}) {
  if (!mapSession) return false;
  const start = mapSession.steadyDefaults();
  const values = await feedback.form({
    title: COPY.steadyTitle,
    body: COPY.steadyBody(start.pins, start.at, clockText(start.anchor)),
    submitLabel: COPY.steadySubmit,
    fields: [
      {name: 'bpm', label: COPY.steadyTempo, kind: 'text', inputmode: 'decimal', required: true, maxLength: 8,
        value: bpmText(start.bpm), hint: COPY.steadyTempoHint(bpmText(start.bpm))},
      {name: 'meter', label: COPY.steadyMeter, kind: 'text', required: true, maxLength: 5, value: start.meter, hint: COPY.steadyMeterHint},
    ],
    onSubmit: (v) => {
      const bpm = Number(String(v.bpm ?? '').trim().replace(',', '.'));
      if (!(bpm > 0)) throw invalid(COPY.steadyTempoBad, 'bpm');
      const meter = mapSession.parseMeter(v.meter);
      if (!meter) throw invalid(COPY.steadyMeterBad, 'meter');
      if (!mapSession.steadyTempo({bpm, meter})) throw new Error(mapSession.message.peek()?.text || COPY.steadyFailed);
    },
  });
  return !!values;
}

export default openSteadyTempo;
