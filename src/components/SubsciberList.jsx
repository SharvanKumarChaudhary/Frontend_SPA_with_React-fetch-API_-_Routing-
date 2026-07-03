function SubscriberList({ subscribers }) {
  return (
    <div>
      {subscribers.map((subscriber) => (
        <div
          key={subscriber._id}
          style={{
            border: "1px solid #ccc",
            margin: "10px 0",
            padding: "10px",
          }}
        >
          <h3>{subscriber.name}</h3>
          <p>{subscriber.subscribedToChannel}</p>
        </div>
      ))}
    </div>
  );
}

export default SubscriberList;