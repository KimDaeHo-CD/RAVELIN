// 1. 필요한 HTML 요소 가져오기
const utilMenu = document.querySelector(".util-menu"); // 계정 메뉴 전체 컨테이너
const accountButton = document.querySelector(".btn-account"); // 계정 아이콘 버튼

// 2. 버튼 클릭 시 로그인 메뉴 토글
accountButton.addEventListener("click", (e) => {
  e.stopPropagation(); // 이벤트 전파 방지: 버튼 클릭 시 문서 전체 클릭 이벤트가 실행되지 않도록
  utilMenu.classList.toggle("is-open"); // is-open 클래스 추가/제거 → CSS에 따라 .login-menu 표시/숨김
});

// 3. 메뉴 밖 클릭 시 닫기
document.addEventListener("click", (e) => {
  if (!utilMenu.contains(e.target)) {
    utilMenu.classList.remove("is-open"); // 클릭한 대상이 메뉴 범위에 없으면 is-open 제거 → 메뉴 닫힘
  }
});
