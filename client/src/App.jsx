import { MessageCircle, ShieldCheck } from "lucide-react";

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-bakudan-dark px-6">

      <div className="w-full max-w-md text-center">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-bakudan-primary shadow-lg shadow-purple-500/20">
          <MessageCircle size={38} color="white" />
        </div>

        <h1 className="text-4xl font-bold tracking-tight">
          BAKUDAN
        </h1>

        <p className="mt-3 text-bakudan-muted">
          Connect. Communicate. Stay Together.
        </p>

        <div className="mt-10 rounded-2xl border border-white/10 bg-bakudan-surface p-6">

          <div className="flex items-center justify-center gap-2 text-green-400">
            <ShieldCheck size={20} />
            <span className="text-sm font-medium">
              Frontend Initialized
            </span>
          </div>

          <p className="mt-3 text-sm text-bakudan-muted">
            Welcome to BAKUDAN.
            Your messaging experience starts here.
          </p>

        </div>

        <p className="mt-8 text-xs text-bakudan-muted">
          BAKUDAN © 2026
        </p>

      </div>

    </main>
  );
}

export default App;