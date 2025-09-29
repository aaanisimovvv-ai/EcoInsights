import ChatInterface from "@/components/ChatInterface";

export default function ChatPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h1 className="text-2xl font-bold mb-2">Помощник TreeLLM</h1>
        <p className="text-muted-foreground">
          Получите экспертные советы по уходу за деревьями, идентификации видов и городскому лесоводству
        </p>
      </div>
      <div className="flex-1">
        <ChatInterface />
      </div>
    </div>
  );
}