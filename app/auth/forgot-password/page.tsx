import AuthLayout from "@/app/components/AuthLayout";
import AuthForm from "@/app/components/AuthForm";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout imageSrc="/auth-bg.jpg" alt="Forgot Password Background">
      <AuthForm type="forgot-password" />
    </AuthLayout>
  );
}
