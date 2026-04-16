const knobDefinitions = [
  {
    key: "volume",
    label: "Volume",
    min: 0,
    max: 1,
    step: 0.01,
    defaultValue: 0.55,
    tip: "Master output",
    format: (value) => `${Math.round(value * 100)}%`,
  },
  {
    key: "lowCut",
    label: "Low Cut",
    min: 0,
    max: 1,
    step: 0.001,
    defaultValue: 0.18,
    tip: "20 Hz - 2 kHz",
    format: (value) => `${Math.round(logScale(value, 20, 2000))} Hz`,
  },
  {
    key: "highCut",
    label: "High Cut",
    min: 0,
    max: 1,
    step: 0.001,
    defaultValue: 0.97,
    tip: "800 Hz - 20 kHz",
    format: (value) => `${Math.round(logScale(value, 800, 20000))} Hz`,
  },
  {
    key: "warmth",
    label: "Warmth",
    min: -1,
    max: 1,
    step: 0.01,
    defaultValue: 0.14,
    tip: "Tilt EQ",
    format: (value) => `${value >= 0 ? "+" : ""}${(value * 10).toFixed(1)} dB`,
  },
  {
    key: "width",
    label: "Width",
    min: 0,
    max: 1,
    step: 0.01,
    defaultValue: 0.76,
    tip: "Stereo spread",
    format: (value) => `${Math.round(value * 100)}%`,
  },
  {
    key: "motion",
    label: "Motion",
    min: 0,
    max: 1,
    step: 0.01,
    defaultValue: 0.12,
    tip: "Auto-pan depth",
    format: (value) => `${Math.round(value * 100)}%`,
  },
  {
    key: "motionRate",
    label: "Motion Rate",
    min: 0.05,
    max: 6,
    step: 0.01,
    defaultValue: 0.32,
    tip: "LFO speed",
    format: (value) => `${value.toFixed(value < 1 ? 2 : 1)} Hz`,
  },
  {
    key: "pulse",
    label: "Pulse",
    min: 0,
    max: 1,
    step: 0.01,
    defaultValue: 0.08,
    tip: "Tremolo depth",
    format: (value) => `${Math.round(value * 100)}%`,
  },
  {
    key: "pulseRate",
    label: "Pulse Rate",
    min: 0.05,
    max: 12,
    step: 0.01,
    defaultValue: 0.42,
    tip: "Tremolo speed",
    format: (value) => `${value.toFixed(value < 1 ? 2 : 1)} Hz`,
  },
];

const presets = [
  {
    id: "deep-focus",
    name: "Deep Focus",
    description: "Pink noise bilanciato, stereo ampio e movimento leggero per studio o coding.",
    settings: {
      noiseType: "pink",
      volume: 0.48,
      lowCut: 0.22,
      highCut: 0.96,
      warmth: 0.12,
      width: 0.78,
      motion: 0.08,
      motionRate: 0.22,
      pulse: 0.06,
      pulseRate: 0.38,
      filterBypassed: false,
      softClip: false,
    },
  },
  {
    id: "soft-sleep",
    name: "Soft Sleep",
    description: "Brown noise scuro e morbido con alta attenuata e quasi nessun movimento.",
    settings: {
      noiseType: "brown",
      volume: 0.42,
      lowCut: 0.05,
      highCut: 0.58,
      warmth: 0.48,
      width: 0.56,
      motion: 0.03,
      motionRate: 0.1,
      pulse: 0.03,
      pulseRate: 0.12,
      filterBypassed: false,
      softClip: false,
    },
  },
  {
    id: "air-vent",
    name: "Air Vent",
    description: "White noise controllato, piu brillante e con leggera pulsazione da ambiente HVAC.",
    settings: {
      noiseType: "white",
      volume: 0.38,
      lowCut: 0.18,
      highCut: 0.72,
      warmth: -0.08,
      width: 0.52,
      motion: 0.05,
      motionRate: 0.18,
      pulse: 0.08,
      pulseRate: 0.72,
      filterBypassed: false,
      softClip: false,
    },
  },
  {
    id: "storm-room",
    name: "Storm Room",
    description: "Brown noise ampio, caldo e in lento movimento, utile per una scena piu cinematica.",
    settings: {
      noiseType: "brown",
      volume: 0.58,
      lowCut: 0.08,
      highCut: 0.82,
      warmth: 0.28,
      width: 0.92,
      motion: 0.2,
      motionRate: 0.14,
      pulse: 0.09,
      pulseRate: 0.22,
      filterBypassed: false,
      softClip: true,
    },
  },
  {
    id: "vinyl-hiss",
    name: "Vinyl Hiss",
    description: "White noise stretto e piu brillante, tagliato in basso, per texture lo-fi e mock tape.",
    settings: {
      noiseType: "white",
      volume: 0.33,
      lowCut: 0.48,
      highCut: 0.74,
      warmth: -0.38,
      width: 0.26,
      motion: 0.04,
      motionRate: 0.5,
      pulse: 0.12,
      pulseRate: 2.4,
      filterBypassed: false,
      softClip: false,
    },
  },
  {
    id: "clean-mask",
    name: "Clean Mask",
    description: "Pink noise quasi flat, centrato e stabile per mascherare l'ambiente senza distrazioni.",
    settings: {
      noiseType: "pink",
      volume: 0.62,
      lowCut: 0.16,
      highCut: 0.98,
      warmth: 0,
      width: 0.18,
      motion: 0,
      motionRate: 0.18,
      pulse: 0,
      pulseRate: 0.4,
      filterBypassed: false,
      softClip: false,
    },
  },
];

