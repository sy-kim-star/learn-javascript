// Logical operator 논리 연산자
// And(&&), Or(||), Not(!)
const user = {
  isLoggedIn: false,
  role: "admin", // 다른 값으로는 "guest", "user" 가 있음
};

// And 연산자
// 관리자 페이지 접근 여부 확인
/**
 * 조건1: 로그인 된 상태일 것
 * 조건2: role이 'admin'일 것
 */
if (user.isLoggedIn && user.role === "admin") {
  // 관리자 페이지 접근 가능한 상태
  console.log("✅관리 페이지 접근 가능");
} else {
  // 관리자 페이지 접근 불가능한 상태
  console.log("❌관리 페이지 불접근 가능");
}

// Or 연산자
// 조건: 성인(18세이상)인지 혹은 부모의 동의를 받았는지 확인
const person = {
  age: 16,
  hasParentalConsent: false,
};
// 삼항 연사자를 이용해서 (조건 ? value1 : value2)
const guideText =
  person.age >= 18 || person.hasParentalConsent
    ? "✅서비스 접근 가능"
    : "❌서비스 접근 불가능";
console.log("🚀 ~ guideText:", guideText);

// Not 연산자
const userInput = "     ";
// 사용자 입력값 비어있는지 체크
if (!userInput.trim()) {
  // 입력값이 비어있는 경우
  console.log("입력값이 비어있습니다. 값을 입력하세요.");
}

// 미션: 아래 조건에 모두 부합하는 경우 콘텐츠 배포
// 조건1: 티스토리 블로그에 로그인 세션이 있는 경우
// 조건2: AI가 작성한 글의 품질 게이트 점수가 95점 이상인 경우
const contents = {
  isLoggedIn: true,
  score: 96,
};

if (contents.isLoggedIn && contents.score >= 95) {
  console.log("✅콘텐츠 배포 가능힙니다.");
} else {
  console.log("❌콘텐츠 배포 불가능힙니다.");
}

// Default parameter: 파라미터 기본값 지정
const greeting = (name = "사용자") => {
  console.log(`${name}님, 반갑습니다.`);
};

greeting();
greeting("홍길동");

// 구조 분해 할당: Object Destructuring
// 배열, 객체에서 각각의 값을 손쉽게 변수에 할당하는 것
//
const colors = ["red", "green", "blue"];

const firstColor = colors[0];
const secondColor = colors[1];
const thirdColor = colors[2];
// 구조분해 할당식으로
const [first, second, third] = colors;

console.log("🚀 ~ first:", first);
console.log("🚀 ~ second:", second);
console.log("🚀 ~ third:", third);

const guest = {
  userName: "홍길동",
  id: "gildo",
  age: 15,
};

// const userName = guest.userName;
// const userId = guest.id;
// const userAge = guest.age;
// 구조분해 할당 방식
const { userName, id: userId } = guest;
console.log("🚀 ~ userName:", userName);
console.log("🚀 ~ userId:", userId);

// Spread Syntax : 배열이나 객체를 개별 요소로 분해하거나 결합할 때 사용
const newColors = ["brown", ...colors, "purple", "beige"];
console.log("🚀 ~ newColors:", newColors);

const newGuest = { ...guest, mbti: "INTP", userName: "이순신" };
console.log("🚀 ~ newGuest:", newGuest);

// 미션 : 오늘의 할 일 추가
//
const todoItem = {
  id: 1,
  isComplete: false,
};

const newTodoItem = { ...todoItem, thing: "마트에서 장보기", isComplete: true };
console.log("🚀 ~ newTodoItem:", newTodoItem);
