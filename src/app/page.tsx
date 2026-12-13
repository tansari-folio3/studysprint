import { SITE_NAME } from "@/lib/site";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-semibold tracking-tight">{SITE_NAME}</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Flashcards with Leitner boxes. Coming soon.
      </p>
    </main>
  );
}
