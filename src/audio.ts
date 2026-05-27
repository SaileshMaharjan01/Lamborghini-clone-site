// Web Audio API engine noise synthesizer to deliver high-quality physical exhaust simulators.
// Creates visceral revving sounds that respond directly to the UI accelerator states.

class EngineSynthesizer {
  private ctx: AudioContext | null = null;
  private primaryOsc: OscillatorNode | null = null;
  private subOsc: OscillatorNode | null = null;
  private noiseNode: AudioWorkletNode | ScriptProcessorNode | null = null;
  private mainGain: GainNode | null = null; 
  private filter: BiquadFilterNode | null = null;
  private isRunning: boolean = false;
  private currentRPM: number = 1000;
  private idleInterval: any = null;

  public init() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    } catch (e) {
      console.error("Web Audio API not supported in this frame environment.", e);
    }
  }

  public async startEngine(modelId: string) {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    if (this.isRunning) return;
    
    // Create Nodes
    this.mainGain = this.ctx.createGain();
    this.mainGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.mainGain.gain.linearRampToValueAtTime(0.4, this.ctx.currentTime + 0.1); // Startup roar volume spike
    this.mainGain.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 0.8); // Drop down to rumble idle
    
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.setValueAtTime(350, this.ctx.currentTime); // Deep bass roar rumble
    this.filter.Q.setValueAtTime(3.5, this.ctx.currentTime);

    // Primary low exhaust frequency
    this.primaryOsc = this.ctx.createOscillator();
    this.primaryOsc.type = "sawtooth";
    
    // Sub bass cylinder resonance
    this.subOsc = this.ctx.createOscillator();
    this.subOsc.type = "sawtooth";

    const baseFrequency = modelId === "temerario" ? 38 : modelId === "revuelto" ? 32 : 44; // V10 has characteristic higher metallic scream, V12 has deep heavy displacement rumble, V8 has heavy twin turbo chug
    
    this.primaryOsc.frequency.setValueAtTime(baseFrequency, this.ctx.currentTime);
    this.subOsc.frequency.setValueAtTime(baseFrequency / 2, this.ctx.currentTime);

    // Setup connectivity
    this.primaryOsc.connect(this.filter);
    this.subOsc.connect(this.filter);
    
    // Create combustion rattle / exhaust crackle using script processor for maximum support
    if (this.ctx.createScriptProcessor) {
      try {
        const scriptNode = this.ctx.createScriptProcessor(4096, 0, 1);
        scriptNode.onaudioprocess = (e) => {
          const outputBuffer = e.outputBuffer.getChannelData(0);
          for (let i = 0; i < outputBuffer.length; i++) {
            // High-pass crackle and pop spikes
            const rand = Math.random() * 2 - 1;
            const threshold = 0.985;
            outputBuffer[i] = rand > threshold ? (rand - threshold) * 8.0 : 0;
          }
        };
        const crackleGain = this.ctx.createGain();
        crackleGain.gain.setValueAtTime(0.015, this.ctx.currentTime);
        scriptNode.connect(crackleGain);
        crackleGain.connect(this.mainGain);
        this.noiseNode = scriptNode;
      } catch (err) {
        console.warn("ScriptProcessor script error: ", err);
      }
    }

    this.filter.connect(this.mainGain);
    this.mainGain.connect(this.ctx.destination);

    this.primaryOsc.start(0);
    this.subOsc.start(0);
    this.isRunning = true;
    this.currentRPM = 1000;

    // Apply startup RPM flare
    this.revTo(3500, 0.15);
    setTimeout(() => {
      this.revTo(1000, 0.6);
    }, 180);

    // Simulated exhaust fluctuation idle
    this.idleInterval = setInterval(() => {
      if (!this.isRunning || !this.primaryOsc || !this.subOsc || !this.ctx) return;
      const rpmFluctuation = Math.sin(this.ctx.currentTime * 12) * 45;
      const currentBaseHz = (baseFrequency * (this.currentRPM + rpmFluctuation)) / 1000;
      this.primaryOsc.frequency.setValueAtTime(currentBaseHz, this.ctx.currentTime);
      this.subOsc.frequency.setValueAtTime(currentBaseHz * 0.5, this.ctx.currentTime);
      
      this.filter!.frequency.setValueAtTime(250 + (this.currentRPM / 6), this.ctx.currentTime);
    }, 50);
  }

  public revTo(targetRPM: number, durationSeconds: number) {
    if (!this.isRunning || !this.ctx) return;
    this.currentRPM = targetRPM;
    const now = this.ctx.currentTime;
    
    // Drive gain and filter up as revs increase
    if (this.mainGain && this.filter) {
      const volumeRatio = 0.18 + (targetRPM - 1000) / 9000 * 0.22;
      const filterRatio = 350 + (targetRPM - 1000) / 9000 * 1800;
      this.mainGain.gain.linearRampToValueAtTime(volumeRatio, now + durationSeconds);
      this.filter.frequency.exponentialRampToValueAtTime(filterRatio, now + durationSeconds);
    }
  }

  public revMax(modelId: string) {
    if (!this.isRunning) return;
    const maxRpm = modelId === "temerario" ? 10000 : modelId === "revuelto" ? 9500 : 7200;
    this.revTo(maxRpm, 0.25);
    
    // Simulate backfire / downshift pop shortly after letting go
    setTimeout(() => {
      this.crackleBackfire();
      this.revTo(1100, 0.7);
    }, 450);
  }

  private crackleBackfire() {
    if (!this.isRunning || !this.ctx || !this.mainGain) return;
    // Deliver rapid high-amplitude bursts of backfire pops
    const now = this.ctx.currentTime;
    const crunchGain = this.ctx.createGain();
    const crunchOsc = this.ctx.createOscillator();
    
    crunchOsc.type = "sawtooth";
    crunchOsc.frequency.setValueAtTime(120, now);
    
    crunchGain.gain.setValueAtTime(0, now);
    crunchGain.gain.linearRampToValueAtTime(0.35, now + 0.02);
    crunchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15); // sharp pop
    
    crunchOsc.connect(crunchGain);
    crunchGain.connect(this.ctx.destination);
    
    crunchOsc.start(now);
    crunchOsc.stop(now + 0.16);
  }

  public stopEngine() {
    if (this.idleInterval) {
      clearInterval(this.idleInterval);
      this.idleInterval = null;
    }

    if (!this.isRunning) return;

    const fadeTime = 0.45;
    if (this.mainGain && this.ctx) {
      this.mainGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + fadeTime);
    }

    setTimeout(() => {
      try {
        if (this.primaryOsc) { this.primaryOsc.stop(); this.primaryOsc.disconnect(); this.primaryOsc = null; }
        if (this.subOsc) { this.subOsc.stop(); this.subOsc.disconnect(); this.subOsc = null; }
        if (this.noiseNode) { this.noiseNode.disconnect(); this.noiseNode = null; }
        if (this.filter) { this.filter.disconnect(); this.filter = null; }
        if (this.mainGain) { this.mainGain.disconnect(); this.mainGain = null; }
      } catch (e) {
        // Safe fail
      }
      this.isRunning = false;
    }, fadeTime * 1000 + 50);
  }

  public getEngineRunning(): boolean {
    return this.isRunning;
  }
}

export const engineSynth = new EngineSynthesizer();
