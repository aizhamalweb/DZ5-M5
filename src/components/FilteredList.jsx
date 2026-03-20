import React, { use, useCallback, useMemo, useState } from 'react'
import AddUserButton from './AddUserButton';

const initialUsers = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
]

function FilteredList() {
    const [users, setUsers] = useState(initialUsers);
    const [filter, setFilter] = useState("");

    const handleAddUser = useCallback(() => {
        const newUser = { id: users.length + 1, name: `User${users.length + 1}` };
        console.log("Adding user:", newUser);
        setUsers((prev) => [...prev, newUser]);
    }, [users]);

    const filteredUsers = useMemo(() => {
        console.log("Filtering users with:", filter);
        return users.filter((user) => 
            user.name.toLowerCase().includes(filter.toLowerCase()));
    }, [users, filter]);

    console.log("FilteredList rendered");

  return (
    <div>
        <h2>Filtered List</h2>
        <input 
            type="text" 
            placeholder='Filter by name'
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
        />
        <ul>
            {filteredUsers.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    <AddUserButton onClick={handleAddUser} />
    </div>
  )
}

export default FilteredList