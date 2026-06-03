"use client";

import { FormEvent, useState } from "react";

type FormState = {
  status: "idle" | "saving" | "success" | "error";
  message: string | null;
};

const initialState: FormState = {
  status: "idle",
  message: null,
};

export function WaitlistForm() {
  const [state, setState] = useState<FormState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "saving", message: null });

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Unable to save your request.");
      }

      event.currentTarget.reset();
      setState({ status: "success", message: result.message ?? "Saved." });
    } catch (error) {
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "Unable to save your request.",
      });
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <div className="inputGrid">
        <label>
          Full name
          <input name="fullName" placeholder="Avery Jordan" required type="text" />
        </label>
        <label>
          Work email
          <input name="email" placeholder="avery@team.com" required type="email" />
        </label>
      </div>

      <div className="inputGrid">
        <label>
          Team name
          <input name="teamName" placeholder="Northline Studio" type="text" />
        </label>
        <label>
          Priority
          <select defaultValue="launch-readiness" name="notes">
            <option value="launch-readiness">Launch readiness audit</option>
            <option value="checkout-setup">Checkout setup</option>
            <option value="crm-routing">CRM and lead routing</option>
          </select>
        </label>
      </div>

      <button className="buttonPrimary" disabled={state.status === "saving"} type="submit">
        {state.status === "saving" ? "Saving your request..." : "Save my setup request"}
      </button>

      {state.message ? (
        <p className={state.status === "error" ? "feedbackError" : "feedbackSuccess"}>{state.message}</p>
      ) : null}
    </form>
  );
}