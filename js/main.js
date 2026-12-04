// 1. 필요한 HTML 요소 가져오기
const utilMenu = document.querySelector(".util-menu"); // 계정 메뉴 전체 컨테이너
const accountButton = document.querySelector(".btn-account"); // 계정 아이콘 버튼

// 헤더 요소 선택
const header = document.querySelector(".header");

// 스크롤 이벤트 리스너 추가
window.addEventListener("scroll", () => {
  // 현재 스크롤 위치가 50px을 넘어가면 클래스 추가, 그렇지 않으면 제거
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 2. 유틸메뉴 버튼 클릭 시 로그인 메뉴 토글
accountButton.addEventListener("click", (e) => {
  e.stopPropagation(); // 이벤트 전파 방지: 버튼 클릭 시 문서 전체 클릭 이벤트가 실행되지 않도록
  utilMenu.classList.toggle("is-open"); // is-open 클래스 추가/제거 → CSS에 따라 .login-menu 표시/숨김
});

// 3. 유틸메뉴 밖 클릭 시 닫기
document.addEventListener("click", (e) => {
  if (!utilMenu.contains(e.target)) {
    utilMenu.classList.remove("is-open"); // 클릭한 대상이 메뉴 범위에 없으면 is-open 제거 → 메뉴 닫힘
  }
});
// 스와이퍼 코드
const swiper = new Swiper(".swiper", {
  // 옵션 설정
  pagination: {
    el: ".swiper-pagination",
  },
});
