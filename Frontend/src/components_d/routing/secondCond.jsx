import React, { useEffect, useState } from 'react';

function SenderComponent() {
    const [myString, setMyString] = useState('wasdwasd');

    useEffect(() => {
        const sendOnLoad = async () => {
            try {
                const response = await fetch('handler.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams({
                        secondCondition: myString // Sends "wasdwasd"
                    })
                });

                if (response.ok) {
                    const result = await response.json();
                    console.log('Passed! Server response:', result);
                } else {
                    // This catches your 401 error from PHP
                    const errorData = await response.json();
                    console.log(`Failed: (Status ${response.status}):`, errorData);
                }
                
            } catch (error) {
                console.error('Error:', error);
            }
        };

        sendOnLoad();
    }, []);
}

export default SenderComponent;