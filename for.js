// 반복문
/**
 * for문의 세가지 구성 요소
 * 1. 초기화 - 1번만 실행
 * 2. 반복 조건식
 * 3. 증감식
 */
for (let i = 0; i < 10; i++) {
  // 반복 조건식이 true인 동안 실행할 반복 로직
  console.log(`${i}번째 실행중`);
}

for (let i = 10; i > 0; i--) {
  console.log(`i: ${i}`);
}

const animals = ["dog", "cat", "puppy", "pig"];

for (let i = 0; i < animals.length; i++) {
  console.log(`${animals[i]}❤️`);
}

// forEach : 향상된 for문으로 배열에만 서용할 수 있다. 반환값이 없다.
animals.forEach((value, index) => {
  // 각 요소들을 순회하면서 실행 반복 로직
  console.log(`${index}번째:${value}👍`);
});

// 학습자료
// https://charmed-summer-94a.notion.site/AI-13ebc95bcb948089a981d4119268b71b

// 자주 쓰는 배열함수
/**
 * 1. map - 배열을 반환한다.
 * 2. filter - 배열을 반환한다.
 * 3. find - 요소 or undefined 을 반환한다.
 * 4. some/every - boolean 을 반환한다.
 */

// map: 기존 배열을 조작하여 새로운 배열을 리턴하며 원본은 조작하지 않는다.
//
const names = ["alice", "bob", "david", "kelly", "chutzrit"];
// 대문자로 변환된 배열
const upperNames = names.map((value) => value.toUpperCase());
console.log("🚀 ~ upperNames:", upperNames);
// 이모지 추가된 배열
const emogiNames = names.map((name) => `${name}😁`);
console.log("🚀 ~ emogiNames:", emogiNames);
console.log("🚀 ~ names:", names);

// filter: 배열안의 요소들 중 조건을 만족하는 요소들로 새로운 배열 리턴
// 조건 만족하지 않으면 빈배열 리턴
//
// 글자수가 5자 이상인 요소들만 모은 배열
const filterNames = names.filter((name) => name.length >= 5);
console.log("🚀 ~ filterNames:", filterNames);

// find : 배열안의 요소들 중 조건을 만족하는 첫번째 요소 하나를 리턴
// 조건 만족하지 않으면 undefined 리턴
const findNames = names.find((name) => name.length >= 5);
console.log("🚀 ~ findNames:", findNames);

// some/every : 배열안의 요소들 중 조건을 만족하는지에 대한 boolean 리턴
// some : 조건을 만족하는 요소가 하나라도 있으면 true 리턴
const someNames = names.some((name) => name.length >= 5);
console.log("🚀 ~ someNames:", someNames);

// every : 모든 요소가 조건을 만족해야 true 리턴
const everyNames = names.every((name) => name.length >= 5);
console.log("🚀 ~ everyNames:", everyNames);
