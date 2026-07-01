import { createFileRoute } from "@tanstack/react-router";
import profileAsset from "@/assets/profile.webp.asset.json";
import telegramAsset from "@/assets/telegram.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HIDDENS | BRUTAL LEAKS" },
      { name: "description", content: "Best and most complete group, click here" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center px-4 sm:px-6 pt-10 sm:pt-16 pb-8">
      <img
        src={profileAsset.url}
        alt="Profile"
        className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover"
        loading="eager"
        decoding="async"
      />

      <h1 className="mt-6 sm:mt-8 text-3xl sm:text-4xl md:text-5xl font-extrabold text-center tracking-tight">
        HIDDENS | BRUTAL LEAKS 💣
      </h1>

      <p className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl text-center leading-snug">
        Best and most complete
        <br />
        group, click here ⬇️
      </p>

      <a
        href="https://t.me/youngirleaked_bot"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 sm:mt-10 w-full max-w-sm sm:max-w-md flex items-center gap-3 sm:gap-4 rounded-2xl border border-red-500 bg-zinc-950 px-4 sm:px-5 py-3 sm:py-4 shadow-[0_0_25px_rgba(239,68,68,0.35)] hover:shadow-[0_0_35px_rgba(239,68,68,0.6)] transition-shadow"
      >
        <img
          src={telegramAsset.url}
          alt="Telegram"
          className="w-10 h-10 sm:w-12 sm:h-12 shrink-0"
          loading="eager"
          decoding="async"
        />
        <span className="flex-1 text-center text-base sm:text-lg md:text-xl font-semibold">
          🔞 Telegram | ACESS 💦
        </span>
      </a>
    </div>
  );
}
