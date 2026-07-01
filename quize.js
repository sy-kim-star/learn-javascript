// Quize
// 1
/*
const add = (a, b) => {
  return a + b;
};
*/
const add = (a, b) => a + b;

const sum = add(1, 5);
console.log("🚀 ~ sum:", sum);

// 2
const minus = (num1, num2) => num1 - num2;
const result = minus(60, 20);
console.log("🚀 ~ result:", result);

// 3
const introduce = (name, age) => {
  return "안녕하세요," + name + "님, 당신의 나이는 " + age + "세입니다.";
};
console.log(introduce("홍길동", 14));

// 4
const orderSandwich = (orderType) => {
  if (orderType === "basic") {
    return "🥖" + "🥬" + "🍅" + "🧀" + "🥓";
  } else if (orderType === "vegan") {
    return "🥖" + "🥬" + "🍅" + "🧀" + "🥒";
  } else {
    return "🥖" + "🥬" + "🍅" + "🧀" + "🥓";
  }
};

// 함수 테스트 - 아래 코드는 수정하지 마세요
console.log("기본 샌드위치 주문: " + orderSandwich());
console.log("기본 샌드위치 주문: " + orderSandwich("basic"));
console.log("비건 샌드위치 주문: " + orderSandwich("vegan"));

// 5
for (let i = 5; i > 0; i--) {
  console.log("${i}");
}
