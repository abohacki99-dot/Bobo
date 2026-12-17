import { stages } from "@/lib/data";

export default function Stage({ params }: { params: { id: string } }) {
  const subjects = stages[params.id] ?? [];
  return (
    <main style={{ padding: 24, maxWidth: 600, margin: "0 auto" }} dir="rtl">
      <h1>المرحلة {params.id}</h1>
      {subjects.length === 0 && <p>ما اكو مواد بعد.</p>}
      {subjects.map((s) => (
        <section key={s.name}>
          <h2>{s.name}</h2>
          <ul>
            {s.lectures.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank">{l.title}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}