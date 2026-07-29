export { fibs, fibsRec };

const fibs = (n) => {
  if (n === 0) return [0];
  if (n === 1) return [0, 1];

  const a = [0, 1];

  for (let i = 2; i <= n; i++) a.push(a[i - 1] + a[i - 2]);

  return a;
};

const fibsRec = (n) => {
  if (n === 0) return [0];
  if (n === 1) return [0, 1];

  const save = fibsRec(n - 1);
  const a = [...save, save[n - 1] + save[n - 2]];

  return a;
};

// const fibsRecOld = (n) => {
//   return n < 2 ? n : fibsRecValue(n - 1) + fibsRecValue(n - 2);
// };
