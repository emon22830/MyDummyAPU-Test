import QuickStartExample from '../QuickStartExample';
import { TooltipProvider } from "@/components/Base";

export default function QuickStartExampleExample() {
  return (
    <TooltipProvider>
      <QuickStartExample />
    </TooltipProvider>
  );
}