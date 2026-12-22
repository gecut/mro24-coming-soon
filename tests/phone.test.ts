import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeIranianMobile } from "../src/lib/phone.ts";

test("accepts every common way of writing an Iranian mobile number", () => {
  for (const input of [
    "09121234567",
    "9121234567",
    "+989121234567",
    "00989121234567",
    "989121234567",
    "۰۹۱۲۱۲۳۴۵۶۷",
    "٠٩١٢١٢٣٤٥٦٧",
    " 0912 123-4567 ",
    "\u202a+98 912 123 4567\u202c",
  ]) {
    assert.equal(normalizeIranianMobile(input), "09121234567", input);
  }
});

test("rejects anything else", () => {
  for (const input of [
    "",
    "0912123456",
    "091212345678",
    "02188776655",
    "+19121234567",
    "0912123456a",
  ]) {
    assert.equal(normalizeIranianMobile(input), null, input);
  }
});
