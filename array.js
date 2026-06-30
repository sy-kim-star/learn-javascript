// 객체와 배열

// 배열 : 순서가 있다 -> 인덱스
const daysofWeek = [
  "월요일",
  "화요일",
  "수요일",
  "목요일",
  "금요일",
  "토요일",
  "일요일",
];
console.log("🚀 ~ daysofWeek:", daysofWeek);

console.log(typeof daysofWeek);

const today = daysofWeek[5];
console.log("🚀 ~ today:", today);

// 객체 : key와 value로 구성된 속성들의 묶음. 순서가 중요하지 않고 key가 중요하다
const student = {
  name: "홍길동",
  mbti: "INTP",
  favoriteColor: ["green", "yellow", "brown"],
};
console.log("🚀 ~ student:", student);

console.log("student.name", student.name);
console.log("student.mbti", student["mbti"]); // student.mbti 와 동일
console.log("student.favoriteColor", student.favoriteColor[2]);
console.log("favoriteColor size:", student.favoriteColor.length);

// 반복문
// for문
