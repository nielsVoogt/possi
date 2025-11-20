import type { Timestamp } from "firebase/firestore";

export const toDateString = (timestamp: Timestamp) =>
  new Date(timestamp.seconds * 1000 + timestamp.nanoseconds / 1e6)
    .toISOString()
    .slice(0, 16) // YYYY-MM-DDTHH:mm
    .replace("T", " ");
