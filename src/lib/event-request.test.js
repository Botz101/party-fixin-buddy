import { expect, test } from "bun:test";
import { sendEventRequest } from "./event-request";

const form = {
  delivery_at: "2026-12-12T14:00",
  customer_name: "Test Customer",
  phone: "2035550100",
  email: "customer@example.com",
  event_address: "48 Union Street",
  items: "Tent, tables, chairs",
  notes: "Setup on grass",
};

test("posts every event field with JSON headers to the business inbox", async () => {
  let captured;
  await sendEventRequest(form, async (url, options) => {
    captured = { url, options };
    return Response.json({ success: "true" });
  });
  expect(captured.url).toBe("https://formsubmit.co/ajax/events@partyfixins.com");
  expect(captured.options.method).toBe("POST");
  expect(captured.options.headers).toEqual({ "Content-Type": "application/json", Accept: "application/json" });
  expect(JSON.parse(captured.options.body)).toEqual({
    "Event date & time": "2026-12-12T14:00",
    "Your name": "Test Customer",
    Phone: "2035550100",
    Email: "customer@example.com",
    "Event address": "48 Union Street",
    "What would you like to rent": "Tent, tables, chairs",
    Notes: "Setup on grass",
    _subject: "New Event Date Request - Peter's Party Fixins",
    _replyto: "customer@example.com",
  });
});

test("rejects HTTP and service failures rather than reporting confirmation", async () => {
  await expect(sendEventRequest(form, async () => new Response("Unavailable", { status: 503 }))).rejects.toThrow();
  await expect(sendEventRequest(form, async () => Response.json({ success: "false" }))).rejects.toThrow();
  await expect(sendEventRequest(form, async () => { throw new Error("Offline"); })).rejects.toThrow();
});

test("includes blank optional fields", async () => {
  await sendEventRequest({ ...form, event_address: "", notes: "" }, async (_, options) => {
    const payload = JSON.parse(options.body);
    expect(payload["Event address"]).toBe("");
    expect(payload.Notes).toBe("");
    return Response.json({ success: true });
  });
});

test("requires inbox activation before treating a request as sent", async () => {
  await expect(sendEventRequest(form, async () => Response.json({
    success: "false", message: "This form needs Activation.",
  }))).rejects.toThrow("FORM_ACTIVATION_REQUIRED");
});