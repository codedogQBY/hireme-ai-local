export const uo = [];
export const po = [];
export function mo(e) {
  po.push(e);
}
export function ho() {
  for (const e of uo) {
    e();
  }
}
