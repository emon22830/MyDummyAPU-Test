import { useToast } from "@/hooks/use-toast";
import { Toast } from "@/components/Base";

export default function ToastContainer() {
  const { toasts } = useToast();

  return (
    <div 
      id="toast-viewport"
      className="fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]"
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>
  );
}