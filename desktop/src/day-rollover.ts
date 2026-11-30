/** Session-only: launching the app never counts as crossing midnight. */
export class DayRollover {
    private observed: string;
    private pending: string | null = null;
    constructor(today: string) { this.observed = today; }
    observe(today: string): string | null {
        if (today > this.observed) this.pending = today;
        if (today < this.observed) this.pending = null;
        this.observed = today;
        return this.pending;
    }
    dismiss() { this.pending = null; }
}
