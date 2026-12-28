import assert from "node:assert/strict";
import { compact, SandboxManager } from "ctx-zip";

assert.equal(typeof compact, "function");
assert.equal(typeof SandboxManager, "function");