const state = {
  noiseType: "pink",
  volume: 0.55,
  lowCut: 0.18,
  highCut: 0.97,
  warmth: 0.14,
  width: 0.76,
  motion: 0.12,
  motionRate: 0.32,
  pulse: 0.08,
  pulseRate: 0.42,
  filterBypassed: false,
  softClip: false,
  isPlaying: false,
  freezeSpectrum: false,
  sleepTimerMinutes: 0,
  sleepTimerEndsAt: 0,
};

const defaultSettings = {
  noiseType: state.noiseType,
  volume: state.volume,
  lowCut: state.lowCut,
  highCut: state.highCut,
  warmth: state.warmth,
  width: state.width,
  motion: state.motion,
  motionRate: state.motionRate,
  pulse: state.pulse,
  pulseRate: state.pulseRate,
  filterBypassed: state.filterBypassed,
  softClip: state.softClip,
};

const elements = {
  powerButton: document.getElementById("powerButton"),
  freezeButton: document.getElementById("freezeButton"),
  randomPresetButton: document.getElementById("randomPresetButton"),
  resetPresetButton: document.getElementById("resetPresetButton"),
  engineStatus: document.getElementById("engineStatus"),
  currentNoiseType: document.getElementById("currentNoiseType"),
  sleepTimerStatus: document.getElementById("sleepTimerStatus"),
  peakReadout: document.getElementById("peakReadout"),
  noiseTypeGroup: document.getElementById("noiseTypeGroup"),
  knobGrid: document.getElementById("knobGrid"),
  presetGrid: document.getElementById("presetGrid"),
  spectrumCanvas: document.getElementById("spectrumCanvas"),
  scopeCanvas: document.getElementById("scopeCanvas"),
  meterLeft: document.getElementById("meterLeft"),
  meterRight: document.getElementById("meterRight"),
  spectrumReadout: document.getElementById("spectrumReadout"),
  waveReadout: document.getElementById("waveReadout"),
  timerButtons: document.getElementById("timerButtons"),
  bypassFilterButton: document.getElementById("bypassFilterButton"),
  softClipButton: document.getElementById("softClipButton"),
};

const spectrumCtx = elements.spectrumCanvas.getContext("2d");
const scopeCtx = elements.scopeCanvas.getContext("2d");
const knobRefs = new Map();
const noiseBufferCache = new Map();

const engine = {
  context: null,
  analyser: null,
  outputGain: null,
  sourceMix: null,
  highpass: null,
  lowpass: null,
  lowShelf: null,
  highShelf: null,
  motionPanner: null,
  clipper: null,
  tremoloGain: null,
  tremoloLfo: null,
  tremoloDepthGain: null,
  motionLfo: null,
  motionDepthGain: null,
  merger: null,
  meterSplitter: null,
  meterAnalyserLeft: null,
  meterAnalyserRight: null,
  sources: [],
  animationFrame: 0,
  fadeTimeout: 0,
};

