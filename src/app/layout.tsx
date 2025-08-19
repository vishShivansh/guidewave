// import { ReactNode } from "react";
// import "./globals.css";

// export const metadata = { title: "GuideWave MVP", description: "Flow builder demo" };

// export default function RootLayout({ children }: { children: ReactNode }) {
//   return (
//     <html lang="en">
//       <body>
//         {/* <AnalyticsInit /> */}
//         {children}
//       </body>
//     </html>
//   );
// }

// function AnalyticsInit() {
//   // client-only init
//   useEffect(() => {
//     // @ts-ignore
//     import("@/lib/analytics").then(m => m.initAnalytics());
//   }, []);
//   return null;
// }


import type { ReactNode } from 'react'
import './globals.css'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-6">
          <header className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-semibold">GuideWave • Admin</h1>
            <nav className="flex gap-3">
              <a className="badge" href="/dashboard">Dashboard</a>
              <a className="badge" href="/dashboard/new">New Flow</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
