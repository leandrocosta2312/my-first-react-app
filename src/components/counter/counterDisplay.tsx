import { Badge } from "../ui/badge";

function CounterDisplay(props: { count: number }) {
    return (
        <div>
            <Badge variant="secondary" className="text-lg font-medium text-white">
                Value: {props.count}
            </Badge>
        </div>
    );
}   

export default CounterDisplay;