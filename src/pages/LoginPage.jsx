import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DEMO_VALID_PHONE = "+254712345678";
const KENYA_PHONE_REGEX = /^\+254\d{9}$/;

function validatePhone(value) {
  const trimmed = value.trim();

  if (!trimmed) {
    return "Phone number is required.";
  }

  if (!trimmed.startsWith("+254")) {
    return "Phone number must start with the country code +254 (e.g., +254712345678).";
  }

  if (!KENYA_PHONE_REGEX.test(trimmed)) {
    return "Enter a valid +254 phone number with 9 digits after the country code.";
  }

  return "";
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { phone, isAuthenticated, login } = useAuth();

  const [phoneInput, setPhoneInput] = useState(phone || "");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/items", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const nextValue = e.target.value;
    setPhoneInput(nextValue);

    if (touched && error) {
      setError(validatePhone(nextValue));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);

    const validationError = validatePhone(phoneInput);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    login(phoneInput);
    navigate("/items", { replace: true });
  };

  const fillDemoNumber = () => {
    setPhoneInput(DEMO_VALID_PHONE);
    setError("");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <section className="w-full max-w-md rounded-xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">
          youbloom Login
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          Sign in with your phone number to continue.
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              placeholder="+254712345678"
              value={phoneInput}
              onChange={handleChange}
              onBlur={() => {
                setTouched(true);
                setError(validatePhone(phoneInput));
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "phone-error" : "phone-hint"}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-slate-900 focus:outline-none"
            />
            <p id="phone-hint" className="mt-1 text-xs text-slate-500">
              Demo valid number: {DEMO_VALID_PHONE}
            </p>
            {error && (
              <p
                id="phone-error"
                role="alert"
                className="mt-1.5 text-sm text-red-600"
              >
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
          >
            Login
          </button>
        </form>

        <button
          type="button"
          onClick={fillDemoNumber}
          className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Fill demo number ({DEMO_VALID_PHONE})
        </button>
      </section>
    </main>
  );
}
