export const formatFirestoreDate = (firestoreTimestamp: {
  seconds: number;
  nanoseconds: number;
}) => {
  const date = new Date(
    firestoreTimestamp.seconds * 1000 + firestoreTimestamp.nanoseconds / 1e6
  );
  return date.toLocaleDateString();
};
