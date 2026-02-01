class VoiceService {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis;
    this.voices = [];
    this.callbacks = {};

    this.isSpeaking = false;
    this.isListening = false;
    this.shouldRestart = false;

    this.init();
  }

  // =====================
  // INIT
  // =====================
  init() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    this.recognition = new SpeechRecognition();
    this.recognition.lang = "en-US";
    this.recognition.interimResults = false;
    this.recognition.continuous = false;

    // =====================
    // EVENTS
    // =====================
    this.recognition.onstart = () => {
      this.isListening = true;
      this.callbacks.onStart?.();
    };

    this.recognition.onresult = (event) => {
      const text = event?.results?.[0]?.[0]?.transcript;
      if (text) {
        this.shouldRestart = false;
        this.callbacks.onResult?.(text.trim());
      }
    };

    this.recognition.onerror = (event) => {
      this.isListening = false;

      // Common Chrome errors → recover automatically
      if (
        event.error === "no-speech" ||
        event.error === "aborted" ||
        event.error === "network"
      ) {
        this.safeRestart();
        return;
      }

      this.callbacks.onError?.("Voice recognition error. Please try again.");
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.callbacks.onEnd?.();

      if (this.shouldRestart && !this.isSpeaking) {
        this.safeRestart();
      }
    };

    // =====================
    // LOAD VOICES
    // =====================
    const loadVoices = () => {
      const list = this.synthesis?.getVoices?.() || [];
      if (list.length) this.voices = list;
    };

    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  // =====================
  // SUPPORT
  // =====================
  isSupported() {
    return {
      recognition: !!this.recognition,
      synthesis: !!this.synthesis
    };
  }

  setCallbacks(callbacks) {
    this.callbacks = callbacks || {};
  }

  // =====================
  // LISTEN
  // =====================
  startListening() {
    if (!this.recognition || this.isListening || this.isSpeaking) return;

    this.shouldRestart = true;

    try {
      this.recognition.start();
    } catch {}
  }

  stopListening() {
    this.shouldRestart = false;
    try {
      this.recognition?.stop();
    } catch {}
  }

  safeRestart() {
    if (this.isSpeaking) return;

    this.stopListening();

    setTimeout(() => {
      if (!this.isListening && !this.isSpeaking) {
        try {
          this.shouldRestart = true;
          this.recognition.start();
        } catch {}
      }
    }, 600);
  }

  // =====================
  // SPEAK
  // =====================
  speak(text) {
    return new Promise((resolve) => {
      if (!this.synthesis || !text?.trim()) return resolve();

      try {
        this.stopListening();
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        utterance.voice =
          this.voices.find(v => v.lang.startsWith("en")) || this.voices[0];

        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => {
          this.isSpeaking = true;
        };

        utterance.onend = () => {
          this.isSpeaking = false;
          resolve();
        };

        utterance.onerror = () => {
          this.isSpeaking = false;
          resolve();
        };

        this.synthesis.speak(utterance);
      } catch {
        this.isSpeaking = false;
        resolve();
      }
    });
  }

  stopSpeaking() {
    try {
      this.synthesis?.cancel();
    } catch {}
    this.isSpeaking = false;
  }

  cleanup() {
    this.shouldRestart = false;
    this.stopListening();
    this.stopSpeaking();
  }
}

export default new VoiceService();
