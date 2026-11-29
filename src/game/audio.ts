let context: AudioContext | undefined;

export function playSound(
  kind: "sign" | "shred" | "flush" | "click" | "win" | "loss",
  muted: boolean,
) {
  if (muted) return;
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    const audio = context;
    const now = audio.currentTime;
    const tone = (
      frequency: number,
      duration: number,
      volume: number,
      delay = 0,
      type: OscillatorType = "triangle",
    ) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now + delay);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(30, frequency / 2),
        now + delay + duration,
      );
      gain.gain.setValueAtTime(volume, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
      osc.connect(gain).connect(audio.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };
    const noise = (
      duration: number,
      volume: number,
      frequency: number,
      endFrequency: number,
      delay = 0,
    ) => {
      const buffer = audio.createBuffer(
        1,
        audio.sampleRate * duration,
        audio.sampleRate,
      );
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++)
        samples[i] =
          (Math.random() * 2 - 1) * (0.65 + Math.sin(i / 570) * 0.35);
      const source = audio.createBufferSource();
      source.buffer = buffer;
      const filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 0.7;
      filter.frequency.setValueAtTime(frequency, now + delay);
      filter.frequency.exponentialRampToValueAtTime(
        endFrequency,
        now + delay + duration,
      );
      const gain = audio.createGain();
      gain.gain.setValueAtTime(volume, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
      source.connect(filter).connect(gain).connect(audio.destination);
      source.start(now + delay);
    };
    if (kind === "sign") {
      noise(0.4, 0.32, 2800, 900);
      tone(105, 0.22, 0.35, 0.38, "sine");
      noise(0.12, 0.28, 420, 80, 0.38);
    } else if (kind === "shred") {
      noise(0.95, 0.45, 1800, 130);
      tone(83, 0.8, 0.075, 0, "sawtooth");
    } else if (kind === "flush") {
      noise(1.65, 0.52, 650, 150);
      tone(180, 1.4, 0.07, 0, "sine");
      noise(0.45, 0.25, 1200, 250, 0.9);
    } else if (kind === "win") {
      [330, 440, 660].forEach((frequency, index) =>
        tone(frequency, 0.22, 0.09, index * 0.12),
      );
    } else if (kind === "loss") {
      [220, 165, 110].forEach((frequency, index) =>
        tone(frequency, 0.3, 0.08, index * 0.13),
      );
    } else tone(480, 0.06, 0.035);
  } catch {
    /* The game remains playable if the browser blocks Web Audio. */
  }
}
