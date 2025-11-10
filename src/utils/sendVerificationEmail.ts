export const sendVerificationEmail = async (email: unknown) => {
  try {
    // Call the Firebase Function
    const response = await fetch(
      // TODO: change to your region and project
      "http://127.0.0.1:5001/possi-16d17/us-central1/sendVerificationEmail",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to send verification email");
    }

    // Handle success
    console.log("Verification email sent successfully");
    return data;
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw error;
  }
};
