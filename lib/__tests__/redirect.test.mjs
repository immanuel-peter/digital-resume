import assert from "node:assert/strict";
import test from "node:test";
import { resolveAllowedRedirectUrl } from "../redirect.ts";

test("allows same-origin and allowlisted exact or subdomain hosts over http/https", () => {
  assert.equal(
    resolveAllowedRedirectUrl("https://eduspheretech.com/path", "ipeter.dev"),
    "https://eduspheretech.com/path",
  );
  assert.equal(
    resolveAllowedRedirectUrl("www.eduspheretech.com/demo", "ipeter.dev"),
    "https://www.eduspheretech.com/demo",
  );
  assert.equal(
    resolveAllowedRedirectUrl("https://ipeter.dev/blog", "ipeter.dev"),
    "https://ipeter.dev/blog",
  );
  assert.equal(
    resolveAllowedRedirectUrl(
      encodeURIComponent("https://eduspheretech.com/?a=1"),
      "ipeter.dev",
    ),
    "https://eduspheretech.com/?a=1",
  );
});

test("blocks open redirects, suffix spoofing, userinfo tricks, and non-http protocols (commit 1788d82 regression)", () => {
  assert.equal(
    resolveAllowedRedirectUrl("https://evil.example/phish", "ipeter.dev"),
    null,
  );
  assert.equal(
    resolveAllowedRedirectUrl("https://evil-eduspheretech.com/", "ipeter.dev"),
    null,
  );
  assert.equal(
    resolveAllowedRedirectUrl(
      "https://eduspheretech.com@evil.example/",
      "ipeter.dev",
    ),
    null,
  );
  assert.equal(
    resolveAllowedRedirectUrl("//evil.example/path", "ipeter.dev"),
    null,
  );
  assert.equal(
    resolveAllowedRedirectUrl("javascript:alert(1)", "ipeter.dev"),
    null,
  );
  assert.equal(
    resolveAllowedRedirectUrl(
      "javascript://eduspheretech.com/%0aalert(1)",
      "ipeter.dev",
    ),
    null,
  );
  assert.equal(
    resolveAllowedRedirectUrl("data:text/html,<script>alert(1)</script>", "ipeter.dev"),
    null,
  );
});
