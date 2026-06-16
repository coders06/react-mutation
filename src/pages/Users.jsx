import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
} from "../services/userService";

import UserCard from "../components/UserCard";

function Users() {
    const queryClient = useQueryClient();

    const { data, isLoading, error } = useQuery({
        queryKey: ["users"],
        queryFn: getUsers,
    });

    const createMutation = useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["users"],
            });
        },
    });

    const updateMutation = useMutation({
        mutationFn: updateUser,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["users"],
            });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["users"],
            });
        },
    });

    if (isLoading) return <h1>Loading...</h1>;

    if (error) return <h1>Error...</h1>;

    return (
        <div>
            <button
                onClick={() =>
                    createMutation.mutate({
                        name: "New User",
                        email: `test${Date.now()}@gmail.com`,
                    })
                }
            >
                Add User
            </button>

            {data?.map((user) => (
                <div key={user.id}>
                    <UserCard user={user} />

                    <button
                        onClick={() =>
                            updateMutation.mutate(user.id)
                        }
                    >
                        Update
                    </button>

                    <button
                        onClick={() =>
                            deleteMutation.mutate(user.id)
                        }
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Users;