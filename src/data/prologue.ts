export const sections = [
  { id: "arrival", label: "Arrival" },
  { id: "what-is-kelestia", label: "What is Kelestia?" },
  { id: "preface", label: "Preface" },
  { id: "something-exists", label: "Something Exists" },
  { id: "the-unseen", label: "The Unseen" },
  { id: "glimpses", label: "Glimpses" },
  { id: "fragments", label: "Fragments" },
  { id: "dispatches", label: "Dispatches" },
  { id: "before-you-step-in", label: "Before You Step In" },
  { id: "horizon", label: "Horizon" },
  { id: "invitation", label: "Invitation" },
] as const;

export const primaryNavSections = [
  { id: "arrival", label: "Arrival" },
  { id: "what-is-kelestia", label: "What is Kelestia?" },
  { id: "preface", label: "Preface" },
  { id: "glimpses", label: "Glimpses" },
  { id: "fragments", label: "Fragments" },
  { id: "dispatches", label: "Dispatches" },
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
      "The first stone was already waiting when the light arrived, and no one remained to say who set it there. Some thresholds feel older than the stories told about them, as if the work began long before anyone agreed on a name. What you find here is not an origin myth. It is a first look at a place that is still deciding how much of itself to reveal.",
  },
  {
    id: "paths",
    glyph: "two",
    line: "Some paths do not lead to destinations.",
    unfolding:
      "A path can continue after the traveler has forgotten why they began, and still refuse to end. Kelestia is being made in that same spirit: scenes, studies, and unfinished passages that matter even when they do not resolve into a single map. Following one thread does not close the others. It only proves the ground is wider than the first step.",
  },
  {
    id: "rules",
    glyph: "three",
    line: "Not every existence shares the same rules.",
    unfolding:
      "What is certain in one sky may be only a rumour in another, and neither sky will explain the difference. The worlds taking shape here are original, and they are not required to obey one shared logic. Artwork, prose, and experiments can sit beside each other without being forced into a single system. The differences are part of the work, not a problem to be solved in public.",
  },
  {
    id: "symbol",
    glyph: "one",
    line: "A familiar symbol can appear in unfamiliar worlds.",
    unfolding:
      "The mark returns, altered by the world that borrowed it, and still somehow the same. A crest, a ring of light, a shard of crystal: these are invitations, not a catalogue of everything that exists. Recognition is allowed to arrive slowly. You do not need a glossary to stand at the threshold and look.",
  },
  {
    id: "stories",
    glyph: "two",
    line: "Some stories are remembered by no one.",
    unfolding:
      "A story can remain even after every voice that carried it has gone quiet. Some Kelestia pieces will be published in the open. Others will live first as fragments, previews, and conversations among early travelers. Absence is not emptiness. It is often the shape of work that has not yet asked to be named.",
  },
] as const;

export const archiveInscription =
  "The archive is not complete. It was never meant to be. These fragments are notes from a world still being written, and the missing pages are part of the invitation. If a passage stays with you, carry it lightly. More will surface when it is ready, not before.";

export const TRACE_TOTAL = unseenClues.length + fragments.length;
