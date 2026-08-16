"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PHONE_PATTERN = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!PHONE_PATTERN.test(phone.trim())) {
      setError("Please enter a valid Indian phone number (e.g. +91 98765 43210).");
      return;
    }

    setStatus("submitting");

    const form = new FormData(event.currentTarget);
    const body = {
      name: form.get("name"),
      phone: phone.trim(),
      message: form.get("message"),
    };

    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Something went wrong.");
      setStatus("error");
      return;
    }

    setStatus("done");
    event.currentTarget.reset();
    setPhone("");
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Get in touch</CardTitle>
        <CardDescription>
          {status === "done"
            ? "Thanks! We'll get back to you."
            : "We'll get back to you shortly."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {status === "done" ? (
          <Button onClick={() => setStatus("idle")} variant="secondary" className="w-full">
            Send another message
          </Button>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Rahul Sharma" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="message">How can we help?</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Your message..."
                className="min-h-24"
                required
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={status === "submitting"} className="w-full">
              {status === "submitting" ? "Sending..." : "Submit"}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}