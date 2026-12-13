/**
 * Timestamp-based Pomodoro timer state machine.
 * Uses wall-clock timestamps so elapsed time stays accurate across
 * backgrounding, CPU load, or delayed render frames.
 */
export class PomodoroTimer {
    workMs;
    breakMs;
    session = "work";
    isRunning = false;
    remainingMs;
    lastTickAt = null;
    onComplete;
    constructor(config, onComplete) {
        this.workMs = Math.round(config.workMinutes * 60 * 1000);
        this.breakMs = Math.round(config.breakMinutes * 60 * 1000);
        this.remainingMs = this.workMs;
        this.onComplete = onComplete;
    }
    start() {
        if (this.isRunning)
            return;
        this.isRunning = true;
        this.lastTickAt = Date.now();
    }
    pause() {
        if (!this.isRunning)
            return;
        this.sync();
        this.isRunning = false;
        this.lastTickAt = null;
    }
    toggle() {
        if (this.isRunning) {
            this.pause();
        }
        else {
            this.start();
        }
    }
    skip() {
        const nextSession = this.session === "work" ? "break" : "work";
        this.session = nextSession;
        this.isRunning = false;
        this.lastTickAt = null;
        this.remainingMs = this.getSessionDurationMs(nextSession);
    }
    tick() {
        this.sync();
        return this.getSnapshot();
    }
    getSnapshot() {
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
    getSessionDurationMs(session) {
        return session === "work" ? this.workMs : this.breakMs;
    }
    sync() {
        if (!this.isRunning || this.lastTickAt === null) {
            return;
        }
        const now = Date.now();
        const delta = Math.max(0, now - this.lastTickAt);
        this.lastTickAt = now;
        this.remainingMs = Math.max(0, this.remainingMs - delta);
        if (this.remainingMs === 0) {
            const completedSession = this.session;
            const nextSession = completedSession === "work" ? "break" : "work";
            this.session = nextSession;
            this.isRunning = false;
            this.lastTickAt = null;
            this.remainingMs = this.getSessionDurationMs(nextSession);
            this.onComplete?.(completedSession, nextSession);
        }
    }
}
export function formatRemainingTime(remainingMs) {
    const totalSeconds = Math.ceil(Math.max(0, remainingMs) / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
