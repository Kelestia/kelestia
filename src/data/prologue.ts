export const sections = [
  { id: "arrival", label: "Arrival" },
  { id: "something-exists", label: "Something Exists" },
  { id: "the-unseen", label: "The Unseen" },
  { id: "fragments", label: "Fragments" },
  { id: "horizon", label: "Horizon" },
  { id: "invitation", label: "Invitation" },
] as const;

export const unseenClues = [
  {
    id: "archway",
    x: 52,
    y: 52,
    label: "The far arch",
    observation: "A shape waits where the corridor forgets its end.",
  },
  {
    id: "ledge",
    x: 84,
    y: 30,
    label: "The crystal ledge",
    observation: "Something watches from beneath the crystal ledge.",
  },
  {
    id: "floor",
    x: 34,
    y: 76,
    label: "The wet stone",
    observation: "The floor remembers a passing that left no name.",
  },
  {
    id: "water",
    x: 85,
    y: 80,
    label: "The still water",
    observation: "The water holds a presence the hall does not.",
  },
] as const;

export const fragments = [
  {
    id: "beginning",
    glyph: "one",
    line: "There are places that have never known a beginning.",
    unfolding:
      "The first stone was already waiting when the light arrived, and no one remained to say who set it there...",
  },
  {
    id: "paths",
    glyph: "two",
    line: "Some paths do not lead to destinations.",
    unfolding:
      "A path can continue after the traveler has forgotten why they began, and still refuse to end...",
  },
  {
    id: "rules",
    glyph: "three",
    line: "Not every existence shares the same rules.",
    unfolding:
      "What is certain in one sky may be only a rumour in another, and neither sky will explain the difference...",
  },
  {
    id: "symbol",
    glyph: "one",
    line: "A familiar symbol can appear in unfamiliar worlds.",
    unfolding:
      "The mark returns, altered by the world that borrowed it, and still somehow the same...",
  },
  {
    id: "stories",
    glyph: "two",
    line: "Some stories are remembered by no one.",
    unfolding:
      "A story can remain even after every voice that carried it has gone quiet...",
  },
] as const;

export const archiveInscription =
  "The archive is not complete. It was never meant to be.";

export const TRACE_TOTAL = unseenClues.length + fragments.length;
