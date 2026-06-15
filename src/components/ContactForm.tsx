"use client";

import FadeIn from "@/components/FadeIn";
import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-zinc-900/50 px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Get in touch
          </h2>
          <p className="mt-3 text-zinc-400">
            Have a project in mind? Send a message and I&apos;ll get back to you
            within a couple of days.
          </p>
        </FadeIn>

        <FadeIn delay={150}>
          {submitted ? (
            <p className="mt-8 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">
              Thanks for reaching out! This demo form doesn&apos;t send email yet,
              but your message was captured locally.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-300">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-lg border border-violet-500/30 bg-zinc-950 px-4 py-3 text-sm text-white outline-none ring-violet-500 focus:ring-2"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-lg border border-violet-500/30 bg-zinc-950 px-4 py-3 text-sm text-white outline-none ring-violet-500 focus:ring-2"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full rounded-lg border border-violet-500/30 bg-zinc-950 px-4 py-3 text-sm text-white outline-none ring-violet-500 focus:ring-2"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-violet-500"
              >
                Send message
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
