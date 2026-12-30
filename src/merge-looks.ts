import type { FailureLook, Look } from "./looks";
import { GENERIC_SENTENCE, ownSentence, type ErrorLog } from "./plain-words";

const RED = "#dc2626";
const GREY = "#5a5a60";

// Matches the action's default_title in the manifest, and a test pins it.
export const IDLE_TITLE = "Merge every window into this one";
const FAILED_TITLE_PREFIX = "Merge failed: ";
const NO_BADGE = "";
const ERROR_BADGE = "!";
// Written before the original of a failure in the console.
const LOG_LABEL = "Merge failed:";

const sentenceFor = (error: unknown): string =>
  ownSentence(error) ?? GENERIC_SENTENCE;

// Waiting for a click: plain and grey.
export const IDLE_LOOK: Look = {
  badge: NO_BADGE,
  colour: GREY,
  title: IDLE_TITLE,
};

// A red exclamation mark, with what went wrong in the title, in words written
// for the person. The original goes to the console.
export class FailedLook implements FailureLook {
  constructor(private readonly log: ErrorLog) {}

  look(error: unknown): Look {
    this.log.error(LOG_LABEL, error);
    return {
      badge: ERROR_BADGE,
      colour: RED,
      title: `${FAILED_TITLE_PREFIX}${sentenceFor(error)}`,
    };
  }
}
