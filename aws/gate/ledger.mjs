// What the code runner costs, counted by ourselves. AWS's own numbers can be a day late, which is too late to stop in time.
// Prices: Tokyo, December 2026, in dollars. Counted as if AWS gave nothing for free, so the real bill is always lower.
export const PRICE = {
  gbSecond: 0.0000166667, // Lambda, for each GB of memory and second
  request: 0.0000002, // one Lambda call
  write: 0.000000715, // one write to the table
  gbOut: 0.114, // data sent to visitors
};
/** Money is counted in billionths of a dollar, so there are no fractions. */
export const nano = (dollars) => Math.ceil(dollars * 1e9);

export const time = (ms, mb) => (Math.ceil(ms) / 1000) * (mb / 1024) * PRICE.gbSecond;
/** The most that one run can cost: the runner and the gate both busy until their time is up, and the largest answer. */
export const most = ({ runnerMs, runnerMb, gateMb }) => time(runnerMs + 3000, runnerMb) + time(runnerMs + 5000, gateMb) + 2 * PRICE.request + 4 * PRICE.write + 0.006 * PRICE.gbOut;
/** What one run did cost, a little rounded up. */
export const cost = ({ runMs, runnerMb, gateMb, bytes }) => time(runMs, runnerMb) + time(runMs + 50, gateMb) + 2 * PRICE.request + 4 * PRICE.write + (bytes / 1e9) * PRICE.gbOut;
/** What a request costs that is turned away. */
export const refused = (ms, gateMb) => time(ms + 5, gateMb) + PRICE.request + (2000 / 1e9) * PRICE.gbOut;
export const month = (now) => new Date(now).toISOString().slice(0, 7);
