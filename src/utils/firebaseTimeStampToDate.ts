interface FirebaseTimestamp {
  seconds: number;
  nanoseconds: number;
}

export const firebasTimeStampToDate = (timestamp: FirebaseTimestamp): Date => {
  return new Date(timestamp.seconds * 1000 + timestamp.nanoseconds / 1e6);
};
