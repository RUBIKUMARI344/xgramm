import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { createUserProfile } from "../utils/createUserProfile";

function PhoneLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [error, setError] = useState("");

  // Enable test mode for phone auth on localhost/dev
  useEffect(() => {
    if (auth && process.env.NODE_ENV !== "production") {
      try {
        // Correct property path for SDK v9+
        auth.settings.appVerificationDisabledForTesting = true;
      } catch {
        // ignore
      }
    }
  }, []);

  // Initialize reCAPTCHA only once and return the verifier
  const getRecaptcha = async () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => {
            // reCAPTCHA solved automatically for invisible
          },
        }
      );
      await window.recaptchaVerifier.render();
    }
    return window.recaptchaVerifier;
  };

  const resetRecaptcha = () => {
    try {
      window.recaptchaVerifier?.clear();
    } catch {
      // ignore
    } finally {
      delete window.recaptchaVerifier;
    }
  };

  // Handle Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^\+\d{10,15}$/.test(phone)) {
      setError("कृपया सही फोन नंबर डालें (उदा. +91XXXXXXXXXX)");
      return;
    }

    try {
      const appVerifier = await getRecaptcha();
      const confirmation = await signInWithPhoneNumber(auth, phone, appVerifier);
      setConfirmationResult(confirmation);
    } catch (err) {
      resetRecaptcha();
      setError(err?.message || "OTP भेजने में समस्या आई।");
    }
  };

  // Handle Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");

    if (!otp || !confirmationResult) {
      setError("OTP दर्ज करें");
      return;
    }

    try {
      const result = await confirmationResult.confirm(otp);
      // User is signed in -> create/update profile
      await createUserProfile(result.user);

      alert("Login Success: " + result.user.phoneNumber);
      setOtp("");
      setPhone(result.user.phoneNumber || "");
      setConfirmationResult(null);
      resetRecaptcha();
    } catch (err) {
      setError(err?.message || "गलत या एक्सपायर OTP। फिर से कोशिश करें।");
      resetRecaptcha();
    }
  };

  return (
    <div style={{ maxWidth: 360, margin: "auto", padding: 20 }}>
      <h2>Login with Mobile Number</h2>
      <form onSubmit={confirmationResult ? handleVerifyOtp : handleSendOtp}>
        <div>
          <input
            type="text"
            placeholder="Enter phone number (+91XXXXXXXXXX)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={!!confirmationResult}
            style={{ width: "100%", padding: 8, marginBottom: 12 }}
          />
        </div>
        {confirmationResult && (
          <div>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={{ width: "100%", padding: 8, marginBottom: 12 }}
            />
          </div>
        )}
        <div id="recaptcha-container"></div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            background: "#0095f6",
            color: "#fff",
            border: "none",
            borderRadius: 4,
          }}
        >
          {confirmationResult ? "Verify OTP" : "Send OTP"}
        </button>
        {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
      </form>
    </div>
  );
}

export default PhoneLogin;