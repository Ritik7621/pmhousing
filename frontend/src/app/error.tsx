"use client";
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const dbIssue = /MONGODB|ECONNREFUSED|buffering|ServerSelection/i.test(error.message);
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Something went wrong</h1>
      <p className="mt-2 text-slate-600">{dbIssue ? "The database is not reachable. Check MONGODB_URI in .env.local and that MongoDB is running, then run npm run seed." : "Please try again."}</p>
      <button onClick={reset} className="mt-6 rounded-xl bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800">Try again</button>
    </div>
  );
}
