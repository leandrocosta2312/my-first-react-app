import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

function Lottery() {
    const [quantity, setQuantity] = useState(6);
    const [numbers, setNumbers] = useState<number[]>([]);
    
    function generateOneNumber(min: number, max: number, array: number[]): number {
        const randomNumber = Math.floor(Math.random() * (max + 1 - min)) + min;
        return array.includes(randomNumber)
            ? generateOneNumber(min, max, array)
            : randomNumber;
    }

    function generateNumbers(quantity: number) {
        const numeros = Array(quantity)
            .fill(0)
            .reduce((nums) => {
                const novoNumero = generateOneNumber(1, 60, nums);
                return [...nums, novoNumero];
            }, [])
            .sort((n1: number, n2: number) => n1 - n2);

        return numeros;
    }

    return (
        <div className="max-w-md mx-auto space-y-8">
            <div className="border-b border-white/10 pb-8 space-y-6">

                <div className="flex flex-col space-y-2">
                    <Label className="text-sm text-gray-300">
                        Quantity
                    </Label>

                    <Input
                        type="number"
                        min={1}
                        max={15}
                        className="w-24"
                        value={quantity}
                        onChange={(e) => {
                            setQuantity(Number(e.target.value));
                        }} />
                </div>
                <div className="flex flex-col space-y-2">
                    <Button onClick={() => {
                        const numbers = generateNumbers(quantity);
                        setNumbers(numbers);
                    }}>Generate numbers</Button>
                </div>
                <div className="flex flex-col space-y-2">
                    <Badge variant="secondary" className="text-lg font-medium text-white">
                        {numbers.join(" - ")}
                    </Badge>
                </div>                
            </div>
        </div>
    );
}

export default Lottery;