function RandomNumber(props : { min: number, max: number }) {
    const randomNumber = Math.floor(Math.random() * (props.max - props.min + 1)) + props.min;
    return <>
        <h1>Random Number: {randomNumber}</h1>
    </>
}

export default RandomNumber