
import React, { useState } from 'react';
import { 
  Bot, X, SendHorizonal, Sparkles, ThumbsUp, ThumbsDown, 
  Lightbulb, Check, Clock, Cpu, DollarSign, Palette
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface AIAssistPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApplySuggestion?: (suggestion: any) => void;
  canvasElements: any[];
}

const AIAssistPanel = ({ isOpen, onClose, onApplySuggestion, canvasElements = [] }: AIAssistPanelProps) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [chatMessages, setChatMessages] = useState<{role: string, content: string, timestamp: Date}[]>([
    {
      role: 'assistant',
      content: 'Hi there! I\'m Arch AI Assistant. I can help you design and optimize your cloud architecture. What would you like to know?',
      timestamp: new Date()
    }
  ]);
  
  const [suggestions, setSuggestions] = useState([
    {
      id: 'sug1',
      type: 'cost',
      title: 'Optimize RDS Instance',
      description: 'Reduce your RDS instance size from r5.xlarge to r5.large for 50% cost savings with minimal performance impact.',
      savings: '$120/month',
      icon: <DollarSign className="h-5 w-5" />,
      applies_to: ['element-1234']
    },
    {
      id: 'sug2',
      type: 'performance',
      title: 'Add Read Replica',
      description: 'Add a read replica to your database to handle read traffic and improve performance.',
      icon: <Cpu className="h-5 w-5" />,
      applies_to: ['element-5678']
    },
    {
      id: 'sug3',
      type: 'security',
      title: 'Enable S3 Encryption',
      description: 'Enable server-side encryption for your S3 bucket to enhance security.',
      icon: <Lightbulb className="h-5 w-5" />,
      applies_to: ['element-9012']
    }
  ]);
  
  const handleSendMessage = () => {
    if (!prompt.trim()) return;
    
    // Add user message
    setChatMessages(prev => [...prev, {
      role: 'user',
      content: prompt,
      timestamp: new Date()
    }]);
    
    // Simulating AI response
    setIsGenerating(true);
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: `Based on your architecture, I would recommend optimizing your cloud resources. ${prompt} is a good starting point, but consider implementing auto-scaling for your EC2 instances to handle traffic spikes more efficiently.`,
        timestamp: new Date()
      }]);
      setIsGenerating(false);
    }, 1500);
    
    setPrompt('');
  };
  
  const handleGenerateArchitecture = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      // This would be replaced with actual AI generation
      setIsGenerating(false);
      onClose();
      
      // Display success message - this would be shown in a toast in a real implementation
      console.log('Architecture generated successfully');
    }, 2000);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const handleApplySuggestion = (suggestion: any) => {
    if (onApplySuggestion) {
      onApplySuggestion(suggestion);
    }
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed bottom-20 right-4 lg:right-6 w-[350px] lg:w-[400px] h-[500px] bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col z-30 overflow-hidden">
      <div className="border-b border-gray-200 p-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mr-3">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900">Arch AI Assistant</h3>
            <p className="text-xs text-gray-500">Powered by GPT-4o</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <Tabs 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="flex-1 flex flex-col"
      >
        <TabsList className="mx-4 mt-2 grid grid-cols-3">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="suggest">Suggestions</TabsTrigger>
          <TabsTrigger value="generate">Generate</TabsTrigger>
        </TabsList>
        
        {/* Chat Tab */}
        <TabsContent value="chat" className="flex-1 flex flex-col px-4 py-2">
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-4">
              {chatMessages.map((msg, index) => (
                <div 
                  key={index} 
                  className={cn(
                    "flex",
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div 
                    className={cn(
                      "max-w-[80%] p-3 rounded-lg",
                      msg.role === 'user' 
                        ? 'bg-blue-500 text-white rounded-tr-none' 
                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    )}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <span className="text-xs opacity-70 block text-right mt-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              
              {isGenerating && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] p-3 rounded-lg bg-gray-100 text-gray-800 rounded-tl-none">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="h-2 w-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="h-2 w-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          
          <div className="mt-4 relative">
            <Textarea 
              placeholder="Ask about your architecture..." 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              className="min-h-[80px] pb-10 resize-none"
            />
            <Button 
              size="icon" 
              onClick={handleSendMessage}
              disabled={isGenerating || !prompt.trim()}
              className="absolute bottom-3 right-3 h-8 w-8 bg-blue-500 hover:bg-blue-600 text-white rounded-full"
            >
              <SendHorizonal className="h-4 w-4" />
            </Button>
          </div>
        </TabsContent>
        
        {/* Suggestions Tab */}
        <TabsContent value="suggest" className="flex-1 px-4 py-2">
          <ScrollArea className="h-full pr-4">
            <div className="space-y-4">
              {suggestions.map((suggestion) => (
                <div 
                  key={suggestion.id} 
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start">
                    <div className={cn(
                      "h-10 w-10 rounded-lg flex items-center justify-center mr-3",
                      suggestion.type === 'cost' ? 'bg-green-100 text-green-600' : 
                      suggestion.type === 'performance' ? 'bg-blue-100 text-blue-600' : 
                      'bg-amber-100 text-amber-600'
                    )}>
                      {suggestion.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{suggestion.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{suggestion.description}</p>
                      
                      {suggestion.savings && (
                        <div className="flex items-center mt-2 text-sm text-green-600">
                          <DollarSign className="h-4 w-4 mr-1" />
                          <span>Save {suggestion.savings}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-end mt-4 space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 text-xs" 
                      onClick={() => handleApplySuggestion(suggestion)}
                    >
                      <Check className="h-3 w-3 mr-1" /> Apply
                    </Button>
                    
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                        <ThumbsUp className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                        <ThumbsDown className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        
        {/* Generate Tab */}
        <TabsContent value="generate" className="flex-1 px-4 py-2 flex flex-col">
          <p className="text-sm text-gray-600 mb-4">
            Describe the architecture you want to generate, and Arch AI will build it for you.
          </p>
          
          <Textarea 
            placeholder="Example: A scalable web application with a load balancer, two web servers, and a MySQL database..." 
            className="min-h-[200px] resize-none"
          />
          
          <div className="mt-4 space-y-4">
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
              <h4 className="font-medium text-sm flex items-center">
                <Lightbulb className="h-4 w-4 mr-1.5 text-amber-500" /> Example prompts
              </h4>
              <div className="mt-2 space-y-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start h-auto py-2 px-3 text-xs font-normal"
                  onClick={() => setPrompt("Create a 3-tier web architecture with auto-scaling EC2 instances behind an ALB and RDS for the database.")}
                >
                  3-tier web architecture with auto-scaling
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start h-auto py-2 px-3 text-xs font-normal"
                  onClick={() => setPrompt("Serverless data processing pipeline with Lambda, S3, SQS, and DynamoDB.")}
                >
                  Serverless data processing pipeline
                </Button>
              </div>
            </div>
            
            <Button 
              className="w-full" 
              onClick={handleGenerateArchitecture}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <span className="mr-2">Generating</span>
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" /> Generate Architecture
                </>
              )}
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIAssistPanel;
