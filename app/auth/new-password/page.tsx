import Link from "next/link";
import AuthLayout from "@/app/components/AuthLayout";

export default function NewPasswordPage() {
  return (
    <AuthLayout>
      <h1 className="text-1xl font-bold text-gray-700 text-center mb-4">
        Choose a New Password
      </h1>
      <form className="space-y-5 px-15">
        <p className="text-gray-400 text-center my-8">
          Please choose a new password
        </p>
        <input
          type="password"
          placeholder="New Password"
          className="w-full px-4 py-2 border rounded-xl hover:border-blue-500"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full px-4 py-2 border rounded-xl hover:border-blue-500"
        />
        <button className="w-full mt-8 border hover:border-blue-900 bg-blue-600 text-white py-2 rounded-lg  bg-gradient-to-r from-blue-900 via-blue-800 to-blue-500 p-8 ">
          Reset
        </button>
      </form>
      <p className="text-center text-gray-700 text-sm mt-4">
        {"Don't want to continue ? "}
        <Link
          href="/auth/verify-email"
          className="text-blue-600 hover:underline"
        >
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
