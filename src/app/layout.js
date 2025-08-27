
import "../../public/style.css"
export const metadata = {
  title: "PDF Reader",
  description: "PDF reader created with nextjs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
