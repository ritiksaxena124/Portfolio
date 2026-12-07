"use client";

import { Button } from "@ui-sdk/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Textarea } from "@ui-sdk/react/textarea";
import { Check, Copy, Send, X } from "lucide-react";
import { useState, type ReactNode } from "react";

const EMAIL = "ritiksaxena124@gmail.com";

export function ContactDialog({ trigger }: { trigger?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill out your name, email, and message.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setSubmitted(false);
      setError("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger ? (
        <DialogTrigger render={<span className="inline-flex">{trigger}</span>} />
      ) : (
        <DialogTrigger className="inline-flex cursor-pointer items-center text-sm text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          Send a message
        </DialogTrigger>
      )}

      <DialogBackdrop className="fixed inset-0 z-50 bg-foreground/25" />
      <DialogContent className="fixed top-1/2 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-card p-6 text-card-foreground shadow-[0_8px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Get in touch
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Send a note or copy my email address below.
            </DialogDescription>
          </div>
          <DialogClose
            aria-label="Close contact dialog"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </DialogClose>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 rounded-md border border-border bg-muted/50 px-3 py-2">
          <span className="truncate font-mono text-xs text-foreground">
            {EMAIL}
          </span>
          <Button
            onClick={handleCopyEmail}
            className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                Copy
              </>
            )}
          </Button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-3 rounded-md border border-border bg-muted/40 p-4 text-center">
            <p className="text-sm font-medium text-foreground">
              Opening your email client
            </p>
            <p className="text-xs text-muted-foreground">
              Thanks for reaching out, {name.trim()}.
            </p>
            <DialogClose className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md border border-border bg-card px-4 text-xs font-medium text-foreground hover:bg-muted">
              Close
            </DialogClose>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <Field invalid={Boolean(error && !name.trim())}>
              <FieldLabel className="mb-1.5 block text-xs font-medium text-foreground">
                Name
              </FieldLabel>
              <Input
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                autoComplete="name"
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-base text-foreground placeholder:text-subtle-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/20 sm:text-sm"
              />
            </Field>

            <Field invalid={Boolean(error && !email.trim())}>
              <FieldLabel className="mb-1.5 block text-xs font-medium text-foreground">
                Email
              </FieldLabel>
              <Input
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                autoComplete="email"
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-base text-foreground placeholder:text-subtle-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/20 sm:text-sm"
              />
            </Field>

            <Field invalid={Boolean(error && !message.trim())}>
              <FieldLabel className="mb-1.5 block text-xs font-medium text-foreground">
                Message
              </FieldLabel>
              <Textarea
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What are you working on?"
                rows={3}
                className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-subtle-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/20 sm:text-sm"
              />
              {error && (
                <FieldError className="mt-1.5 text-xs text-destructive">
                  {error}
                </FieldError>
              )}
            </Field>

            <div className="flex items-center justify-end gap-2 pt-1">
              <DialogClose className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                Cancel
              </DialogClose>
              <Button
                type="submit"
                className="inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md bg-foreground px-4 text-xs font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Send className="h-3 w-3" aria-hidden="true" />
                Send
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