renderKnobs();
renderPresets();
bindEvents();
syncUi();
drawIdleVisuals();

function renderKnobs() {
  elements.knobGrid.innerHTML = knobDefinitions
    .map(
      (definition) => `
        <article class="knob-card">
          <div class="knob-head">
            <span class="knob-name">${definition.label}</span>
            <span class="knob-value" data-value-for="${definition.key}"></span>
          </div>
          <div
            class="knob-shell"
            data-knob="${definition.key}"
            tabindex="0"
            role="slider"
            aria-valuemin="${definition.min}"
            aria-valuemax="${definition.max}"
            aria-label="${definition.label}"
          >
            <div class="knob-ring"></div>
            <div class="knob-indicator" data-indicator-for="${definition.key}"></div>
            <div class="knob-core"></div>
          </div>
          <div class="knob-tip">${definition.tip}</div>
        </article>
      `,
    )
    .join("");

  for (const definition of knobDefinitions) {
    const shell = elements.knobGrid.querySelector(`[data-knob="${definition.key}"]`);
    const valueNode = elements.knobGrid.querySelector(`[data-value-for="${definition.key}"]`);
    const indicator = elements.knobGrid.querySelector(`[data-indicator-for="${definition.key}"]`);

    knobRefs.set(definition.key, { shell, valueNode, indicator, definition });
    attachKnobEvents(definition, shell);
  }
}

function renderPresets() {
  elements.presetGrid.innerHTML = presets
    .map(
      (preset) => `
        <button class="preset-button" data-preset-id="${preset.id}">
          <strong>${preset.name}</strong>
          <span>${preset.description}</span>
        </button>
      `,
    )
    .join("");
}

function bindEvents() {
  elements.powerButton.addEventListener("click", toggleAudio);

  elements.freezeButton.addEventListener("click", () => {
    state.freezeSpectrum = !state.freezeSpectrum;
    elements.freezeButton.classList.toggle("is-active", state.freezeSpectrum);
  });

  elements.randomPresetButton.addEventListener("click", () => {
    const preset = presets[Math.floor(Math.random() * presets.length)];
    applyPreset(preset.id);
  });

  elements.resetPresetButton.addEventListener("click", () => {
    resetControls();
  });

  elements.noiseTypeGroup.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-noise-type]");
    if (!button) {
      return;
    }

    await setNoiseType(button.dataset.noiseType);
  });

  elements.timerButtons.addEventListener("click", (event) => {
    const button = event.target.closest("[data-minutes]");
    if (!button) {
      return;
    }

    const minutes = Number(button.dataset.minutes);
    setSleepTimer(minutes);
  });

  elements.bypassFilterButton.addEventListener("click", () => {
    state.filterBypassed = !state.filterBypassed;
    applyAudioParams();
    syncUi();
  });

  elements.softClipButton.addEventListener("click", () => {
    state.softClip = !state.softClip;
    applyAudioParams();
    syncUi();
  });

  elements.presetGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-preset-id]");
    if (!button) {
      return;
    }

    applyPreset(button.dataset.presetId);
  });
}

function attachKnobEvents(definition, shell) {
  const updateFromDelta = (deltaY, multiplier = 1) => {
    const range = definition.max - definition.min;
    const normalizedStep = (range / 220) * multiplier;
    setParam(definition.key, clamp(state[definition.key] - deltaY * normalizedStep, definition.min, definition.max));
  };

  let dragState = null;

  shell.addEventListener("pointerdown", (event) => {
    dragState = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startValue: state[definition.key],
    };
    shell.setPointerCapture(event.pointerId);
  });

  shell.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) {
      return;
    }

    const delta = event.clientY - dragState.startY;
    const range = definition.max - definition.min;
    const nextValue = dragState.startValue - (delta / 180) * range;
    setParam(definition.key, snapValue(nextValue, definition.step, definition.min, definition.max));
  });

  const clearPointer = (event) => {
    if (dragState && dragState.pointerId === event.pointerId) {
      dragState = null;
    }
  };

  shell.addEventListener("pointerup", clearPointer);
  shell.addEventListener("pointercancel", clearPointer);

  shell.addEventListener("wheel", (event) => {
    event.preventDefault();
    updateFromDelta(event.deltaY, 0.32);
  });

  shell.addEventListener("keydown", (event) => {
    const fineStep = definition.step * 4;
    if (event.key === "ArrowUp" || event.key === "ArrowRight") {
      event.preventDefault();
      setParam(definition.key, clamp(state[definition.key] + fineStep, definition.min, definition.max));
    }

    if (event.key === "ArrowDown" || event.key === "ArrowLeft") {
      event.preventDefault();
      setParam(definition.key, clamp(state[definition.key] - fineStep, definition.min, definition.max));
    }

    if (event.key === "Home") {
      event.preventDefault();
      setParam(definition.key, definition.min);
    }

    if (event.key === "End") {
      event.preventDefault();
      setParam(definition.key, definition.max);
    }
  });
}

