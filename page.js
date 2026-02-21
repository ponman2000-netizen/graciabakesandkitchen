
"use client";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [booking, setBooking] = useState("");

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>Gracia Bakes & Kitchen</h1>
      <p>Premium Catering Services for Weddings, Birthdays & Events.</p>

      <h2>Our Menu</h2>
      <ul>
        <li>Jollof Rice</li>
        <li>Fried Rice</li>
        <li>Chicken</li>
        <li>Semo, Fufu, Amala, Tuwo Shinkafa</li>
        <li>Soups (Egusi, Ogbono, Efo)</li>
        <li>Meat Pie</li>
        <li>Cakes</li>
      </ul>

      <h2>Book an Event</h2>
      <textarea
        placeholder="Enter booking details..."
        value={booking}
        onChange={(e) => setBooking(e.target.value)}
        style={{ width: "100%", height: "100px" }}
      />
      <br /><br />
      <button onClick={() => alert("Booking Submitted!")}>
        Submit Booking
      </button>

      <h2>Contact Us</h2>
      <textarea
        placeholder="Send a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "100%", height: "100px" }}
      />
      <br /><br />
      <button onClick={() => alert("Message Sent!")}>
        Send Message
      </button>
    </div>
  );
}
