import Image from "next/image";
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center">

        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <Image
            src="/logo.png"
            alt="Attendance Logo"
            width={80}
            height={80}
            priority
          />
        </div>

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-gray-800">
          Attendance System
        </h1>
        <p className="text-gray-500 mt-2">
          Login as Admin, Teacher or Student
        </p>

        {/* BUTTONS */}
        <div className="mt-8 space-y-4">

          {/* ADMIN */}
          <LoginLink
            postLoginRedirectURL="/auth/callback?role=admin"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold transition"
          >
            🛡️ Admin Login
          </LoginLink>

          {/* TEACHER */}
          <LoginLink
            postLoginRedirectURL="/auth/callback?role=teacher"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
          >
            👩‍🏫 Teacher Login
          </LoginLink>

          {/* STUDENT */}
          <LoginLink
            postLoginRedirectURL="/auth/callback?role=student"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition"
          >
            🎓 Student Login
          </LoginLink>

        </div>

        {/* FOOTER */}
        <p className="text-sm text-gray-400 mt-6">
          Secure Login • Powered by Kinde
        </p>
      </div>
    </main>
  );
}
