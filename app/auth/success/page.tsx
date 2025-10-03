"use client";

import Link from "next/link";
import AuthLayout from "@/app/components/AuthLayout";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SuccessPage() {
  return (
    <AuthLayout>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center space-y-4"
      >
        <motion.div
          initial={{ rotate: -45, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center text-3xl"
        >
          <div className="border rounder-full">
            <Image
              src="/veritfied.png"
              alt="File icon"
              width="100"
              height="100"
            />
          </div>
        </motion.div>
        <h1 className="text-xl text-gray-700 font-semibold ">Verified!</h1>
        <p className="text-gray-400 mb-15  text-sm">
          Your account has been verified <br /> successfully.
        </p>
        <Link
          href="/auth/sign-in"
          className="w-full text-sm bg-blue-600 text-white px-15 py-2 border rounded-lg hover:border-blue-900 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-500 p-8 "
        >
          Back to Sign In
        </Link>
      </motion.div>
    </AuthLayout>
  );
}
