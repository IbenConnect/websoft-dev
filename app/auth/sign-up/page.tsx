import Link from "next/link";
import AuthLayout from "@/app/components/AuthLayout";
import SocialButton from "@/app/components/SocialButton";

export default function SignUpPage() {
  return (
    <AuthLayout>
      <h1 className="text-1xl font-bold text-gray-700 text-center mb-4">
        Sign Up
      </h1>

      <form className="space-y-4 mx-15">
        <p className=" text-gray-400 text-center text-xs">
          Welcome to, superTaskz, please create an account
        </p>
        <input
          type="text"
          placeholder="Email or Phone Number"
          className="w-full px-4 py-2 border border-gray-500 rounded-lg hover:border-blue-900 hover:border-2"
        />
        <input
          type="text"
          placeholder="Username"
          className="w-full px-4 py-2 border border-gray-500 rounded-lg hover:border-blue-500 hover:border-2"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border border-gray-500 rounded-lg hover:border-blue-500 hover:border-2"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 border rounded-lg hover:border-blue-900 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-500 p-8 "
        >
          Sign Up
        </button>
        <p className="text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link
            href="/auth/sign-in"
            className="text-blue-700 font-border hover:underline"
          >
            Sign In
          </Link>
        </p>

        <div className="flex items-center pt-10">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-5 text-gray-800">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>
      </form>

      <div className="my-4 mx-35 flex flex-row gap-2 items-center, justify-center">
        <SocialButton provider="google" />
        <SocialButton provider="apple" />
      </div>

      <div className="px-8  text-center items-center justify-center text-gray-400 text-sm">
        <p className="">
          By proceeding, you confirm that ou have read and agree to our{" "}
          <span className="text-blue-700">Terms </span>
          and <span className="text-blue-700">Condition</span> of Service
        </p>
      </div>
    </AuthLayout>
  );
}
