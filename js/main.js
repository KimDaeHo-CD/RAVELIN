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
// 3. 계정 메뉴 열기 / 닫기 공통 함수
function setAccountMenu(isOpen) {
  utilMenu.classList.toggle("is-open", isOpen);

  accountButton.setAttribute("aria-expanded", String(isOpen));
  accountButton.setAttribute("aria-label", isOpen ? "계정 메뉴 닫기" : "계정 메뉴 열기");
}

// 4. 계정 버튼 클릭 시 메뉴 토글
accountButton.addEventListener("click", (e) => {
  e.stopPropagation();

  const isOpen = !utilMenu.classList.contains("is-open");
  setAccountMenu(isOpen);
});
// 4-1. 계정 버튼에서 Tab 키로 빠져나갈 때 메뉴 열고 첫 번째 항목에 포커스
accountButton.addEventListener("keydown", (e) => {
  // 정방향 Tab 키이고, 메뉴가 닫혀있을 때만 동작
  if (e.key === "Tab" && !e.shiftKey) {
    if (!utilMenu.classList.contains("is-open")) {
      e.preventDefault(); // 기본 Tab 동작 일시 정지
      setAccountMenu(true); // 메뉴 열기

      // 메뉴가 열리면 첫 번째 .sub99로 포커스 이동
      setTimeout(() => {
        loginButtons[0].focus();
      }, 50); // CSS 트랜지션을 고려해 약간의 지연
    }
  }
});

// 5. 유틸메뉴 밖 클릭 시 닫기 (수정됨)
document.addEventListener("click", (e) => {
  // 클릭한 대상이 utilMenu 내부가 아니고, accountButton도 아닐 때만 닫기
  if (!utilMenu.contains(e.target) && e.target !== accountButton) {
    setAccountMenu(false);
  }
});

// 6. Escape 키로 메뉴 닫기
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && utilMenu.classList.contains("is-open")) {
    setAccountMenu(false);
    accountButton.focus();
  }
});

// 7. GNB 메뉴 포커스 제어
const gnbListItems = document.querySelectorAll(".gnb .list > li");

gnbListItems.forEach((li) => {
  li.addEventListener("focusin", () => {
    li.classList.add("is-focused");
  });

  li.addEventListener("focusout", (e) => {
    if (!li.contains(e.relatedTarget)) {
      li.classList.remove("is-focused");
    }
  });
});

// 8. 로그인/로그아웃 버튼 접근성 개선 (수정됨)
const loginButtons = document.querySelectorAll(".login-menu .sub99");

loginButtons.forEach((button) => {
  // Enter/Space 키로 클릭 가능하게 (a 태그는 기본적으로 Enter가 동작하지만 안전을 위해 추가)
  button.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      button.click();
    }
  });

  // 클릭 이벤트 리스너 추가
  button.addEventListener("click", (e) => {
    // [중요] 이벤트 버블링을 막아 5번의 전역 클릭 이벤트가 오작동하지 않도록 방지
    e.stopPropagation();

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
