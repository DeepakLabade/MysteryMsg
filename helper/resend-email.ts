import { verifyCodeEmail } from "@/email/verify-code-email";
import resend from "@/lib/resend";

export async function sendVerificationEmail({
  username,
  email,
  verifyCode,
}: {
  username: string;
  email: string;
  verifyCode: string;
}) {
  try {

      const { data, error } = await resend.emails.send({
          from: "onboarding@resend.dev",
          to: email,
          subject: "MysteryMsg | Verification Code",
          react: verifyCodeEmail({username, OTP:verifyCode})          
      });

      if (error) {
        console.log("error while sending email: " + error)
          return Response.json({
              msg: "error while sending email",
              error
          })
      }

      return Response.json({
          msg: "email sends successfully",
          data
      });

  } catch (error) {
    console.error("error while sending email: " + error);
    return Response.json(
      {
        msg: "error while sending email",
        error,
      },
      {
        status: 500,
      }
    );
  }
}
