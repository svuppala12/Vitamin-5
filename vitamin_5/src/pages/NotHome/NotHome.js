import React, { useState, useEffect } from "react";

const NotHome = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Prevent negative values
    if (count < 0) {
      setCount(0);
      return;
    }

    // Show / hide "You passed 5!" message
    if (count >= 5) {
      setMessage("You passed 5!");
    } else {
      setMessage("");
    }
  }, [count]);

  return (
    <div className="page">
      <h1>Not Home Page</h1>
      <h2>Counter: {count}</h2>

      {message && <p className="message">{message}</p>}

      <button onClick={() => setCount((c) => c + 1)}>Increase</button>
      <button onClick={() => setCount((c) => c - 1)}>Decrease</button>
    </div>
  );
};

export default NotHome;