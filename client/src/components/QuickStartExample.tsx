import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function QuickStartExample() {
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const exampleCode = `fetch('https://mydummyapi.com/posts/1')
  .then(response => response.json())
  .then(json => console.log(json))`;

  const sampleOutput = {
    "userId": 1,
    "id": 1,
    "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  };

  const runScript = async () => {
    setIsLoading(true);
    console.log('Run Script triggered');
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setOutput(JSON.stringify(sampleOutput, null, 2));
    setIsLoading(false);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(exampleCode);
    toast({ description: "Code copied to clipboard!" });
  };

  return (
    <section className="py-20 border-t border-border">
      <div className="w-10.5/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-quickstart-title">
            Quick Start Example
          </h2>
          <p className="text-muted-foreground" data-testid="text-quickstart-subtitle">
            Try our API with this simple example
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
          <div className="flex flex-col h-full order-2 lg:order-1">
            <div className="bg-muted/20 rounded-lg p-4 sm:p-6 flex-grow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">javascript</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={copyCode}
                  data-testid="button-copy-code"
                  className="h-8 w-8 sm:h-10 sm:w-10"
                >
                  <Copy className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
              <pre className="text-xs sm:text-sm font-mono text-foreground leading-relaxed overflow-x-auto" data-testid="code-example">
                <code>{exampleCode}</code>
              </pre>
            </div>
            <Button 
              className="w-full mt-4 text-sm sm:text-base" 
              onClick={runScript} 
              disabled={isLoading}
              data-testid="button-run-script"
            >
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              {isLoading ? "Running..." : "Run Script"}
            </Button>
          </div>
          
          <div className="bg-black rounded-lg p-4 sm:p-6 min-h-[250px] sm:min-h-[300px] lg:min-h-[350px] order-1 lg:order-2">
            <div className="mb-4">
              <span className="text-xs sm:text-sm font-medium text-green-400">Console Output</span>
            </div>
            <div className="font-mono text-xs sm:text-sm overflow-x-auto" data-testid="console-output">
              {output ? (
                <div className="text-green-400 whitespace-pre-wrap break-words">
                  {output.split('\n').map((line, i) => (
                    <div key={i} className="leading-relaxed">{line}</div>
                  ))}
                </div>
              ) : (
                <div className="text-green-400">
                  {isLoading ? "Loading..." : "Click 'Run Script' to see output"}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}