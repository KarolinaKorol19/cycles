// 1. 
let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}

// 2. 
for (let j = 2; j <= 20; j++) {
  if (j % 2 === 0) continue;
  console.log(j);
}

// 3. 
for (let k = 1; k <= 10; k++) {
  console.log(`7 x ${k} = ${7 * k}`);
}

// 4. 
let n = 15;
for (let m = 1; m < 100; m++) {
  if (m >= n) break;
  console.log(m);
}

// 5. 
let x = 1;
while (x <= 20) {
  if (x % 3 === 0) {
    x++;
    continue;
  }
  console.log(x);
  x++;
}
