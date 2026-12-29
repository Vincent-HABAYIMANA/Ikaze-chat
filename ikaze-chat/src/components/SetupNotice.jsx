// Shown only when the Supabase keys are missing.
export default function SetupNotice() {
  return (
    <main className="wallpaper grid min-h-full place-items-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold">Connect Supabase to start</h1>
        <p className="mt-2 text-muted">The app works, but it does not have its keys yet.</p>
        <ol className="mt-5 list-decimal space-y-3 pl-5">
          <li>Create a free project on supabase.com.</li>
          <li>Open the SQL Editor and run the code from <code>supabase/schema.sql</code>.</li>
          <li>Copy <code>.env.example</code>, name the copy <code>.env</code>, and add your project URL and publishable key.</li>
          <li>Stop the app and run <code>npm run dev</code> again. On Vercel or Netlify, add the same two values in the site settings and deploy again.</li>
        </ol>
      </div>
    </main>
  )
}
