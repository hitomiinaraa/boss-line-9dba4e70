// Six weeks beside a new hire can teach a person plenty.
// Mostly, it teaches who already had the spare desk picked out.
// Politeness is a wonderful costume for a goodbye.
// This file keeps the reply I would never dare to send.
// It writes one sentence and then minds its own business.
// No cc, no reply-all, no dramatic walk toward the lift.
// Just a small, tidy sting saved where it belongs.
// Some truths travel best without a send button.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "Thanks for asking me to train Daniel for six weeks and then giving him my desk and title for half my salary; next time, please just fire me on a Friday like a normal person.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// A held tongue can still keep its spine.
