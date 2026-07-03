import { useEffect, useState } from "react";
import api from "../api";

function Home() {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    getSubscribers();
  }, []);

  const getSubscribers = async () => {
    try {
      const response = await api.get("/subscribers");
      setSubscribers(response.data);
    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(err.response.data.message);
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Subscriber Management System</h1>

      <button onClick={logout}>Logout</button>

      <hr />

      {subscribers.length === 0 ? (
        <h3>No Subscribers Found</h3>
      ) : (
        subscribers.map((subscriber) => (
          <div
            key={subscriber._id}
            style={{
              border: "1px solid gray",
              marginBottom: "10px",
              padding: "10px",
            }}
          >
            <h3>{subscriber.name}</h3>
            <p>{subscriber.subscribedToChannel}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;