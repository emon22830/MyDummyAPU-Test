import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const paymentMethods = [
  { name: "American Express", code: "AE", color: "bg-blue-600" },
  { name: "Mastercard", code: "MC", color: "bg-red-600" },
  { name: "Visa", code: "V", color: "bg-blue-800" },
  { name: "Google Pay", code: "GP", color: "bg-gray-600" },
  { name: "Link", code: "LK", color: "bg-green-600" }
];

export default function SupportHero() {
  const [amount, setAmount] = useState("5");
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState("5");

  const handleSupport = () => {
    console.log('Support Us button clicked');
    // In a real app, this would integrate with payment processing
  };

  const handleChangeAmount = () => {
    if (isEditing) {
      setAmount(inputValue);
      setIsEditing(false);
    } else {
      setInputValue(amount);
      setIsEditing(true);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9.]/g, '');
    setInputValue(value);
  };

  return (
    <section className="py-20">
      <div className="w-10.5/12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-normal font-sans text-foreground mb-6" data-testid="text-support-title">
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
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center">
                      <span className="text-3xl font-normal text-foreground mr-1">$</span>
                      <Input 
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        className="text-2xl font-normal text-center w-24 h-12"
                        placeholder="5"
                        data-testid="input-donation-amount"
                      />
                    </div>
                    <div className="flex gap-2 justify-center">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleChangeAmount}
                        data-testid="button-save-amount"
                      >
                        Save
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setIsEditing(false)}
                        data-testid="button-cancel-amount"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-3xl font-normal text-foreground mb-2" data-testid="text-donation-amount">
                      ${amount}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleChangeAmount}
                      data-testid="button-change-amount"
                    >
                      Change amount
                    </Button>
                  </>
                )}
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