import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

interface Props {
  provider: "google" | "apple";
  onClick?: () => void;
}

export default function SocialButton({ provider, onClick }: Props) {
  const isGoogle = provider === "google";
  return (
    <div className="w-50 flex items-center justify-center">
      <button
        onClick={onClick}
        className="w-10 h-10 flex items-center justify-center gap-2  border rounded-lg bg-white hover:bg-gray-200 transition"
      >
        {isGoogle ? <FcGoogle size={30} /> : <FaApple size={30} />}
      </button>
    </div>
  );
}