async function toggleAudio() {
  await ensureAudioEngine();

  if (!engine.context) {
    return;
  }

  if (engine.context.state === "suspended") {
    await engine.context.resume();
  }

  if (state.isPlaying) {
    stopNoise();
  } else {
    await startNoise();
  }

  syncUi();
}

async function ensureAudioEngine() {
  if (engine.context) {
    return;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    elements.engineStatus.textContent = "Unsupported";
    elements.powerButton.disabled = true;
    return;
  }

  const context = new AudioContextClass();
  const analyser = context.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0.84;

  const meterSplitter = context.createChannelSplitter(2);
  const meterAnalyserLeft = context.createAnalyser();
  const meterAnalyserRight = context.createAnalyser();
  meterAnalyserLeft.fftSize = 512;
  meterAnalyserRight.fftSize = 512;

  const sourceMix = context.createGain();
  const lowShelf = context.createBiquadFilter();
  lowShelf.type = "lowshelf";
  lowShelf.frequency.value = 260;

  const highShelf = context.createBiquadFilter();
  highShelf.type = "highshelf";
  highShelf.frequency.value = 2600;

  const highpass = context.createBiquadFilter();
  highpass.type = "highpass";
  highpass.Q.value = 0.707;

  const lowpass = context.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.Q.value = 0.707;

  const tremoloGain = context.createGain();
  const motionPanner = context.createStereoPanner();
  const clipper = context.createWaveShaper();
  const outputGain = context.createGain();

  const tremoloLfo = context.createOscillator();
  tremoloLfo.type = "sine";
  const tremoloDepthGain = context.createGain();
  tremoloDepthGain.gain.value = 0;
  tremoloLfo.connect(tremoloDepthGain);
  tremoloDepthGain.connect(tremoloGain.gain);

  const motionLfo = context.createOscillator();
  motionLfo.type = "sine";
  const motionDepthGain = context.createGain();
  motionDepthGain.gain.value = 0;
  motionLfo.connect(motionDepthGain);
  motionDepthGain.connect(motionPanner.pan);

  sourceMix.connect(lowShelf);
  lowShelf.connect(highShelf);
  highShelf.connect(highpass);
  highpass.connect(lowpass);
  lowpass.connect(tremoloGain);
  tremoloGain.connect(motionPanner);
  motionPanner.connect(clipper);
  clipper.connect(outputGain);
  outputGain.connect(analyser);
  analyser.connect(context.destination);
  outputGain.connect(meterSplitter);
  meterSplitter.connect(meterAnalyserLeft, 0);
  meterSplitter.connect(meterAnalyserRight, 1);

  tremoloLfo.start();
  motionLfo.start();

  engine.context = context;
  engine.analyser = analyser;
  engine.outputGain = outputGain;
  engine.sourceMix = sourceMix;
  engine.highpass = highpass;
  engine.lowpass = lowpass;
  engine.lowShelf = lowShelf;
  engine.highShelf = highShelf;
  engine.motionPanner = motionPanner;
  engine.clipper = clipper;
  engine.tremoloGain = tremoloGain;
  engine.tremoloLfo = tremoloLfo;
  engine.tremoloDepthGain = tremoloDepthGain;
  engine.motionLfo = motionLfo;
  engine.motionDepthGain = motionDepthGain;
  engine.meterSplitter = meterSplitter;
  engine.meterAnalyserLeft = meterAnalyserLeft;
  engine.meterAnalyserRight = meterAnalyserRight;

  updateClipperCurve();
  applyAudioParams();
  startVisualizerLoop();
}

