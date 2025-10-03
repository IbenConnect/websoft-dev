import Link from "next/link";
import AuthLayout from "@/app/components/AuthLayout";
import SocialButton from "@/app/components/SocialButton";

export default function SignInPage() {
  return (
    <AuthLayout>
      <h1 className="text-2xl text-gray-800 font-bold text-center mb-4">
        Sign In
      </h1>
      <p className=" text-gray-400 pt-5 font-semibord text-center text-sm mb-4">
        Welcome back, please login with your credencials
      </p>
      <form className="space-y-6 mx-5">
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded-lg hover:border-blue-600 transition"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-1 py-2 border border-gray-500 rounded-lg hover:border-blue-600 transition"
        />

        <div className="flex items-center justify-between text-gray-500 text-sm">
          <label className="flex items-center gap-2">
            <input type="radio" name="remember" /> Remember me
          </label>
          <Link
            href="/auth/new-password"
            className="text-gray-600 hover:text-blue-500 hover:underline "
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full mt-8 border hover:border-blue-900 bg-blue-600 text-white py-2 rounded-lg  bg-gradient-to-r from-blue-900 via-blue-800 to-blue-500 p-8 "
        >
          Sign In
        </button>
        <p className="text-center text-gray-400 text-sm">
          Don’t have an account?
          <Link
            href="/auth/sign-up"
            className="text-blue-600 font-border hover:underline"
          >
            Sign Up
          </Link>
        </p>

        <div className="flex items-center pt-5">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <div className="my-o mx-30 flex flex-row gap-2  items-center, justify-center">
          <SocialButton provider="google" />
          <SocialButton provider="apple" />
        </div>

        <div className="text-center text-gray-400 text-sm">
          <p>
            By proceeding, you confirm that ou have read and agree to our{" "}
            <span className="text-blue-700">Terms </span>
            and <span className="text-blue-700">Condition</span> of Service
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
