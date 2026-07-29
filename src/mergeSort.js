export { mergeSort };

const mergeSort = (a) => {
  if (a.length === 0) return [];
  if (a.length === 1) return a;
  if (checkSort(a) === true) return a;

  const l = mergeSort(a.slice(0, Math.floor(a.length / 2)));
  const r = mergeSort(a.slice(Math.floor(a.length / 2)));
  return merge(l, r);
};

const merge = (l, r) => {
  const result = [];
  let j = 0,
    k = 0;

  while (j < l.length && k < r.length) {
    if (l[j] < r[k]) {
      result.push(l[j]);
      j++;
    } else {
      result.push(r[k]);
      k++;
    }
  }

  while (j < l.length) result.push(l[j++]);
  while (k < r.length) result.push(r[k++]);

  return result;
};

const checkSort = (a, i = 0) => {
  if (i === a.length - 1) return true;
  if (a[i] > a[i + 1]) return false;

  return checkSort(a, i + 1);
};
