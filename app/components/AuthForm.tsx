import Link from "next/link";
import SocialButton from "./SocialButton";

interface AuthFormProps {
  type: "sign-in" | "sign-up" | "forgot-password";
}

export default function AuthForm({ type }: AuthFormProps) {
  return (
    <div className="bg-white rounded-2xl shadow-x4 p-6 space-y-5">
      <h1 className="text-2xl font-bold text-center">
        {type === "sign-in" && "Welcome Back 👋"}
        {type === "sign-up" && "Create Account 🚀"}
        {type === "forgot-password" && "Reset Password 🔑"}
      </h1>

      {/* Input Fields */}
      <form className="space-y-8 ">
        {type !== "forgot-password" && (
          <>
            {type === "sign-up" && (
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200"
            />
          </>
        )}

        {type === "forgot-password" && (
          <input
            type="email"
            placeholder="Enter your registered email"
            className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200"
          />
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
        >
          {type === "sign-in" && "Sign In"}
          {type === "sign-up" && "Sign Up"}
          {type === "forgot-password" && "Send Reset Link"}
        </button>
      </form>

      {/* Social Buttons */}
      {type !== "forgot-password" && (
        <div className="space-y-2">
          <SocialButton provider="google" />
          <SocialButton provider="apple" />
        </div>
      )}

      {/* Links */}
      <div className="text-sm text-center text-gray-500">
        {type === "sign-in" && (
          <>
            <p>
              Don’t have an account?{" "}
              <Link
                href="/auth/sign-up"
                className="text-blue-600 hover:underline"
              >
                Sign Up
              </Link>
            </p>
            <Link
              href="/auth/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          </>
        )}

        {type === "sign-up" && (
          <p>
            Already have an account?{" "}
            <Link
              href="/auth/sign-in"
              className="text-blue-600 hover:underline"
            >
              Sign In
            </Link>
          </p>
        )}

        {type === "forgot-password" && (
          <p>
            Remembered your password?{" "}
            <Link
              href="/auth/sign-in"
              className="text-blue-600 hover:underline"
            >
              Back to Sign In
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
