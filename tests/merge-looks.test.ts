import { FailedLook, IDLE_LOOK } from "../src/merge-looks";
import { GENERIC_SENTENCE, UserFacingError } from "../src/plain-words";

describe("merge looks", () => {
  it("is plain and grey while it waits for a click", () => {
    expect(IDLE_LOOK).toEqual({
      badge: "",
      colour: "#5a5a60",
      title: "Merge every window into this one",
    });
  });

  it("is a red exclamation mark with the sentence written for the person", () => {
    const look = new FailedLook({ error: vi.fn() }).look(
      new UserFacingError("no luck"),
    );

    expect(look).toEqual({
      badge: "!",
      colour: "#dc2626",
      title: "Merge failed: no luck",
    });
  });

  it.each([
    new Error("Tabs cannot be edited right now"),
    new TypeError("Cannot read properties of undefined"),
    "odd thing at /tmp/x",
  ])("keeps an unknown error to the console: %s", (error) => {
    const log = { error: vi.fn() };

    expect(new FailedLook(log).look(error).title).toBe(
      `Merge failed: ${GENERIC_SENTENCE}`,
    );
    expect(log.error).toHaveBeenCalledWith(expect.any(String), error);
  });
});
