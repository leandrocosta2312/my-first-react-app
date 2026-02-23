import { Button } from "../ui/button";

function CounterButtons(props: { onIncrement: () => void, onDecrement: () => void }) {
    return (<div className="flex gap-4">
        <Button
            onClick={props.onIncrement}
            className="flex-1 "
        >
            Increment
        </Button>

        <Button
            onClick={props.onDecrement}
            className="flex-1"
        >
            Decrement
        </Button>
    </div>

    );
}

export default CounterButtons 