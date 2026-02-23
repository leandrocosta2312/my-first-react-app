import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";

function CounterForm(props: any) {
    return (
        <div className="flex flex-col space-y-4">
 
            <div className="flex flex-col space-y-2">
                <Label className="text-sm text-gray-300">
                    Steps
                </Label>

                <Input
                    type="number"
                    value={props.steps}
                    onChange={(e) => {
                        const value = e.target.value;
                        const nextStep = value === "" ? 0 : Number(value);
                        props.stepsChanged(Number.isFinite(nextStep) ? nextStep : 0);
                    }}
                    className="w-24"
                />
            </div>
        </div>
    );
}

export default CounterForm;
