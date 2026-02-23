import { Component } from "react";
import CounterButtons from "./counterButtons";
import CounterDisplay from "./counterDisplay";
import CounterForm from "./counterForm";

class Counter extends Component {

    state = {
        count: 0,
        steps: 1
    }

    inc = () => {
        this.setState({ count: this.state.count + this.state.steps });
    }

    dec = () => {
        this.setState({ count: this.state.count - this.state.steps });
    }

    stepsChanged = (value: number) => {
        this.setState({ steps: value });
    }


    render() {
        return (
            <div className="max-w-md mx-auto space-y-8">
                <div className="border-b border-white/10 pb-8 space-y-6">

                    <h1 className="scroll-m-20 text-2xl font-extrabold tracking-tight lg:text-2xl">
                        Counter
                    </h1>
                    
                    <CounterForm steps={this.state.steps} stepsChanged={this.stepsChanged}></CounterForm>                    
                    <CounterButtons onIncrement={this.inc} onDecrement={this.dec}></CounterButtons>
                    <CounterDisplay count={this.state.count}></CounterDisplay>

                </div>
            </div>
        );
    }
}

export default Counter;