export type SessionType = "work" | "break";

export interface TimerConfig {
  workMinutes: number;
  breakMinutes: number;
}

export interface TimerSnapshot {
  session: SessionType;
  isRunning: boolean;
  remainingMs: number;
  totalMs: number;
  progress: number;
  isLastThirtySeconds: boolean;
}

/**
 * Timestamp-based Pomodoro timer state machine.
 * Uses wall-clock timestamps so elapsed time stays accurate across
 * backgrounding, CPU load, or delayed render frames.
 */
export class PomodoroTimer {
  private readonly workMs: number;
  private readonly breakMs: number;
  private session: SessionType = "work";
  private isRunning = false;
  private remainingMs: number;
  private lastTickAt: number | null = null;
  private onComplete?: (completedSession: SessionType, nextSession: SessionType) => void;

  constructor(
    config: TimerConfig,
    onComplete?: (completedSession: SessionType, nextSession: SessionType) => void,
  ) {
    this.workMs = Math.round(config.workMinutes * 60 * 1000);
    this.breakMs = Math.round(config.breakMinutes * 60 * 1000);
    this.remainingMs = this.workMs;
    this.onComplete = onComplete;
  }

  public start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTickAt = Date.now();
  }

  public pause(): void {
    if (!this.isRunning) return;
    this.sync();
    this.isRunning = false;
    this.lastTickAt = null;
  }

  public toggle(): void {
    if (this.isRunning) {
      this.pause();
    } else {
      this.start();
    }
  }

  public skip(): void {
    const nextSession: SessionType = this.session === "work" ? "break" : "work";
    this.session = nextSession;
    this.isRunning = false;
    this.lastTickAt = null;
    this.remainingMs = this.getSessionDurationMs(nextSession);
  }

  public tick(): TimerSnapshot {
    this.sync();
    return this.getSnapshot();
  }

  public getSnapshot(): TimerSnapshot {
    const totalMs = this.getSessionDurationMs(this.session);
    const clampedRemaining = Math.max(0, Math.min(totalMs, this.remainingMs));
    const elapsedMs = totalMs - clampedRemaining;
    const progress = totalMs > 0 ? elapsedMs / totalMs : 0;

    return {
      session: this.session,
      isRunning: this.isRunning,
      remainingMs: clampedRemaining,
      totalMs,
      progress,
      isLastThirtySeconds: clampedRemaining > 0 && clampedRemaining <= 30_000,
    };
  }

  private getSessionDurationMs(session: SessionType): number {
    return session === "work" ? this.workMs : this.breakMs;
  }

  private sync(): void {
    if (!this.isRunning || this.lastTickAt === null) {
      return;
    }

    const now = Date.now();
    const delta = Math.max(0, now - this.lastTickAt);
    this.lastTickAt = now;
    this.remainingMs = Math.max(0, this.remainingMs - delta);

    if (this.remainingMs === 0) {
      const completedSession = this.session;
      const nextSession: SessionType = completedSession === "work" ? "break" : "work";
      this.session = nextSession;
      this.isRunning = false;
      this.lastTickAt = null;
      this.remainingMs = this.getSessionDurationMs(nextSession);
      this.onComplete?.(completedSession, nextSession);
    }
  }
}

export function formatRemainingTime(remainingMs: number): string {
  const totalSeconds = Math.ceil(Math.max(0, remainingMs) / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
