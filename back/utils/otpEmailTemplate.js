const otpEmailTemplate = (otpCode) => `
<div style="background-color: #f8f4f0; padding: 40px 16px; font-family: 'Public Sans', Arial, Helvetica, sans-serif;">
  <div style="max-width: 480px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden;">

    <div style="background-color: #201f24; padding: 24px 32px;">
      <p style="margin: 0; color: #ffffff; font-size: 20px; font-weight: bold;">Personal Finance</p>
    </div>

    <div style="padding: 32px;">
      <h1 style="margin: 0 0 12px; color: #201f24; font-size: 28px; line-height: 1.2;">Reset your password</h1>
      <p style="margin: 0 0 24px; color: #696868; font-size: 14px; line-height: 1.5;">
        Use this code to set a new password for your account:
      </p>

      <div style="background-color: #f8f4f0; border-left: 4px solid #277c78; border-radius: 8px; padding: 20px; text-align: center;">
        <span style="color: #201f24; font-size: 32px; font-weight: bold; letter-spacing: 8px;">${otpCode}</span>
      </div>

      <p style="margin: 24px 0 0; color: #201f24; font-size: 14px; font-weight: bold; line-height: 1.5;">
        This code expires in 10 minutes.
      </p>

      <p style="margin: 24px 0 0; padding-top: 24px; border-top: 1px solid #f2f2f2; color: #696868; font-size: 12px; line-height: 1.5;">
        If you didn't ask to reset your password, you can ignore this email. Don't share this code with anyone.
      </p>
    </div>

  </div>
</div>
`;

export default otpEmailTemplate;
