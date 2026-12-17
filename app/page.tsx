import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 24, maxWidth: 600, margin: "0 auto" }} dir="rtl">
      <h1>محاضرات الهندسة الميكانيكية</h1>
      {["1", "2", "3", "4"].map((n) => (
        <p key={n}>
          <Link href={`/stage/${n}`}>المرحلة {n}</Link>
        </p>
      ))}
    </main>
  );
}