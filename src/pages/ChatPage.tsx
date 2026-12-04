import { type FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "../components/PageHeader";
import { useChat } from "../features/chat/ChatProvider";
import { MessageList } from "../features/chat/components/MessageList";
import { LogsPanel } from "../features/runtime/components/LogsPanel";
import { RuntimeStatusBadge } from "../features/runtime/components/RuntimeStatusBadge";
import { useRuntime } from "../features/runtime/RuntimeProvider";

export function ChatPage() {
  const { t } = useTranslation();
  const { status, logs, stop } = useRuntime();
  const { messages, generating, send, cancel } = useChat();
  const [input, setInput] = useState("");
  const ready = status.state === "ready";
  const running = status.state !== "stopped" && status.state !== "error";

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || !ready || generating) return;
    send(text);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <PageHeader title={t("nav.chat")} description={t("chat.description")} />

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900/50 px-4 py-3">
        <RuntimeStatusBadge state={status.state} />
        <span className="min-w-0 flex-1 truncate text-sm text-neutral-300" title={status.model?.path}>
          {status.model?.name ?? t("chat.noModel")}
        </span>
        {status.model && (
          <span className="text-xs text-neutral-500 tabular-nums">
            {t("chat.modelDetails", {
              contextSize: status.model.contextSize,
              gpuLayers: status.model.gpuLayers,
            })}
          </span>
        )}
        <button
          type="button"
          onClick={() => void stop()}
          disabled={!running}
          className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-sm text-neutral-200 transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t("chat.stop")}
        </button>
      </div>

      {status.error && (
        <div role="alert" className="rounded-md border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          <p>{t(`runtime.errors.${status.error.kind}`)}</p>
          <p className="mt-1 font-mono text-xs text-red-400">{status.error.message}</p>
        </div>
      )}

      <div className="min-h-48 flex-1 overflow-y-auto rounded-lg border border-neutral-800 bg-neutral-950 p-4">
        <MessageList messages={messages} />
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) submit(e);
          }}
          rows={2}
          disabled={!ready}
          placeholder={ready ? t("chat.placeholder") : t("chat.placeholderNotReady")}
          className="flex-1 resize-none rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-neutral-500 focus:outline-none disabled:opacity-50"
        />
        {generating ? (
          <button
            type="button"
            onClick={cancel}
            className="rounded-md border border-neutral-700 bg-neutral-900 px-4 text-sm text-neutral-200 hover:bg-neutral-800"
          >
            {t("chat.cancel")}
          </button>
        ) : (
          <button
            type="submit"
            disabled={!ready || input.trim() === ""}
            className="rounded-md bg-sky-600 px-4 text-sm font-medium text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-neutral-800 disabled:text-neutral-500"
          >
            {t("chat.send")}
          </button>
        )}
      </form>

      <LogsPanel logs={logs} />
    </div>
  );
}
