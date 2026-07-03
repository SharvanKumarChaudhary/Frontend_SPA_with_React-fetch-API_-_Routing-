import { useState } from "react";
import api from "../api";

function AddSubscriber() {
  const [name, setName] = useState("");
  const [channel, setChannel] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/subscribers", {
        name,
        subscribedToChannel: channel,
      });

      alert("Subscriber added successfully!");

      setName("");
      setChannel("");
    } catch (error) {
      console.error(error);
      alert("Failed to add subscriber.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Subscriber</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Subscriber Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Subscribed Channel"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            required
          />
        </div>

        <button type="submit">Add Subscriber</button>
      </form>
    </div>
  );
}

export default AddSubscriber;