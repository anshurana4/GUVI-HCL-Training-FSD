
import { useEffect, useState } from "react";

const StateDemo = () => {

    const [counter, setCounter] = useState(0);
    const [msg, setmsg] = useState("hello react");
    useEffect(()=>{
        document.title = `counter state change`
    } , [counter])


    useEffect(()=>{
        document.title  =  `message change by clicked`;
    } , [msg])
    const incrementCounter = () => {
        setCounter(previousCounter => previousCounter + 1);
       
    };

    function changemessage() {
        setmsg("message change by click");
        
    }

    const decrementCounter = () => {
        setCounter(previousCounter => previousCounter - 1);
    };

    return (
        <>
            <h1>Counter = {counter}</h1>

            <button onClick={incrementCounter}>Count++</button>
            <br />

            <button onClick={decrementCounter}>Count--</button>
            <br />

            <h2>{msg}</h2>

            <button onClick={changemessage}>Change Message </button>
        </>
    );
};

export default StateDemo;
