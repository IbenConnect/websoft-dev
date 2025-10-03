"use client";

import Image from "next/image";
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface AuthLayoutProps {
  children: ReactNode;
  imageSrc?: string;
  alt?: string;
}

export default function AuthLayout({
  children,
  imageSrc = "/logo.png",
  alt = "Auth background",
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Image Section */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 relative w-full h-64 md:h-auto"
      >
        <Image
          src="/logo.png"
          alt={alt}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Form Section */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 flex justify-center items-center bg-gradient-to-br from-green-50 via-white to-blue-50 p-6"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          className="w-full max-w-md"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
