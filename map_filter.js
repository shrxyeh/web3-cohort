let arr = [1, 2, 3, 4, 5];
//map
function transform(i) {
  return i * 2;
}
let ans = arr.map(transform);
console.log(ans);

//filter
function filterfunc(i) {
  if (i % 2 == 0) {
    return true;
  } else {
    return false;
  }
}

let ans2 = arr.filter(filterfunc);
console.log(ans2);
