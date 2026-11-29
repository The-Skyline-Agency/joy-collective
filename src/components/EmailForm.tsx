"use client";

import { useId, useState } from "react";

// No backend yet: submitting clears the field and shows the thank-you. Wire the real list provider before launch:
// send the email to it before the reset below.
export default function EmailForm() {
  const id = useId();
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.currentTarget.reset();
        setDone(true);
      }}
      className="w-full max-w-md"
    >
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-2 rounded-full bg-[#f8f6f1] p-1.5 pl-5 ring-1 ring-[#151412]/10 transition-shadow focus-within:ring-2 focus-within:ring-[#7d756a]">
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="send"
          required
          // Typing a new address brings the Subscribe button back.
          onChange={() => done && setDone(false)}
          placeholder="Your email address"
          // 16px: iOS zooms the page on focus for anything smaller.
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-black outline-none placeholder:text-[#4f4a43]"
        />
        <button
          type="submit"
          disabled={done}
          // Colour, hover and press styles live in page.css (.jc-btn).
          className="jc-btn shrink-0 rounded-full px-5 py-2.5 text-sm font-medium text-white"
        >
          {/* Both labels share one grid cell, so the button keeps the wider width and the field doesn't jump. */}
          <span className="grid">
            <span className="invisible [grid-area:1/1]" aria-hidden>
              Subscribe
            </span>
            <span key={String(done)} className={`[grid-area:1/1] ${done ? "ef-swap" : ""}`}>
              {done ? "Thank you" : "Subscribe"}
            </span>
          </span>
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {done ? "Thank you. You're on the list for event updates." : ""}
      </p>
    </form>
  );
}
