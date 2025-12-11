// Text-to-Speech utility dengan berbagai opsi
export class SpeechService {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.utterance = null;
    this.isSpeaking = false;
    this.currentVoice = null;
    this.rate = 1.0;
    this.pitch = 1.0;
    this.volume = 1.0;
    this.language = 'id-ID';
  }

  // Get available voices
  getVoices() {
    return new Promise((resolve) => {
      let voices = this.synthesis.getVoices();
      if (voices.length > 0) {
        resolve(voices);
      } else {
        this.synthesis.onvoiceschanged = () => {
          voices = this.synthesis.getVoices();
          resolve(voices);
        };
      }
    });
  }

  // Get Indonesian voices
  async getIndonesianVoices() {
    const voices = await this.getVoices();
    return voices.filter(voice => 
      voice.lang.includes('id') || 
      voice.name.toLowerCase().includes('indonesia') ||
      voice.name.toLowerCase().includes('indonesian')
    );
  }

  // Set voice
  async setVoice(voiceName = null) {
    const voices = await this.getVoices();
    if (voiceName) {
      this.currentVoice = voices.find(v => v.name === voiceName) || voices[0];
    } else {
      // Try to find Indonesian voice first
      const indonesianVoices = await this.getIndonesianVoices();
      this.currentVoice = indonesianVoices[0] || voices.find(v => v.lang.includes('id')) || voices[0];
    }
  }

  // Set speech parameters
  setRate(rate) {
    this.rate = Math.max(0.1, Math.min(2, rate));
  }

  setPitch(pitch) {
    this.pitch = Math.max(0, Math.min(2, pitch));
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  setLanguage(lang) {
    this.language = lang;
  }

  // Speak text
  async speak(text, options = {}) {
    if (this.isSpeaking) {
      this.stop();
    }

    return new Promise(async (resolve, reject) => {
      try {
        await this.setVoice(options.voice);
        
        this.utterance = new SpeechSynthesisUtterance(text);
        this.utterance.voice = this.currentVoice;
        this.utterance.rate = options.rate || this.rate;
        this.utterance.pitch = options.pitch || this.pitch;
        this.utterance.volume = options.volume || this.volume;
        this.utterance.lang = options.lang || this.language;

        this.utterance.onstart = () => {
          this.isSpeaking = true;
          if (options.onStart) options.onStart();
        };

        this.utterance.onend = () => {
          this.isSpeaking = false;
          if (options.onEnd) options.onEnd();
          resolve();
        };

        this.utterance.onerror = (error) => {
          this.isSpeaking = false;
          if (options.onError) options.onError(error);
          reject(error);
        };

        this.synthesis.speak(this.utterance);
      } catch (error) {
        this.isSpeaking = false;
        reject(error);
      }
    });
  }

  // Stop speaking
  stop() {
    if (this.synthesis.speaking) {
      this.synthesis.cancel();
      this.isSpeaking = false;
    }
  }

  // Pause speaking
  pause() {
    if (this.synthesis.speaking && !this.synthesis.paused) {
      this.synthesis.pause();
    }
  }

  // Resume speaking
  resume() {
    if (this.synthesis.paused) {
      this.synthesis.resume();
    }
  }

  // Check if speaking
  getIsSpeaking() {
    return this.isSpeaking;
  }
}

// Export singleton instance
export const speechService = new SpeechService();

