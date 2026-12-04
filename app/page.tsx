"use client";

import { FormEvent, useState } from "react";
import Script from "next/script";

const RATE = 120;
const HOST_EMAIL = process.env.NEXT_PUBLIC_HOST_EMAIL ?? "host@example.com";

function getToday() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

export default function Home() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", dates: "" });
  const [submitted, setSubmitted] = useState(false);

  const nightCount =
    checkIn && checkOut
      ? Math.round(
          (new Date(`${checkOut}T00:00:00`).getTime() -
            new Date(`${checkIn}T00:00:00`).getTime()) /
            86_400_000,
        )
      : 0;
  const today = getToday();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = {
      name: name.trim() ? "" : "Enter your name.",
      email: /^\S+@\S+\.\S+$/.test(email)
        ? ""
        : "Enter a valid email address.",
      dates:
        nightCount > 0
          ? ""
          : "Pick a check-out date after check-in.",
    };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email || nextErrors.dates) return;

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Guests: ${guests}`,
      `Total: $${nightCount * RATE}`,
      "",
      message,
    ].join("\n");
    setSubmitted(true);
    window.location.href = `mailto:${HOST_EMAIL}?subject=${encodeURIComponent(
      "Booking request: Palm House",
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <main className="wrap">
        <section>
          <h1>
            <span className="sun" aria-hidden="true" />
            Palm House
          </h1>
          <p className="lede">
            A bright two-bedroom apartment on a quiet street, ten minutes from
            the beach. Book direct and talk straight to your host.
          </p>
          <ul className="facts">
            <li>Sleeps 4</li>
            <li>2 bedrooms</li>
            <li>Fast Wi-Fi</li>
            <li>Self check-in</li>
          </ul>
          <h2>What’s included</h2>
          <ul className="inc">
            <li>Air conditioning in every room</li>
            <li>Fully equipped kitchen</li>
            <li>Backup power and water</li>
            <li>Secure parking</li>
            <li>Fresh linen and towels</li>
            <li>Workspace with desk</li>
          </ul>
          <h2>House rules</h2>
          <ul className="rules">
            <li>Check-in from 2 pm, check-out by 11 am</li>
            <li>No parties or smoking indoors</li>
            <li>Quiet hours from 10 pm</li>
          </ul>
        </section>

        <form id="contact-form" noValidate onSubmit={handleSubmit}>
          <div className="fields" hidden={submitted}>
            <div className="price">
              $120 <small>per night</small>
            </div>
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-describedby={errors.name ? "e-name" : undefined}
            />
            <p className="err" id="e-name" aria-live="polite">
              {errors.name}
            </p>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby={errors.email ? "e-email" : undefined}
            />
            <p className="err" id="e-email" aria-live="polite">
              {errors.email}
            </p>
            <div className="row">
              <div>
                <label htmlFor="check-in">Check-in</label>
                <input
                  id="check-in"
                  name="check-in"
                  type="date"
                  min={today}
                  required
                  value={checkIn}
                  onChange={(event) => {
                    setCheckIn(event.target.value);
                    if (checkOut && event.target.value >= checkOut) {
                      setCheckOut("");
                    }
                  }}
                />
              </div>
              <div>
                <label htmlFor="check-out">Check-out</label>
                <input
                  id="check-out"
                  name="check-out"
                  type="date"
                  min={checkIn || today}
                  required
                  value={checkOut}
                  onChange={(event) => setCheckOut(event.target.value)}
                />
              </div>
            </div>
            <p className="err" id="e-dates" aria-live="polite">
              {errors.dates}
            </p>
            <label htmlFor="guests">Guests</label>
            <select
              id="guests"
              name="guests"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            >
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
            </select>
            <label htmlFor="message">Message (optional)</label>
            <textarea
              id="message"
              name="message"
              placeholder="Arrival time, special requests…"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <div className="total">
              <span>
                {nightCount > 0
                  ? `${nightCount} ${nightCount === 1 ? "night" : "nights"}`
                  : "Choose your dates"}
              </span>
              <span>{nightCount > 0 ? `$${nightCount * RATE}` : ""}</span>
            </div>
            <button type="submit">Request to book</button>
            <p className="note">
              No payment now. Your host confirms availability first.
            </p>
          </div>
          {submitted && (
            <div className="done" role="status" aria-live="polite">
              <h2>Request sent</h2>
              <p>
                Thanks, {name.trim().split(/\s+/)[0]}. Your host will reply to{" "}
                {email} to confirm {nightCount}{" "}
                {nightCount === 1 ? "night" : "nights"}.
              </p>
            </div>
          )}
        </form>
      </main>
      <Script
        src="https://app.crm360online.com/capture.js"
        strategy="afterInteractive"
        data-endpoint="https://crm-vertical-saas.onrender.com/api/v1/public/leads/inbound"
        data-key="pk_live_eb18c1ce7b4226d83cf459cfc8f3bc7b1d6dff6e7d0c40a0"
        data-selector="#contact-form"
        data-tags=""
      />
    </>
  );
}
