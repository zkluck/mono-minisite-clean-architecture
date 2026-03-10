interface TrackerInitOptions {
  appName: string;
  enabled: boolean;
  trackKey: string;
}

class Tracker {
  private enabled = false;
  private appName = "";
  private trackKey = "";

  init(options: TrackerInitOptions) {
    this.enabled = options.enabled;
    this.appName = options.appName;
    this.trackKey = options.trackKey;

    if (this.enabled) {
      console.info("[tracker:init]", {
        appName: this.appName,
        trackKey: this.trackKey,
      });
    }
  }

  track(eventId: string, payload: Record<string, unknown> = {}) {
    if (!this.enabled) {
      return;
    }

    console.info("[tracker:event]", {
      appName: this.appName,
      eventId,
      payload,
    });
  }
}

export const tracker = new Tracker();

