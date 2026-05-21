import Link from "next/link";

import SignInForm from "@/features/auth/components/sign-in-form";

export const metadata = {
  title: "EventFlow | Sign in",
};

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-gray-900 mb-4">
            <span className="text-primary-800">Sign in</span> to your Account
          </h1>

          <p className="text-gray-600 text-lg">
            Don&apos;t have an account?{" "}
            <Link
              href={"/"}
              className="text-primary-800 hover:text-purple-600 font-semibold transition-colors duration-300"
            >
              Register here
            </Link>
          </p>
        </div>

        <SignInForm>
          <div className="flex justify-end">
            <Link
              href="/"
              className="text-blue-600 hover:text-purple-600 font-medium transition-colors duration-300"
            >
              Forgot password?
            </Link>
          </div>
        </SignInForm>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            By signing in, you agree to our{" "}
            <Link
              href="/"
              className="text-blue-600 hover:text-purple-600 font-medium"
            >
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
