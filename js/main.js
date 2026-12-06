// 1. 필요한 HTML 요소 가져오기
const utilMenu = document.querySelector(".util-menu"); // 계정 메뉴 전체 컨테이너
const accountButton = document.querySelector(".btn-account"); // 계정 아이콘 버튼
const header = document.querySelector(".header"); // 헤더 요소

// 2. 스크롤 이벤트 리스너 추가
window.addEventListener("scroll", () => {
  // 현재 스크롤 위치가 50px을 넘어가면 클래스 추가, 그렇지 않으면 제거
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 3. 유틸메뉴 버튼 클릭 시 로그인 메뉴 토글
accountButton.addEventListener("click", (e) => {
  e.stopPropagation(); // 이벤트 전파 방지: 버튼 클릭 시 문서 전체 클릭 이벤트가 실행되지 않도록
  const isOpen = utilMenu.classList.toggle("is-open");
  
  // aria-expanded 상태 업데이트
  accountButton.setAttribute("aria-expanded", isOpen);
  accountButton.setAttribute("aria-label", isOpen ? "계정 메뉴 닫기" : "계정 메뉴 열기");
});

// 4. 유틸메뉴 밖 클릭 시 닫기
document.addEventListener("click", (e) => {
  if (!utilMenu.contains(e.target)) {
    utilMenu.classList.remove("is-open");
    accountButton.setAttribute("aria-expanded", "false");
    accountButton.setAttribute("aria-label", "계정 메뉴 열기");
  }
});

// 5. 키보드 접근성 개선
// Enter 키로 메뉴 열기/닫기
accountButton.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    const isOpen = utilMenu.classList.toggle("is-open");
    accountButton.setAttribute("aria-expanded", isOpen);
    accountButton.setAttribute("aria-label", isOpen ? "계정 메뉴 닫기" : "계정 메뉴 열기");
  }
});

// ESC 키로 메뉴 닫기
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && utilMenu.classList.contains("is-open")) {
    utilMenu.classList.remove("is-open");
    accountButton.setAttribute("aria-expanded", "false");
    accountButton.setAttribute("aria-label", "계정 메뉴 열기");
    accountButton.focus();
  }
});

// 6. GNB 메뉴 포커스 제어
const gnbListItems = document.querySelectorAll(".gnb .list > li");

gnbListItems.forEach((li) => {
  // 하위 메뉴를 가진 li의 dep01에 포커스가 들어올 때
  li.addEventListener("focusin", () => {
    li.classList.add("is-focused");
  });

  // 포커스가 li 영역을 완전히 벗어날 때
  li.addEventListener("focusout", (e) => {
    // 포커스가 이동할 다음 요소가 현재 li 내부에 없다면 클래스 제거
    if (!li.contains(e.relatedTarget)) {
      li.classList.remove("is-focused");
    }
  });
});

// 7. 계정 메뉴 포커스 제어
accountButton.addEventListener("focusin", () => {
  if (!utilMenu.classList.contains("is-open")) {
    utilMenu.classList.add("is-open");
    accountButton.setAttribute("aria-expanded", "true");
    accountButton.setAttribute("aria-label", "계정 메뉴 닫기");
  }
});

utilMenu.addEventListener("focusout", (e) => {
  // 포커스가 util-menu 영역을 완전히 벗어나면 닫기
  if (!utilMenu.contains(e.relatedTarget)) {
    utilMenu.classList.remove("is-open");
    accountButton.setAttribute("aria-expanded", "false");
    accountButton.setAttribute("aria-label", "계정 메뉴 열기");
  }
});

// 8. 로그인/로그아웃 버튼 접근성 개선
const loginButtons = document.querySelectorAll(".login-menu .sub99");

loginButtons.forEach(button => {
  // Enter/Space 키로 클릭 가능하게
  button.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      button.click();
    }
  });
  
  // 클릭 이벤트 리스너 추가
  button.addEventListener("click", () => {
    // 실제 로그인/로그아웃 로직 구현
    console.log("Login/Logout clicked");
  });
});

// 9. 스와이퍼 코드
const swiper = new Swiper(".swiper", {
  // 옵션 설정
  pagination: {
    el: ".swiper-pagination",
  },
});
