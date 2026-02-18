import { useState } from "react";
import axios from "axios";
import PageWrapper from "../components/PageWrapper";

function USSD() {
  const [phone, setPhone] = useState("");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendUSSD = async () => {
    if (!phone) return;

    const res = await axios.post("https://dialpay-backend.onrender.com/api/ussd", {
      phone,
      text: input,
    });

    setMessages([...messages, { user: input }, { bot: res.data.message }]);
    setInput("");
  };

  return (
      <PageWrapper>
    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-700 flex items-center justify-center">

      <div className="bg-black w-[350px] h-[650px] rounded-3xl p-4 shadow-2xl">

        <div className="bg-white h-full rounded-2xl flex flex-col">

          <div className="bg-purple-700 text-white text-center p-3 font-semibold">
            Dial *99# Simulator
          </div>

          <div className="p-3 border-b">
            <input
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {messages.map((msg, i) => (
              <div key={i}>
                {msg.user && (
                  <div className="text-right text-purple-700">
                    {msg.user}
                  </div>
                )}
                {msg.bot && (
                  <div className="bg-gray-200 p-2 rounded">
                    {msg.bot}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type reply..."
              className="flex-1 border p-2 rounded"
            />
            <button
              onClick={sendUSSD}
              className="bg-purple-700 text-white px-4 rounded"
            >
              Send
            </button>
          </div>

        </div>
      </div>

    </div>

    </PageWrapper>
  );
}

export default USSD;
