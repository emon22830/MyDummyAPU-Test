import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const paymentMethods = [
  { name: "American Express", code: "AE", color: "bg-blue-600" },
  { name: "Mastercard", code: "MC", color: "bg-red-600" },
  { name: "Visa", code: "V", color: "bg-blue-800" },
  { name: "Google Pay", code: "GP", color: "bg-gray-600" },
  { name: "Link", code: "LK", color: "bg-green-600" }
];

export default function SupportHero() {
  const [amount, setAmount] = useState("$5.00");

  const handleSupport = () => {
    console.log('Support Us button clicked');
    // In a real app, this would integrate with payment processing
  };

  return (
    <section className="py-16">
      <div className="w-10.5/12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-support-title">
              Support MyDummyAPI
            </h1>
            <p className="text-lg text-muted-foreground mb-8" data-testid="text-support-description">
              Help us maintain and improve the best free dummy REST API service for developers worldwide. Your support enables us to keep the service fast, reliable, and always available.
            </p>
          </div>
          
          <div className="flex justify-center">
            <Card className="p-6 w-full max-w-md">
              <div className="text-center mb-6">
                <div className="bg-black text-white p-4 rounded mb-4" data-testid="card-donation">
                  <div className="text-green-400 font-mono text-sm mb-2">{'{ . . . }'}</div>
                  <div className="text-white font-bold">MyDummyAPI</div>
                </div>
                <div className="text-sm text-muted-foreground mb-2">mydummyapi.com</div>
                <div className="text-3xl font-bold text-foreground mb-2" data-testid="text-donation-amount">
                  {amount}
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setAmount(amount === "$5.00" ? "$10.00" : "$5.00")}
                  data-testid="button-change-amount"
                >
                  Change amount
                </Button>
              </div>
              
              <Button 
                className="w-full mb-6" 
                size="lg"
                onClick={handleSupport}
                data-testid="button-support-donate"
              >
                Support Us
              </Button>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-3">Supported payment methods:</p>
                <div className="flex justify-center gap-2 flex-wrap">
                  {paymentMethods.map((method) => (
                    <Badge 
                      key={method.code} 
                      className={`${method.color} text-white`}
                      data-testid={`badge-payment-${method.code.toLowerCase()}`}
                    >
                      {method.code}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}