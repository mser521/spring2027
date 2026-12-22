import type { Metadata } from "next";
// import TopicNav from "@/components/TopicNav";
// import topics from "@/lib/topics";
import { Inter, Abril_Fatface, Outfit, Lora, Montserrat } from "next/font/google";
import Navigation from "@/components/Nav";
import LayoutWrapper from "@/components/LayoutWrapper";
import ConditionalFooter from "@/components/ConditionalFooter";
import { getCourseConfig } from "@/lib/config";
import { getTrailingSlashRedirectScript } from "@/lib/base-path";
import { getScheduleAssignments } from "@/lib/schedule-assignments";
import { getTopics } from "@/lib/topics";
import type { AlertsData, AlertMeeting } from "@/components/AlertsMenu";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const abril = Abril_Fatface({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-abril"
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit"
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lora"
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat"
});

const courseConfig = getCourseConfig();

export const metadata: Metadata = {
  title: courseConfig.title,
  description: courseConfig.description,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [topics, assignments] = await Promise.all([
    getTopics(),
    getScheduleAssignments(),
  ]);

  const meetings: AlertMeeting[] = topics.flatMap((topic) =>
    (topic.weeks ?? []).flatMap((week) =>
      week.meetings.map((meeting) => {
        const isThursday = meeting.date.startsWith('Th');
        const isoDate = isThursday ? week.endDate : week.startDate;
        const readings = (meeting.readings ?? [])
          .filter((r) => typeof r.citation === 'string')
          .map((r) => ({
            citation: (r.citation as string).replace(/<[^>]*>/g, '').trim(),
            url: r.url,
          }));
        return {
          weekId: week.id,
          weekTitle: week.title,
          weekStartDate: week.startDate,
          weekEndDate: week.endDate,
          date: meeting.date,
          isoDate,
          topic: meeting.topic,
          holiday: meeting.holiday,
          readings,
        };
      })
    )
  );

  const alertsData: AlertsData = { meetings, assignments };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme');
                  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const shouldBeDark = theme === 'dark' || (!theme && prefersDark);
                  const html = document.documentElement;
                  if (shouldBeDark) {
                    html.classList.add('dark');
                    html.style.colorScheme = 'dark';
                  } else {
                    html.classList.remove('dark');
                    html.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
              
              // Handle trailing slash redirects for static export
              ${getTrailingSlashRedirectScript()}
            `,
          }}
        />
      </head>
      <body className={`${inter.className} ${abril.variable} ${outfit.variable} ${lora.variable} ${montserrat.variable}`}>
        <Navigation alertsData={alertsData} />
        <LayoutWrapper>
          <main>
            {children}
          </main>
        </LayoutWrapper>
        <ConditionalFooter />
      </body>
    </html>
  );
}
