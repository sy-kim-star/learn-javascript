// 주석
console.log("자바스크립트 교육중");

// 변수
const userName = "sykim";
//console.log("userName", userName);

// 미션 :
// 적절한 변수명에 이름을 담아서 변수 만들기
// consol에 찍어서 확인하기
//userName = "김승연";
console.log("🚀 ~ userName:", userName);
console.log("Type userName", typeof userName);

// 데이터 타입
const userAge = 11; // 숫자
console.log("🚀 ~ userAge:", userAge);
console.log("Type userAge", typeof userAge);
const userMBTI = "INTP"; // 문자열
console.log("🚀 ~ userMBTI:", userMBTI);
console.log("Type userMBTI", typeof userMBTI);

// boolean 타입
const isLoggedin = false;
console.log("🚀 ~ isLoggedin:", isLoggedin);
console.log("Type isLoggedin", typeof isLoggedin);

// null/undefined
const empty = null;
console.log("🚀 ~ empty:", empty);
console.log("Type empty", typeof empty);
let empty2; // 변수 선언만
console.log("🚀 ~ empty2:", empty2);
console.log("Type empty2", typeof empty2);

// 함수
// 함수 정의
function greeting() {
  // 로직
  const inputUserName = window.prompt("이름을 입력해주세요.");
  console.log("🚀 ~ greeting ~ inputUserName:", inputUserName);

  //const result = inputUserName + "님, 반갑습니다.";
  const result = `${inputUserName}님, 반갑습니다. ${userAge}세입니다.`;

  console.log(result);
}

// 함수 실행
//greeting();

// function greetingInput() {}
// 위 함수 정의를 화살표 함수로
const greetingInput = (name) => {
  console.log(`${name}님, 반갑습니다`);
};

// 함수 실행
greetingInput("홍길동");
greetingInput("이순신");
greetingInput("강감찬");
greetingInput("이원우");

const add = (num1, num2) => {
  return num1 + num2;
  console.log("🚀 ~ add ~ num1:", num1);
  console.log("🚀 ~ add ~ num2:", num2);
};

const doubleSum = (num) => {
  return num * 2;
};

//add(1, 2);
const addResult = add(1, 2);
console.log("🚀 ~ addResult:", addResult);
const result = doubleSum(addResult);
console.log("🚀 ~ result:", result);

// 미션: 소문자의 텍스트를 파라미터로 받아와서 대문자로 변환한 값을 반환하는 함수 만들기
/*
const changeStringCase = (str) => {
  return str.toUpperCase();
};
*/
// 함수내에 리턴 한 줄만 있는 경우에 아래와 같이 작성하면 위 코드와 동일한 기능을 한다.
const upperString = (str) => str.toUpperCase();

// 대문자 텍스트를 입력받아서 소문자로 반환하는 함수
const lowerString = (str) => str.toLowerCase();

const upperResult = upperString("hello");
console.log("🚀 ~ upperResult:", upperResult);

console.log("🚀 ~ lowerResult:", lowerString("SKY"));