async function startNoise() {
  await ensureAudioEngine();

  if (!engine.context) {
    return;
  }

  const context = engine.context;
  const bufferPair = getNoiseBuffers(state.noiseType, context);
  const startTime = context.currentTime + 0.01;

  stopNoise();

  engine.sources = createSourcePair(context, bufferPair, startTime);
  applyAudioParams();
  engine.sourceMix.gain.cancelScheduledValues(context.currentTime);
  engine.sourceMix.gain.setValueAtTime(0, context.currentTime);
  engine.sourceMix.gain.linearRampToValueAtTime(1, startTime + 0.08);
  state.isPlaying = true;
  syncUi();
}

function stopNoise() {
  if (!engine.context) {
    state.isPlaying = false;
    return;
  }

  const sourcesToStop = engine.sources;
  engine.sources = [];

  const now = engine.context.currentTime;
  engine.sourceMix.gain.cancelScheduledValues(now);
  engine.sourceMix.gain.setValueAtTime(engine.sourceMix.gain.value || 1, now);
  engine.sourceMix.gain.linearRampToValueAtTime(0.0001, now + 0.06);

  window.clearTimeout(engine.fadeTimeout);
  engine.fadeTimeout = window.setTimeout(() => {
    for (const sourceState of sourcesToStop) {
      try {
        sourceState.source.stop();
      } catch {
        // Ignore stop races when switching buffers quickly.
      }
      sourceState.source.disconnect();
      sourceState.pan.disconnect();
      sourceState.gain.disconnect();
    }
  }, 90);

  state.isPlaying = false;
}

function createSourcePair(context, bufferPair, startTime) {
  return bufferPair.map((buffer, index) => {
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const gain = context.createGain();
    gain.gain.value = 0.5;

    const pan = context.createStereoPanner();
    source.connect(gain);
    gain.connect(pan);
    pan.connect(engine.sourceMix);

    const offset = buffer.duration * (index * 0.18 + Math.random() * 0.05);
    source.start(startTime, offset % buffer.duration);
    source.onended = () => {
      source.disconnect();
    };

    return { source, gain, pan };
  });
}

async function setNoiseType(type) {
  if (type === state.noiseType) {
    return;
  }

  state.noiseType = type;
  syncUi();

  if (state.isPlaying) {
    await startNoise();
  }
}

function applyPreset(presetId) {
  const preset = presets.find((item) => item.id === presetId);
  if (!preset) {
    return;
  }

  state.noiseType = preset.settings.noiseType;

  for (const definition of knobDefinitions) {
    state[definition.key] = preset.settings[definition.key];
  }

  state.filterBypassed = preset.settings.filterBypassed;
  state.softClip = preset.settings.softClip;

  if (state.isPlaying) {
    startNoise();
  }

  applyAudioParams();
  syncUi();
}

function resetControls() {
  state.noiseType = defaultSettings.noiseType;

  for (const definition of knobDefinitions) {
    state[definition.key] = defaultSettings[definition.key];
  }

  state.filterBypassed = defaultSettings.filterBypassed;
  state.softClip = defaultSettings.softClip;

  if (state.isPlaying) {
    startNoise();
  }

  applyAudioParams();
  syncUi();
}

function setSleepTimer(minutes) {
  state.sleepTimerMinutes = minutes;
  state.sleepTimerEndsAt = minutes > 0 ? Date.now() + minutes * 60_000 : 0;
  syncUi();
}

function setParam(key, value) {
  state[key] = value;
  applyAudioParams();
  syncUi();
}

