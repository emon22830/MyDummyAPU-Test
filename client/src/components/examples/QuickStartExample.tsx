import QuickStartExample from '../QuickStartExample';
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";

export default function QuickStartExampleExample() {
  return (
    <TooltipProvider>
      <QuickStartExample />
      <Toaster />
    </TooltipProvider>
  );
}