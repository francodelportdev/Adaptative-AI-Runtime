import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type { ChatMessage } from "../ChatProvider";

export function MessageList({ messages }: { messages: ChatMessage[] }) {
  const { t, i18n } = useTranslation();
  const end = useRef<HTMLDivElement>(null);
  const rate = (value: number) =>
    new Intl.NumberFormat(i18n.resolvedLanguage, { maximumFractionDigits: 1 }).format(value);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  if (messages.length === 0) {
    return <p className="py-10 text-center text-sm text-neutral-500">{t("chat.empty")}</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {messages.map((message) => (
        <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
          <div
            className={`max-w-[80%] rounded-lg px-4 py-2.5 text-sm leading-relaxed ${
              message.role === "user" ? "bg-sky-900/40 text-neutral-100" : "bg-neutral-900 text-neutral-200"
            }`}
          >
            <p className="break-words whitespace-pre-wrap">
              {message.content}
              {message.status === "streaming" && <span className="ml-0.5 animate-pulse text-neutral-500">▍</span>}
            </p>
            {message.status === "cancelled" && (
              <p className="mt-1 text-xs text-amber-400">{t("chat.cancelled")}</p>
            )}
            {message.status === "error" && message.error && (
              <p className="mt-1 text-xs text-red-400">{t(`runtime.errors.${message.error.kind}`)}</p>
            )}
            {message.timings && (
              <p className="mt-2 text-xs text-neutral-500 tabular-nums">
                {t("chat.timings", {
                  prompt: rate(message.timings.promptTokensPerSecond),
                  generation: rate(message.timings.generatedTokensPerSecond),
                  tokens: message.timings.generatedTokens,
                })}
              </p>
            )}
          </div>
        </div>
      ))}
      <div ref={end} />
    </div>
  );
}
