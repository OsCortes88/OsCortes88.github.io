import { useCallback, useState } from "react";
import SectionHeading from "./SectionHeader";
import Turnstile from "./Turnstile";
import { sendContactMessage } from "../utils/sendContactMessage";

// The one they pick goes in the subject of the email
const TOPICS = [
  "Job opportunity",
  "Website project",
  "Collaboration",
  "General question",
];

// Returns a message for each field that needs fixing, in page order
function findErrors({ firstName, lastName, email, topic, message }) {
  const errors = {};
  if (!firstName.trim()) errors.firstName = "Enter your first name.";
  if (!lastName.trim()) errors.lastName = "Enter your last name.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim()))
    errors.email = "Enter an email like name@example.com.";
  if (!topic) errors.topic = "Pick what this is about.";
  if (!message.trim()) errors.message = "Write a short message.";
  return errors;
}

// The form is gone once it sends, so move keyboard focus to what replaced it
const focusOnShow = (element) => element?.focus();

// Hidden from screen readers, which already say "required" for each field
function RequiredStar() {
  return (
    <span aria-hidden="true" className="text-accent">
      {" "}
      *
    </span>
  );
}

function Field({ as: Tag = "input", name, label, error, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name}>
        {label}
        <RequiredStar />
      </label>
      <Tag
        id={name}
        name={name}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="min-h-12 w-full rounded-button border-2 border-bar-before bg-page px-4 py-2.5 text-ink aria-invalid:border-red-300"
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  // "idle", "sending", "sent" or "failed"
  const [status, setStatus] = useState("idle");
  const [token, setToken] = useState("");
  const [checkFailed, setCheckFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Same function between renders, so the Turnstile widget doesn't restart
  const handleToken = useCallback((value) => {
    setToken(value);
    if (value) setCheckFailed(false);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const found = findErrors(values);
    if (!token) found.token = "Wait for the security check, then try again.";
    setErrors(found);
    setStatus("idle");

    const [firstError] = Object.keys(found);
    if (firstError) {
      // [name="..."] also finds the first of the topic choices
      form.querySelector(`[name="${firstError}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendContactMessage({ ...values, token });
      setStatus("sent");
    } catch {
      setStatus("failed");
      // Each token works once, so get a new one for the next try
      setAttempt((count) => count + 1);
    }
  };

  let problem = "";
  if (status === "failed")
    problem = "That didn’t send. Your message is still here, so try again.";
  else if (checkFailed && !token) problem = "The security check didn’t load.";
  else if (errors.token && !token) problem = errors.token;

  if (status === "sent") {
    return (
      <div ref={focusOnShow} tabIndex={-1} className="flex flex-col gap-3">
        <SectionHeading>Message sent</SectionHeading>
        <p className="text-lg max-md:text-center">
          Thanks for reaching out. I’ll reply by email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 max-md:text-center">
        <SectionHeading>Send a message</SectionHeading>
        <p>
          All fields are required
          <RequiredStar />
        </p>
      </div>
      <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
        <Field
          name="firstName"
          label="First name"
          autoComplete="given-name"
          maxLength={45}
          error={errors.firstName}
        />
        <Field
          name="lastName"
          label="Last name"
          autoComplete="family-name"
          maxLength={45}
          error={errors.lastName}
        />
      </div>
      <Field
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        maxLength={254}
        error={errors.email}
      />

      <fieldset aria-describedby={errors.topic ? "topic-error" : undefined}>
        <legend className="mb-2">
          What is this about?
          <RequiredStar />
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {TOPICS.map((topic) => (
            <label
              key={topic}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-button border-2 border-bar-before px-4 has-checked:border-accent"
            >
              <input
                type="radio"
                name="topic"
                value={topic}
                required
                className="size-5 accent-accent"
              />
              {topic}
            </label>
          ))}
        </div>
        {errors.topic && (
          <p id="topic-error" className="mt-2 text-red-300">
            {errors.topic}
          </p>
        )}
      </fieldset>

      <Field
        as="textarea"
        name="message"
        label="Message"
        rows={6}
        maxLength={5000}
        error={errors.message}
      />

      <Turnstile key={attempt} onToken={handleToken} onError={setCheckFailed} />

      {/* Always on the page, so screen readers announce what appears in it */}
      <div role="alert" className="text-red-300 empty:hidden">
        {problem && <p>{problem}</p>}
      </div>

      <button
        type="submit"
        aria-disabled={status === "sending"}
        className="min-h-12 cursor-pointer rounded-button bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-dark aria-disabled:cursor-default aria-disabled:opacity-60 sm:self-start"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
