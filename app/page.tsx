export default function Unirse() {
  return (
    <main className="flex flex-1 items-center justify-center p-8 h-screen">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-surface p-8 shadow-sm dark:border-zinc-800">
        <h1 className="mb-6 text-center text-4xl font-extrabold tracking-tight text-foreground">
          Gersoot
        </h1>
        <form className="flex flex-col gap-3">
          <input
            type="text"
            inputMode="numeric"
            placeholder="PIN de juego"
            aria-label="PIN de juego"
            className="w-full rounded-lg border border-zinc-200 bg-background px-4 py-3 text-center text-base font-medium tracking-widest text-foreground placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-400 focus:border-join focus:outline-none dark:border-zinc-800 dark:placeholder:text-zinc-500"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-foreground px-4 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            Ingresar
          </button>
        </form>
      </div>
    </main>
  );
}
