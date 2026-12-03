// 5단계.요금 규칙을 함수로 나누기
/*

baseFee is not defined 에러 발생
*/

const result = getBaseFee("17");
console.log(`호이스팅 확인 : ${result}원`);
// 연령별 요금
function getBaseFee(age) {
  let fee;
  age = Number(age);
  if (Number.isNaN(age)) return null;

  if (age >= 65) fee = 30000;
  else if (age >= 20) fee = 60000;
  else fee = 40000;
  return fee;
}

// 주말 추가요금
const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};

// 회원, 쿠폰 여부 할인
const applyDiscount = (fee, isMember, hasCoupon = false) => {
  fee = isMember ? Math.round(fee * 0.9) : fee;
  fee = isMember && hasCoupon ? fee - 5000 : fee;
  return fee;
};

// 수강료 반환
function calcFee(name, ageText, day, isMember, hasCoupon) {
  let finalFee;
  finalFee = getBaseFee(ageText);

  if (finalFee === null) {
    console.log(`${name}: ${finalFee ?? "나이를 확인해 주세요"}`);
    return finalFee;
  }
  finalFee += getWeekendFee(day);
  finalFee = applyDiscount(finalFee, isMember, hasCoupon);
  console.log(`${name}: ${finalFee ?? "나이를 확인해 주세요"}원`);
  return finalFee;
}

calcFee("이수영", "17", "토", true, true);
calcFee("김칸트", "30", "화", true);
calcFee("정우주", "abc", "월", false, false);

/*

호이스팅 확인 : 40000원
이수영: 35500원
김칸트: 54000원
정우주: 나이를 확인해 주세요
*/

// 6단계. 객체 배열과 콜백으로 명단 처리하기
let total = 0;
const names = [];
const fees = [];
const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
  { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
  { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
];
members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false });
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false });
console.log("=== 수강생 명단 ===");
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`);

function forEachMember(list, action) {
  for (const member of members) {
    action(member);
  }
}
forEachMember(members.length, (member) => {
  names.push(member.name);
  let notNull = calcFee(member.name, member.ageText, member.day, member.isMember, member.hasCoupon);
  if (notNull !== null) fees.push(notNull);
});

for (const f of fees) {
  total += f;
}
console.log(
  `계산 완료 ${fees.length}명 · 합계 ${total.toLocaleString("ko-KR")}원 · 평균 ${Math.round(total / fees.length).toLocaleString("ko-KR")}원`,
);
console.log(
  `박건강 등록 여부 : ${names.includes("박건강")} / 최하늘 위치 : ${names.indexOf("최하늘")} / 강하늘 위치 : ${names.indexOf("강하늘")}`,
);
console.log(`기존 수강생 : ${names.slice(1, 5)}`);

/* 
=== 수강생 명단 ===
수강생 6명 / 첫 번째: 한바다 / 마지막: 정우주
한바다: 40500원
이수영: 40500원
김칸트: 54000원
박건강: 35000원
최하늘: 60000원
정우주: 나이를 확인해 주세요
계산 완료 5명 · 합계 230,000원 · 평균 46,000
박건강 등록 여부 : true / 최하늘 위치 : 4 / 강하늘 위치 : -1
기존 수강생 : 이수영,김칸트,박건강,최하늘 
*/

// 7단계. 센터 정보를 객체로 관리하고 JSON으로 저장하기
const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

center.phone = "02-765-4321";
delete center.memo;
center.openTime = "06:00";
center.courses.push("필라테스");
center.monthlyTotal = total;
let json = JSON.stringify(center);
let saved = JSON.parse(json);
console.log("=== 센터 정보 JSON === ");
console.log(JSON.stringify(center));
console.log(typeof json, typeof saved);
console.log(
  `${saved.name} · 강좌 ${saved.courses.length}개 (최근 추가 : ${saved.courses.at(-1)}) · 이번 달 수강료 ${total.toLocaleString("ko-KR")}원`,
);
// console.log(JSON.stringify(user));
