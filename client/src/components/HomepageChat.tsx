import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Send, Bot, User, Cpu, Leaf } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  mode: "general" | "professional";
}

type ChatMode = "general" | "professional";

const quickQuestionsGeneral = [
  "Какие деревья лучше сажать в городе?",
  "Как поливать молодые деревья?",
  "Признаки болезни деревьев",
  "Когда лучше обрезать деревья?"
];

const quickQuestionsProfessional = [
  "Анализ здоровья клёна остролистного",
  "Диагностика корневой системы",
  "План реабилитации повреждённого дерева",
  "Профессиональная оценка состояния"
];

export default function HomepageChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [currentMode, setCurrentMode] = useState<ChatMode>("general");
  
  const chatMutation = useMutation({
    mutationFn: async ({ message, mode }: { message: string; mode: ChatMode }) => {
      const context = mode === "professional" 
        ? "Ты экспертный дендролог и специалист по городскому лесоводству. Отвечай как профессионал TreeLLM с глубокими техническими знаниями."
        : "Ты дружелюбный помощник по озеленению. Отвечай простым языком для обычных горожан.";
        
      const response = await apiRequest("/api/chat", "POST", {
        userId: "homepage-user",
        sessionId: `homepage-${mode}`,
        message: `${context} ${message}`
      });
      
      return await response.json();
    },
    onSuccess: (data, variables) => {
      const botMessage: Message = {
        id: Date.now().toString(),
        type: "bot",
        content: data.response,
        timestamp: new Date(),
        mode: variables.mode
      };
      setMessages(prev => [...prev, botMessage]);
    },
    onError: (error) => {
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: "bot", 
        content: "Извините, произошла ошибка. Попробуйте еще раз.",
        timestamp: new Date(),
        mode: currentMode
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  });

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: message,
      timestamp: new Date(),
      mode: currentMode
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    
    // Send to API
    chatMutation.mutate({ message, mode: currentMode });
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleModeChange = (mode: string) => {
    setCurrentMode(mode as ChatMode);
    // Add mode switch message
    const switchMessage: Message = {
      id: Date.now().toString(),
      type: "bot",
      content: mode === "professional" 
        ? "Переключился в профессиональный режим TreeLLM. Готов предоставить экспертные рекомендации по дендрологии и городскому лесоводству."
        : "Переключился в режим помощника по озеленению. Готов помочь с базовыми вопросами по уходу за деревьями.",
      timestamp: new Date(),
      mode: mode as ChatMode
    };
    setMessages(prev => [...prev, switchMessage]);
  };

  const quickQuestions = currentMode === "general" ? quickQuestionsGeneral : quickQuestionsProfessional;
  const modeInfo = {
    general: {
      title: "ИИ помощник по озеленению",
      description: "Дружелюбные советы для горожан",
      icon: Leaf,
      color: "text-tree-healthy"
    },
    professional: {
      title: "TreeLLM Профессионал",
      description: "Экспертные рекомендации специалиста",
      icon: Cpu,
      color: "text-primary"
    }
  };

  const currentModeInfo = modeInfo[currentMode];
  const ModeIcon = currentModeInfo.icon;

  return (
    <Card className="w-full max-w-4xl mx-auto">
      {/* Chat Header with Mode Selector */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center`}>
              <ModeIcon className={`w-5 h-5 ${currentModeInfo.color}`} />
            </div>
            <div>
              <h3 className="font-semibold" data-testid="text-homepage-chat-title">
                {currentModeInfo.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {currentModeInfo.description}
              </p>
            </div>
          </div>
          <Badge variant="outline" className={currentMode === "professional" ? "bg-primary/10 text-primary" : "bg-tree-healthy/10 text-tree-healthy"}>
            {currentMode === "professional" ? "Профессионал" : "Помощник"}
          </Badge>
        </div>
        
        {/* Mode Tabs */}
        <Tabs value={currentMode} onValueChange={handleModeChange} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="general" data-testid="tab-general-mode" className="flex items-center gap-2">
              <Leaf className="w-4 h-4" />
              Помощник
            </TabsTrigger>
            <TabsTrigger value="professional" data-testid="tab-professional-mode" className="flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              Профессионал
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex h-[400px]">
        {/* Quick Questions Sidebar */}
        <div className="w-64 p-4 border-r flex-shrink-0" data-testid="sidebar-quick-questions">
          <h4 className="font-medium mb-3 text-sm">Быстрые вопросы</h4>
          <div className="space-y-2">
            {quickQuestions.map((question, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full text-left h-auto p-2 text-xs justify-start"
                onClick={() => handleQuickQuestion(question)}
                data-testid={`button-quick-question-${currentMode}-${index}`}
              >
                {question}
              </Button>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-3">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <ModeIcon className={`w-12 h-12 mx-auto mb-4 ${currentModeInfo.color}`} />
                  <p>Выберите режим и задайте вопрос о деревьях</p>
                </div>
              )}
              
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${message.type === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                      message.type === "user" 
                        ? "bg-primary text-primary-foreground" 
                        : message.mode === "professional"
                        ? "bg-primary/10 text-primary"
                        : "bg-tree-healthy/10 text-tree-healthy"
                    }`}>
                      {message.type === "user" ? (
                        <User className="w-3 h-3" />
                      ) : (
                        message.mode === "professional" ? <Cpu className="w-3 h-3" /> : <Leaf className="w-3 h-3" />
                      )}
                    </div>
                    
                    <div className={`rounded-lg p-3 text-sm ${
                      message.type === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`} data-testid={`message-${message.type}-${message.id}`}>
                      <p>{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {chatMutation.isPending && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%]">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      currentMode === "professional" ? "bg-primary/10 text-primary" : "bg-tree-healthy/10 text-tree-healthy"
                    }`}>
                      <ModeIcon className="w-3 h-3" />
                    </div>
                    <div className="rounded-lg p-3 bg-muted">
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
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
                placeholder={currentMode === "professional" 
                  ? "Задайте профессиональный вопрос о дендрологии..."
                  : "Спросите о деревьях и озеленении..."}
                className="flex-1 text-sm"
                data-testid="input-homepage-chat"
              />
              <Button 
                type="submit" 
                size="sm" 
                disabled={!inputValue.trim() || chatMutation.isPending} 
                data-testid="button-send-chat"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Card>
  );
}