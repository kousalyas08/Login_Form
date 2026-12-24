import { useState } from "react";

export default function PasswordInput(props) {
  const [show, setShow] = useState(false);

  return (
    <div className="password-box">
      <input {...props} type={show ? "text" : "password"} />
      <button type="button" className="eye" onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
  <circle cx="12" cy="12" r="3" />
  {show && <path d="M3 3l18 18" />}
</svg>
      </button>
    </div>
  );
}