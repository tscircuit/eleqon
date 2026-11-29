import assert from "node:assert/strict";
import { test } from "node:test";
import { parseChatThreadId } from "../lib/chat-thread";
import {
  parseWorkspaceUrlState,
  serializeWorkspaceUrlState,
} from "../lib/workspace-url-state";

test("parseChatThreadId canonicalizes uppercase UUID hex so URL state matches persisted threads", () => {
  const upper = "550E8400-E29B-41D4-A716-446655440000";
  const canonical = "550e8400-e29b-41d4-a716-446655440000";

  assert.equal(parseChatThreadId(upper), canonical);

  const parsed = parseWorkspaceUrlState(
    `?screen=project&thread=${upper}&tab=pcb`,
  );
  assert.equal(parsed.kind, "project");
  if (parsed.kind === "project") {
    assert.equal(parsed.threadId, canonical);
    assert.equal(parsed.activeTab, "pcb");
  }
  assert.equal(
    serializeWorkspaceUrlState(parsed),
    `?screen=project&thread=${canonical}&tab=pcb`,
  );
});
