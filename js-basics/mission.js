// 1단계. 회원 정보 출력
let name = "이수영";
let ageText = "17";
let course = "수영기초";
let day = "토";
let isMember = true;
let hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일) `,
);

// 2단계. 나이 구분과 기본 요금
let age = Number(ageText);
console.log(typeof ageText, typeof age);

let baseFee;
const ageGroup = [
  { type: "경로", age: 65 },
  { type: "성인", age: 20 },
  { type: "청소년", age: 10 },
];
if (age >= 65) {
  baseFee = 30000;
} else if (age >= 20) {
  baseFee = 60000;
} else {
  baseFee = 40000;
}
console.log(
  `구분: ${ageGroup.find((group) => age >= group.age).type} / 기본요금: ${baseFee}`,
);

// 회원: 이수영 / 나이: 77세 / 강좌: 수영기초 (토요일)
// string number
// 구분: 경로 / 기본요금: 30000

// 3단계. 주말반과 할인

let fee = baseFee;
let subcourse;

switch (day) {
  case "토":
  case "일":
    fee += 5000;
    subcourse = "주말";
  default:
    fee += 0;
    subcourse = "평일";
}

if (isMember) fee = Math.round(fee * 0.9);
if (hasCoupon) fee -= 5000;

console.log(
  `${course} ${subcourse}반 · ${isMember ? "회원" : "비회원"} -> 월 수강료 ${fee}`,
);
/*
회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일) 
string number
구분: 청소년 / 기본요금: 40000
45000
수영기초 평일반 · 회원 -> 월 수강료 35500
*/

// 4단계.누적 수강료
let total = 0;
let months = 0;
for (let i = 1; i <= 6; i++) {
  total += fee;
  console.log(`${i}개월: ${total}원`);
}

total = 0;

while (total < 300000) {
  total += fee;
  months++;
}
console.log(`${months}째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);
/*
회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일) 
string number
구분: 청소년 / 기본요금: 40000
수영기초 평일반 · 회원 -> 월 수강료 35500
1개월: 35500원
2개월: 71000원
3개월: 106500원
4개월: 142000원
5개월: 177500원
6개월: 213000원
9째에 누적 319500원으로 30만 원 이상이 됩니다.
*/
