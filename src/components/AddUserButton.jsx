import React from 'react'

const AddUserButton = React.memo(({ onClick }) => {
    console.log("AddUserButton rendered");
    return <button onClick={onClick}>Add User</button>;
})

export default AddUserButton