function applyAudioParams() {
  if (!engine.context) {
    return;
  }

  const now = engine.context.currentTime;
  const maxFrequency = engine.context.sampleRate / 2 - 120;
  const lowCutFrequency = state.filterBypassed ? 20 : logScale(state.lowCut, 20, 2000);
  const highCutFrequency = state.filterBypassed ? maxFrequency : Math.min(logScale(state.highCut, 800, 20000), maxFrequency);
  const warmthDb = state.filterBypassed ? 0 : state.warmth * 10;
  const masterGain = Math.pow(state.volume, 1.6);
  const motionDepth = state.motion;
  const pulseDepth = state.pulse;

  engine.outputGain.gain.setTargetAtTime(masterGain, now, 0.03);
  engine.highpass.frequency.setTargetAtTime(lowCutFrequency, now, 0.03);
  engine.lowpass.frequency.setTargetAtTime(Math.max(highCutFrequency, lowCutFrequency + 40), now, 0.03);
  engine.lowShelf.gain.setTargetAtTime(warmthDb, now, 0.04);
  engine.highShelf.gain.setTargetAtTime(-warmthDb * 0.75, now, 0.04);
  engine.motionPanner.pan.setTargetAtTime(0, now, 0.04);
  engine.motionDepthGain.gain.setTargetAtTime(motionDepth, now, 0.03);
  engine.motionLfo.frequency.setTargetAtTime(state.motionRate, now, 0.03);
  engine.tremoloGain.gain.setTargetAtTime(1 - pulseDepth * 0.55, now, 0.03);
  engine.tremoloDepthGain.gain.setTargetAtTime(pulseDepth * 0.45, now, 0.03);
  engine.tremoloLfo.frequency.setTargetAtTime(state.pulseRate, now, 0.03);

  const spread = lerp(0, 0.98, state.width);
  if (engine.sources.length === 2) {
    engine.sources[0].pan.pan.setTargetAtTime(-spread, now, 0.03);
    engine.sources[1].pan.pan.setTargetAtTime(spread, now, 0.03);
  }

  updateClipperCurve();
}

function updateClipperCurve() {
  if (!engine.clipper) {
    return;
  }

  engine.clipper.curve = state.softClip ? createSoftClipCurve(2048, 2.6) : createPassthroughCurve(16);
  engine.clipper.oversample = state.softClip ? "4x" : "none";
}

function startVisualizerLoop() {
  cancelAnimationFrame(engine.animationFrame);

  const frequencyData = new Uint8Array(engine.analyser.frequencyBinCount);
  const scopeData = new Uint8Array(engine.analyser.fftSize);
  const meterLeft = new Float32Array(engine.meterAnalyserLeft.fftSize);
  const meterRight = new Float32Array(engine.meterAnalyserRight.fftSize);

  const render = () => {
    engine.animationFrame = requestAnimationFrame(render);

    if (!engine.analyser) {
      return;
    }

    updateSleepTimer();

    if (!state.freezeSpectrum) {
      engine.analyser.getByteFrequencyData(frequencyData);
      engine.analyser.getByteTimeDomainData(scopeData);
      drawSpectrum(frequencyData);
      drawScope(scopeData);
      updateReadouts(frequencyData, scopeData);
    }

    engine.meterAnalyserLeft.getFloatTimeDomainData(meterLeft);
    engine.meterAnalyserRight.getFloatTimeDomainData(meterRight);
    drawMeters(meterLeft, meterRight);
  };

  render();
}

function drawSpectrum(frequencyData) {
  const { width, height } = elements.spectrumCanvas;
  spectrumCtx.clearRect(0, 0, width, height);

  const gradient = spectrumCtx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "rgba(120, 240, 255, 0.95)");
  gradient.addColorStop(0.5, "rgba(155, 125, 255, 0.92)");
  gradient.addColorStop(1, "rgba(255, 211, 109, 0.95)");

  const barCount = 96;
  const step = Math.floor(frequencyData.length / barCount);
  const barWidth = width / barCount;

  for (let index = 0; index < barCount; index += 1) {
    const sampleIndex = Math.min(frequencyData.length - 1, index * step);
    const value = frequencyData[sampleIndex] / 255;
    const barHeight = Math.max(2, value * (height - 22));
    const x = index * barWidth + 1;
    const y = height - barHeight;

    spectrumCtx.fillStyle = gradient;
    spectrumCtx.fillRect(x, y, barWidth - 3, barHeight);
  }
}

