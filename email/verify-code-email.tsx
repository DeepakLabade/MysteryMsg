import { Html } from "@react-email/components";

export async function verifyCodeEmail({username, OTP}: {username: string, OTP: string}) {
    return (
      <>
        <Html>
          <title>MysteryMessage | Verification Code</title>
          <main>
            <div>
              <h2>
                Hii <b>{username}</b>, welcome to MysteryMessage, our pleasure
                you joined us.
                        </h2>
                        <p>your verification code is {OTP}</p>
            </div>
          </main>
        </Html>
      </>
    );
}