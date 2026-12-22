import assert from "node:assert/strict";
import { test } from "node:test";
import { formatLaunchDate } from "../src/lib/launch-date.ts";

const at = (iso: string) => formatLaunchDate(Date.parse(iso));

test("writes the launch date the way the sentence needs it", () => {
  assert.deepEqual(at("2027-01-02T10:00:00+03:30"), {
    date: "شنبه ۱۲ دی",
    time: "۱۰ صبح",
  });
});

test("shows minutes only when there are some", () => {
  assert.equal(at("2027-01-02T10:05:00+03:30").time, "۱۰:۰۵ صبح");
  assert.equal(at("2027-01-02T18:30:00+03:30").time, "۶:۳۰ عصر");
});

test("names the part of the day", () => {
  assert.equal(at("2027-01-02T12:00:00+03:30").time, "۱۲ ظهر");
  assert.equal(at("2027-01-02T15:00:00+03:30").time, "۳ بعدازظهر");
  assert.equal(at("2027-01-02T21:00:00+03:30").time, "۹ شب");
  assert.equal(at("2027-01-02T00:00:00+03:30").time, "۱۲ شب");
});

test("uses Tehran time whatever offset the value is written in", () => {
  assert.deepEqual(at("2027-01-01T22:00:00Z"), {
    date: "شنبه ۱۲ دی",
    time: "۱:۳۰ بامداد",
  });
});
