import Link from "next/link";
import AuthLayout from "@/app/components/AuthLayout";

export default function VerifyEmailPage() {
  return (
    <AuthLayout>
      <h1 className="text-1xl font-semibold text-center text-gray-700 mb-4">
        Enter Your Email
      </h1>
      <p className="text-sm text-center text-gray-400 mb-15">
        We will send you a confirmation code
      </p>
      <form className="space-y-4 mx-22">
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-1 border rounded-lg hover:border-blue-700"
        />
        <button className="w-full bg-blue-600 text-white py-1 rounded-lg hover:bg-blue-700">
          Verify
        </button>
      </form>
      <p className="text-center text-gray-400 text-sm mt-10">
        {"Don't want to continue ? "}
        <Link
          href="/auth/verification-code"
          className="text-blue-600 hover:underline"
        >
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
