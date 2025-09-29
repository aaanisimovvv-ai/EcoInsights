import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Paperclip, Bot, User, ExternalLink } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  sources?: Source[];
}

interface Source {
  title: string;
  url: string;
  type: "article" | "research" | "guide";
}

const quickQuestions = [
  "How to care for young maple trees?",
  "Signs of tree disease to watch for?",
  "Best trees for urban environments?",
  "When to prune fruit trees?"
]; //todo: remove mock functionality

const mockSources: Source[] = [
  { title: "Urban Tree Care Guide", url: "#", type: "guide" },
  { title: "Maple Tree Health Study", url: "#", type: "research" },
  { title: "City Forestry Guidelines", url: "#", type: "article" }
]; //todo: remove mock functionality

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Hello! I'm TreeLLM, your AI assistant for all things related to urban forestry and tree care. Ask me about tree species, care tips, or environmental impact!",
      timestamp: new Date(),
    }
  ]); //todo: remove mock functionality
  
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: message,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: `Great question about "${message}"! Based on current research and best practices, here are some key recommendations for tree care in urban environments. The specific approach depends on factors like species, local climate, and soil conditions.`,
        timestamp: new Date(),
        sources: mockSources,
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="flex h-[600px] max-w-6xl mx-auto gap-4">
      {/* Quick Questions Sidebar */}
      <Card className="w-64 p-4 flex-shrink-0" data-testid="card-quick-questions">
        <h3 className="font-semibold mb-4">Quick Questions</h3>
        <div className="space-y-2">
          {quickQuestions.map((question, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full text-left h-auto p-3 text-sm justify-start"
              onClick={() => handleQuickQuestion(question)}
              data-testid={`button-quick-question-${index}`}
            >
              {question}
            </Button>
          ))}
        </div>
      </Card>

      {/* Main Chat Area */}
      <Card className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold" data-testid="text-chat-title">TreeLLM Assistant</h3>
              <p className="text-sm text-muted-foreground">AI-powered tree care guidance</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-3 max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === "user" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted"
                  }`}>
                    {message.type === "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                  
                  <div className={`rounded-lg p-3 ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`} data-testid={`message-${message.type}-${message.id}`}>
                    <p className="text-sm">{message.content}</p>
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-3 max-w-[80%]">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="rounded-lg p-3 bg-muted">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about trees... e.g., 'How to care for young maple?'"
              className="flex-1"
              data-testid="input-chat-message"
            />
            <Button type="button" variant="outline" size="icon" data-testid="button-attach-file">
              <Paperclip className="w-4 h-4" />
            </Button>
            <Button type="submit" size="icon" disabled={!inputValue.trim()} data-testid="button-send-message">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>

      {/* Sources Sidebar */}
      <Card className="w-64 p-4 flex-shrink-0" data-testid="card-sources">
        <h3 className="font-semibold mb-4">Sources</h3>
        {messages
          .filter(m => m.sources && m.sources.length > 0)
          .slice(-1)
          .map(message => 
            message.sources?.map((source, index) => (
              <div key={index} className="mb-3">
                <Button
                  variant="ghost"
                  className="w-full text-left h-auto p-3 justify-start"
                  data-testid={`button-source-${index}`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <ExternalLink className="w-3 h-3" />
                      <span className="text-sm font-medium">{source.title}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {source.type}
                    </Badge>
                  </div>
                </Button>
              </div>
            ))
        )}
        
        {messages.filter(m => m.sources && m.sources.length > 0).length === 0 && (
          <p className="text-sm text-muted-foreground">
            Sources will appear here when you ask questions
          </p>
        )}
      </Card>
    </div>
  );
}