function drawScope(scopeData) {
  const { width, height } = elements.scopeCanvas;
  scopeCtx.clearRect(0, 0, width, height);
  scopeCtx.strokeStyle = "rgba(120, 240, 255, 0.95)";
  scopeCtx.lineWidth = 2;
  scopeCtx.beginPath();

  for (let index = 0; index < scopeData.length; index += 1) {
    const x = (index / (scopeData.length - 1)) * width;
    const y = (scopeData[index] / 255) * height;
    if (index === 0) {
      scopeCtx.moveTo(x, y);
    } else {
      scopeCtx.lineTo(x, y);
    }
  }

  scopeCtx.stroke();
}

function updateReadouts(frequencyData, scopeData) {
  const nyquist = engine.context.sampleRate / 2;
  let maxIndex = 0;
  let maxValue = 0;
  for (let index = 0; index < frequencyData.length; index += 1) {
    if (frequencyData[index] > maxValue) {
      maxValue = frequencyData[index];
      maxIndex = index;
    }
  }

  const peakFrequency = (maxIndex / frequencyData.length) * nyquist;
  const peakDb = maxValue === 0 ? -Infinity : (maxValue / 255) * 60 - 60;
  elements.spectrumReadout.textContent = `${Math.round(peakFrequency)} Hz - ${formatDb(peakDb)}`;
  elements.peakReadout.textContent = formatDb(peakDb);

  let crossings = 0;
  for (let index = 1; index < scopeData.length; index += 1) {
    const wasBelow = scopeData[index - 1] < 128;
    const isAbove = scopeData[index] >= 128;
    if (wasBelow && isAbove) {
      crossings += 1;
    }
  }

  elements.waveReadout.textContent = crossings > 18 ? "Dense texture" : crossings > 10 ? "Energetic" : "Stable";
}

function drawMeters(leftSamples, rightSamples) {
  const left = computeRms(leftSamples);
  const right = computeRms(rightSamples);

  elements.meterLeft.style.width = `${Math.round(left * 100)}%`;
  elements.meterRight.style.width = `${Math.round(right * 100)}%`;
}

function updateSleepTimer() {
  if (!state.sleepTimerEndsAt || !engine.context || !state.isPlaying) {
    return;
  }

  const remainingMs = state.sleepTimerEndsAt - Date.now();
  if (remainingMs <= 0) {
    state.sleepTimerEndsAt = 0;
    state.sleepTimerMinutes = 0;
    stopNoise();
    syncUi();
    return;
  }

  const remainingSeconds = Math.ceil(remainingMs / 1000);
  if (remainingSeconds <= 15) {
    const fadeValue = clamp(remainingSeconds / 15, 0, 1);
    engine.outputGain.gain.setTargetAtTime(Math.pow(state.volume, 1.6) * fadeValue, engine.context.currentTime, 0.1);
  }

  elements.sleepTimerStatus.textContent = formatRemainingTime(remainingSeconds);
}

function syncUi() {
  elements.engineStatus.textContent = state.isPlaying ? "Running" : engine.context ? "Ready" : "Idle";
  elements.powerButton.textContent = state.isPlaying ? "Stop Audio" : "Start Audio";
  elements.currentNoiseType.textContent = titleCase(state.noiseType);
  elements.sleepTimerStatus.textContent = getSleepTimerStatusText();

  elements.bypassFilterButton.textContent = state.filterBypassed ? "Filter Bypassed" : "Filter Active";
  elements.softClipButton.textContent = state.softClip ? "Soft Clip On" : "Soft Clip Off";
  elements.bypassFilterButton.classList.toggle("is-active", !state.filterBypassed);
  elements.softClipButton.classList.toggle("is-active", state.softClip);

  for (const button of elements.noiseTypeGroup.querySelectorAll("[data-noise-type]")) {
    button.classList.toggle("is-active", button.dataset.noiseType === state.noiseType);
  }

  for (const button of elements.timerButtons.querySelectorAll("[data-minutes]")) {
    button.classList.toggle("is-active", Number(button.dataset.minutes) === state.sleepTimerMinutes);
  }

  for (const definition of knobDefinitions) {
    const ref = knobRefs.get(definition.key);
    if (!ref) {
      continue;
    }

    const value = state[definition.key];
    const normalized = (value - definition.min) / (definition.max - definition.min);
    const angle = lerp(-140, 140, normalized);
    ref.valueNode.textContent = definition.format(value);
    ref.indicator.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
    ref.shell.setAttribute("aria-valuenow", String(value));
    ref.shell.setAttribute("aria-valuetext", definition.format(value));
  }
}

