export const STARLIGHT_EVENT = "kelestia:starlight";

export type StarlightDetail = {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
};

export function emitStarlight(clientX: number, clientY: number) {
  window.dispatchEvent(
    new CustomEvent<StarlightDetail>(STARLIGHT_EVENT, {
      detail: {
        x: (clientX / window.innerWidth) * 2 - 1,
        y: -((clientY / window.innerHeight) * 2 - 1),
        clientX,
        clientY,
      },
    }),
  );
}
