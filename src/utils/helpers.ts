export function randomIndex(max: number) {
  return Math.max(0, Math.floor(Math.random() * max));
}

export function randomChildAge() {
  const ages = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
  return ages[Math.floor(Math.random() * ages.length)];
}