function drawIdleVisuals() {
  spectrumCtx.fillStyle = "rgba(120, 240, 255, 0.08)";
  scopeCtx.strokeStyle = "rgba(120, 240, 255, 0.18)";

  for (let index = 0; index < 26; index += 1) {
    const x = (index / 26) * elements.spectrumCanvas.width;
    const height = 20 + Math.sin(index * 0.4) * 10 + index * 1.4;
    spectrumCtx.fillRect(x, elements.spectrumCanvas.height - height, 7, height);
  }

  scopeCtx.beginPath();
  for (let index = 0; index < elements.scopeCanvas.width; index += 1) {
    const y = elements.scopeCanvas.height / 2 + Math.sin(index * 0.02) * 20;
    if (index === 0) {
      scopeCtx.moveTo(index, y);
    } else {
      scopeCtx.lineTo(index, y);
    }
  }
  scopeCtx.stroke();
}

function getNoiseBuffers(type, context) {
  const cacheKey = `${type}:${context.sampleRate}`;
  if (noiseBufferCache.has(cacheKey)) {
    return noiseBufferCache.get(cacheKey);
  }

  const duration = 24;
  const frameCount = Math.floor(context.sampleRate * duration);
  const buffers = [0, 1].map((seedIndex) => {
    const buffer = context.createBuffer(1, frameCount, context.sampleRate);
    const channelData = buffer.getChannelData(0);
    fillNoiseBuffer(channelData, type, seedIndex + 1);
    return buffer;
  });

  noiseBufferCache.set(cacheKey, buffers);
  return buffers;
}

function fillNoiseBuffer(channelData, type, seed) {
  const random = mulberry32(seed * 99991 + 17);

  if (type === "white") {
    for (let index = 0; index < channelData.length; index += 1) {
      channelData[index] = random() * 2 - 1;
    }
    return;
  }

  if (type === "pink") {
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let index = 0; index < channelData.length; index += 1) {
      const white = random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      const sample = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      b6 = white * 0.115926;
      channelData[index] = sample * 0.11;
    }
    return;
  }

  let lastOutput = 0;
  for (let index = 0; index < channelData.length; index += 1) {
    const white = random() * 2 - 1;
    lastOutput = (lastOutput + white * 0.02) / 1.02;
    channelData[index] = clamp(lastOutput * 3.2, -1, 1);
  }
}

function createSoftClipCurve(size, amount) {
  const curve = new Float32Array(size);
  for (let index = 0; index < size; index += 1) {
    const x = (index / (size - 1)) * 2 - 1;
    curve[index] = Math.tanh(amount * x) / Math.tanh(amount);
  }
  return curve;
}

function createPassthroughCurve(size) {
  const curve = new Float32Array(size);
  for (let index = 0; index < size; index += 1) {
    curve[index] = (index / (size - 1)) * 2 - 1;
  }
  return curve;
}

function computeRms(samples) {
  let total = 0;
  for (let index = 0; index < samples.length; index += 1) {
    total += samples[index] * samples[index];
  }
  return clamp(Math.sqrt(total / samples.length) * 1.75, 0, 1);
}

function formatDb(value) {
  if (!Number.isFinite(value)) {
    return "-inf dB";
  }
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)} dB`;
}

function getSleepTimerStatusText() {
  if (!state.sleepTimerEndsAt) {
    return state.sleepTimerMinutes > 0 ? `${state.sleepTimerMinutes}m armed` : "Off";
  }

  const remainingSeconds = Math.max(0, Math.ceil((state.sleepTimerEndsAt - Date.now()) / 1000));
  return formatRemainingTime(remainingSeconds);
}

function formatRemainingTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function logScale(normalized, min, max) {
  return min * Math.pow(max / min, clamp(normalized, 0, 1));
}

function snapValue(value, step, min, max) {
  const steps = Math.round((value - min) / step);
  return clamp(min + steps * step, min, max);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(start, end, t) {
  return start + (end - start) * t;
}

function mulberry32(seed) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let next = Math.imul(t ^ (t >>> 15), t | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}
