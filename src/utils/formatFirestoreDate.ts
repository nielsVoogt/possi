export const formatFirestoreDate = (firestoreTimestamp: {
  seconds: number;
  nanoseconds: number;
}) => {
  const date = new Date(
    firestoreTimestamp.seconds * 1000 + firestoreTimestamp.nanoseconds / 1e6,
  );

  return date.toLocaleDateString("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};
