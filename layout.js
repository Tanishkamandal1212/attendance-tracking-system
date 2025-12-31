
import "./globals.css";
import { KindeProvider } from "@kinde-oss/kinde-auth-nextjs";


export const metadata = {
  title: "Attendance Management System",
  description: "Student & Teacher Attendance",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <KindeProvider>
          {children}
          
        </KindeProvider>
      </body>
    </html>
  );
}
