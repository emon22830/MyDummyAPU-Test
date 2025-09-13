import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/Base";
import ToastContainer from "@/components/ToastContainer";
import { store, initFromStorage } from "./store";
import { queryClient } from "./lib/queryClient";
import App from "./App";
import "./index.css";

// Initialize theme from localStorage
store.dispatch(initFromStorage());

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <App />
        <ToastContainer />
      </TooltipProvider>
    </QueryClientProvider>
  </Provider>
);
