import "@/app/globals.css";
export const metadata = {
  title: "인지은 포트폴리오",
  description: "백엔드 개발자 포트폴리오 사이트",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
