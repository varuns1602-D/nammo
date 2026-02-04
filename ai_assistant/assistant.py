import requests

URL = "http://localhost:11434/api/chat"
MODEL = "llama3"

print("Local AI Assistant (type 'exit' to quit)\n")

messages = []

while True:
    user_input = input("You: ")
    if user_input.lower() == "exit":
        break

    messages.append({"role": "user", "content": user_input})

    response = requests.post(
        URL,
        json={
            "model": MODEL,
            "messages": messages,
            "stream": False
        }
    )

    ai_reply = response.json()["message"]["content"]
    messages.append({"role": "assistant", "content": ai_reply})

    print("\nAI:", ai_reply, "\n")
