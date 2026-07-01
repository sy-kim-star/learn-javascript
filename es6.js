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
