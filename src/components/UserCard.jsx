function UserCard({ user }) {
    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
            }}
        >
            <h2>{user.name}</h2>

            <p>
                <b>Email:</b> {user.email}
            </p>

            <p>
                <b>Username:</b> {user.username}
            </p>

            <p>
                <b>Phone:</b> {user.phone}
            </p>
        </div>
    );
}

export default UserCard;