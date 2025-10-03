"use client";

import Link from "next/link";
import AuthLayout from "@/app/components/AuthLayout";
import { motion } from "framer-motion";

export default function VerificationCodePage() {
  return (
    <AuthLayout>
      <form className="space-y-4 mx-25">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm text-gray-700 font-bold text-center mb-4"
        >
          Email Verification Code
        </motion.h1>
        <p className="text-sm text-gray-400 text-center mb-8">
          We are automatically detecting a code send to your email address
        </p>
        <p className="text-sm text-gray-400 mb-2">Email Verification Code</p>
        <div className="flex gap-2 justify-center mb-15">
          {[1, 2, 3, 4, 5].map((_, i) => (
            <motion.input
              key={i}
              maxLength={1}
              className="w-10 h-10 text-center text-gray-700 border rounded-lg focus:ring-2 focus:ring-blue-600"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex gap-3"
        >
          <button className="w-full bg-blue-600 text-white py-1 border rounded-lg hover:border-blue-900 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-500 p-8 ">
            Verify
          </button>
        </motion.div>

        <p className="text-center text-gray-400 text-sm">
          {"Don't recieve the code ? "}
          <Link
            href="/auth/sign-in"
            className="text-blue-700 font-border hover:underline"
          >
            Resend
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
