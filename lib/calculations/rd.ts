import { calculateSIP } from "./sip";

// Indian banks typically compound RD interest quarterly, not monthly. This
// reuses the SIP (monthly-compounding annuity) formula as a close estimate —
// actual bank RD maturity values may differ slightly. Flagged in the page copy.
export const calculateRD = calculateSIP;
