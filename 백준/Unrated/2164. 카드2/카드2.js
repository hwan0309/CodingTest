
const fs = require('fs');
const input = fs.readFileSync('/dev/stdin').toString().trim();

function solution(n) {
  const queue = Array.from({ length: n }, (_, i) => i + 1);

  let head = 0;

  while (queue.length - head > 1) {
    head++; //가장 윗 값 뺴기
    queue.push(queue[head]); //그다음 값 맨 아레에 위치
    head++;
  }
  return queue[head];

}

const n = Number(input);
console.log(solution(n));
