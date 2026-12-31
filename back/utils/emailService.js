const sendEmail = async (email, subject, html) => {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Personal Finance", email: process.env.EMAIL_USER },
      to: [{ email }],
      subject,
      htmlContent: html,
    }),
  });

  if (!response.ok) {
    const { message } = await response.json();
    throw new Error(`Email was not sent: ${message}`);
  }
};

export default sendEmail;
