import React, { useEffect, useState } from 'react';

function SenderComponent() {
    const [myString, setMyString] = useState('wasdwasd');

    useEffect(() => {
        const sendString = async () => {
            const response = await fetch('http://localhost/Port-of-Troy/backend/LanJson.php', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify({ myString })
            })
        }
    }, []);

    return null;
}

export default SenderComponent;
