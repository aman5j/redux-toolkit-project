import { useDispatch} from "react-redux"
import { Decrement, Increment } from "../redux/counterSlice";
import { useSelector } from "react-redux"
import { store } from "../redux/store";

export default function Home() {
    const dispatch = useDispatch();
    const counter = useSelector((store) => store.counterStore.counter)

    return (<>
        <h2>Home Page!</h2>
        <div style={{display: "flex", gap: "20px", justifyContent: "center"}}>
            <button 
                onClick={()=> dispatch(Increment())}
            >
                Increment
            </button>
            <span>{counter}</span>
            <button 
                onClick={()=> dispatch(Decrement())}
            >
                Decrement
            </button>
        </div>
    </>)
}