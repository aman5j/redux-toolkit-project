import { useDispatch } from "react-redux"
import { addUser } from "../features/users/userSlice"

function AddUser () {
    const dispatch = useDispatch();


    const handleAdd = () => {
        dispatch(
            addUser({
                id: Date.now(),
                name: "Aman",
            })
        )
    }


    return(<>
        <button onClick={handleAdd}>
            Add User
        </button>
    </>)
}

export default AddUser;