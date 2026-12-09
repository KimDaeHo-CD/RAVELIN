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

// 5. 계정 버튼에서 Tab 키를 누르면 메뉴 열고 첫 번째 링크로 이동
accountButton.addEventListener("keydown", (e) => {
  if (e.key === "Tab" && !e.shiftKey && !utilMenu.classList.contains("is-open") && loginButtons.length > 0) {
    e.preventDefault();
    setAccountMenu(true);
    loginButtons[0].focus();
  }
});

// 6. 메뉴 외부 클릭 시 닫기
document.addEventListener("click", (e) => {
  if (!utilMenu.contains(e.target)) {
    setAccountMenu(false);
  }
});

// 7. Escape 키로 메뉴 닫기
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && utilMenu.classList.contains("is-open")) {
    setAccountMenu(false);
    accountButton.focus();
  }
});

// 8. GNB 메뉴 포커스 제어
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

// 9. 계정 메뉴 포커스가 영역 밖으로 이동하면 닫기
utilMenu.addEventListener("focusout", (e) => {
  if (!utilMenu.contains(e.relatedTarget)) {
    setAccountMenu(false);
  }
});

// 10. 로그인 / 로그아웃 링크 클릭
const loginButtons = document.querySelectorAll(".login-menu .sub99");

loginButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Login/Logout clicked");
  });
});

// 11. 스와이퍼 코드
const swiper = new Swiper(".swiper", {
  loop: true, // 슬라이드 무한 반복
  effect: "fade", // 페이드 효과로 부드러운 전환 (기본값: "slide")
  speed: 1000, // 전환 속도 1초 (단위: ms, 기본값은 300ms)
  autoplay: {
    delay: 6000, // 6초마다 슬라이드 전환 (단위: ms) 6000=6초
    disableOnInteraction: false, // 사용자가 직접 제어해도 자동 재생 유지
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true, // (선택) 페이지네이션 클릭 시 해당 슬라이드로 이동
  },
  fadeEffect: {
    crossFade: true, // 페이드 전환 시 겹침 현상 방지 (effect: "fade" 사용 시 권장)
  },
});
// 슬라이드 전환 시 비디오 재생/정지 제어
swiper.on("slideChange", function () {
  // 1. 모든 슬라이드의 비디오를 정지
  const allVideos = document.querySelectorAll(".swiper-slide .film");
  allVideos.forEach((video) => video.pause());

  // 2. 현재 활성화된 슬라이드의 비디오를 이어서 재생
  const activeSlide = swiper.slides[swiper.activeIndex];
  const activeVideo = activeSlide.querySelector(".film");

  if (activeVideo) {
    activeVideo.play();
  }
});

// 3. 초기 로드 시 첫 번째 슬라이드의 비디오 재생
window.addEventListener("load", () => {
  const firstVideo = document.querySelector(".swiper-slide-active .film");
  if (firstVideo) {
    firstVideo.play();
  }
});
// 4. 영상 재생 완료 시 처음부터 다시 재생
const allVideos = document.querySelectorAll(".swiper-slide .film");
allVideos.forEach((video) => {
  video.addEventListener("ended", () => {
    video.currentTime = 0; // 영상 재생 시간을 0초(처음)로 초기화
    video.play(); // 다시 재생
  });
});

// 12. 마우스 호버 시 자동 재생 제어 -- 메인비쥬얼 스와이퍼 마우스 엔터시 슬라이드 멈춤기능 추가
// 12. 마우스 호버 시 자동 재생 제어
const swiperContainer = swiper.el;

// 마우스 호버를 지원하는 입력 장치가 있을 때만 호버 리스너 등록
const canHover = window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches;

let pausedByHover = false;

const handleSwiperMouseEnter = () => {
  // 호버 전에 자동 재생 중이었던 경우에만 멈춤
  if (swiper.autoplay.running) {
    swiper.autoplay.stop();
    pausedByHover = true;
  }
};

const handleSwiperMouseLeave = () => {
  // 호버 때문에 멈춘 경우에만 다시 시작
  if (pausedByHover) {
    swiper.autoplay.start();
    pausedByHover = false;
  }
};

if (canHover) {
  swiperContainer.addEventListener("mouseenter", handleSwiperMouseEnter);
  swiperContainer.addEventListener("mouseleave", handleSwiperMouseLeave);
}

// 12월 세일 스와이퍼 코드
// 텍스트 슬라이더 (먼저 생성)
const txtSwiper = new Swiper(".december-sale .txt-slider", {
  effect: "fade",
  fadeEffect: { crossFade: true },
  speed: 600,
  allowTouchMove: false,
});

// 이미지 슬라이더 (버튼은 여기에 연결)
const visualSwiper = new Swiper(".december-sale .slider", {
  rewind: true,
  effect: "fade",
  speed: 600,
  navigation: {
    prevEl: ".december-sale .btn-prev",
    nextEl: ".december-sale .btn-next",
  },
  on: {
    // realIndex: loop 복제본을 제외한 실제 슬라이드 번호
    slideChange(swiper) {
      txtSwiper.slideTo(swiper.realIndex);
    },
  },
});
