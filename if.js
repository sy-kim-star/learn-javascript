// console.log("조건문if");
const score = 48;

if (score >= 60) {
  console.log("합격");
} else {
  console.log("불합격");
}

// 삼항 연산자
// score >= 60 ? console.log("합격") : console.log("불합격");
console.log(score >= 60 ? "합격" : "불합격");

console.log("종료");

// 등급(else if)
let grade;

if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else {
  grade = "D";
}

console.log(`${grade}등급입니다.`);

// 미션: 개발자 레벨 테스트
const checkLabel = () => {
  // 이름 입력
  const inputUserName = window.prompt("이름을 입력해주세요.");
  // HTML 점수 입력
  const htmlScore = window.prompt("HTML 점수를 입력하세요.");
  // CSS 점수 입력
  const cssScore = window.prompt("CSS 점수를 입력하세요.");
  // JavaScript 점수 입력
  const javaScriptScore = window.prompt("JavaScript 점수를 입력하세요.");

  const averageScore = average(htmlScore, cssScore, javaScriptScore);
  console.log("🚀 ~ checkLabel ~ averageScore:", averageScore);

  // 등급 설정
  let level = "";

  if (averageScore >= 90) {
    level = "개발자 마스터";
  } else if (averageScore >= 70) {
    level = "실전 투입 가능";
  } else if (averageScore >= 50) {
    level = "성장 중인 개발자";
  } else {
    level = "기초부터 다시 다지기";
  }

  // 백틱
  return `${inputUserName}님 레벨: ${level}`;
};

const average = (score1, score2, score3) => {
  // 평균 계산
  const total = Number(score1) + Number(score2) + Number(score3);
  return total / 3;
};

/*
const devLevel = checkLabel();
console.log("🚀 ~ devLevel:", devLevel);
*/

// 자바스크립트에서 false로 간주하는 것들
// 0, '', null, undefined
