import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-8">
      <h1 className="text-4xl font-semibold tracking-tight">Not found</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        This deck does not exist. It may have been removed, or the link is
        wrong.
      </p>
      <Link href="/" className="self-start underline">
        Back to all decks
      </Link>
    </main>
  );
}
