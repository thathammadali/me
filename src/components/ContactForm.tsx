"use client";
import { useActionState } from "react";
import { submitInquiry, type ContactState } from "@/app/(frontend)/contact/actions";

const initialState: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitInquiry, initialState);

  if (state.status === "sent") {
    return (
      <div role="status" className="plate max-w-xl">
        <p className="font-display text-lg font-semibold text-ink">Message sent</p>
        <p className="mt-2 text-sm text-graphite">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="max-w-xl space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm text-ink">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-1.5 w-full border border-hair bg-transparent px-3 py-2 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full border border-hair bg-transparent px-3 py-2 text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="reason" className="block text-sm text-ink">
            Regarding
          </label>
          <select
            id="reason"
            name="reason"
            defaultValue="project"
            className="mt-1.5 w-full border border-hair bg-sweep px-3 py-2 text-sm text-ink"
          >
            <option value="project">A project</option>
            <option value="role">A role</option>
            <option value="other">Something else</option>
          </select>
        </div>

        <div>
          <label htmlFor="projectType" className="block text-sm text-ink">
            Discipline (optional)
          </label>
          <select
            id="projectType"
            name="projectType"
            defaultValue=""
            className="mt-1.5 w-full border border-hair bg-sweep px-3 py-2 text-sm text-ink"
          >
            <option value="">Not sure yet</option>
            <option value="3D visualization or animation">3D visualization or animation</option>
            <option value="3D and AR product experience">3D and AR product experience</option>
            <option value="Web application or architecture">Web application or architecture</option>
            <option value="AI integration or RAG">AI integration or RAG</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm text-ink">
          Brief
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="What are you building, what timeline are you working with, and what do you need help on?"
          className="mt-1.5 w-full border border-hair bg-transparent px-3 py-2 text-sm text-ink placeholder:text-graphite/70"
        />
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-sm text-ink underline decoration-signal underline-offset-4">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-sweep disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send brief"}
      </button>
    </form>
  );
}
