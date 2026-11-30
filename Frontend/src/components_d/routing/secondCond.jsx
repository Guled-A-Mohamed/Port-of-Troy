import React, { useEffect, useState } from 'react';

function SenderComponent() {
    const [myString, setMyString] = useState('wasdwasd');

    useEffect(() => {
        const sendOnLoad = async () => {
            try {
                // Added ?lang=en&slug=test-slug so PHP's resolvePath doesn't reject it with a 400 error
                const response = await fetch('http://localhost/Port-of-Troy/Backend/LanJson.php?lang=en&slug=test-slug', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: new URLSearchParams({
                        secondCondition: myString,
                        description: "test",      // Required by handleSave later
                        openingHours: "test"
                    })
                });

                if (response.ok) {
                    const result = await response.json();
                    console.log('Passed! Server response:', result);
                } else {
                    const errorData = await response.json();
                    console.log(`Failed (Status ${response.status}):`, errorData);
                }
                
            } catch (error) {
                console.error('Fetch error:', error);
            }
        };

        sendOnLoad();
    }, []);

    return null;
}

export default SenderComponent;
