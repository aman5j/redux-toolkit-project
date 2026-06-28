import { useSelector } from "react-redux";

function UserList () {
    const users = useSelector(
        state => state.users.users
    );

    return (
        <div>
            {
                users.map(user => (
                    <h3 key={user.id}>
                        {user.name}
                    </h3>
                ))
            }
        </div>
    )
}
export default UserList;
