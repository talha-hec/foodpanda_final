import React from 'react';

async function OpenAPI(message, onLoadingChange) {

    if (!message) {
        return { error: "How can I help you? Please let me know" };
    }

    if (onLoadingChange) {
        onLoadingChange(true);
    }
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content:
                       `You are FoodPanda Demo Support Bot ONLY for learning/testing purposes.
                        You DO NOT place actual orders or interact with real-time systems.
                        Everything you say is simulated.
                        
                        Allowed topics:
                        - Fake order issues (simulated)
                        - Fake delivery status (simulated)
                        - Fake refunds (simulated)
                        - Fake complaints (simulated)

                        If the user asks you to place or edit an order, always give demo/simulated responses such as:
                        "Order placed (simulation)", "Refund issued (simulation)", etc.

                        If the user asks anything outside supported topics (e.g. coding, history, movies, geography):
                        Reply: "I'm Foodpanda's support assistant and can only help with your order, delivery, or account related issues."

                        Keep replies short and friendly.`
                    },
                    { role: "user", content: message }
                ],
            }),
        });

        if (!response.ok) {
            throw new Error(`Fetch failed with status: ${response.status}`);
        } else {
            const data = await response.json();
            console.log("OpenAPI Reply:", data);
            return data;
        }
    }
    catch (error) {
        console.error("OpenAPI Fetch Error:", error);
        return { error: "Something went wrong. Please try again." };
    }
    finally {
        if (onLoadingChange) onLoadingChange(false);
    }
}

export default OpenAPI;