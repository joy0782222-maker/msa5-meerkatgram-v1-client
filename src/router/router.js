import PostIndex from "../pages/posts/PostIndex.vue";
import CustomError from "../pages/errors/CustomError.vue";
import { createRouter, createWebHistory } from "vue-router";
import SignUp from "../pages/users/SignUp.vue";
import Login from "../pages/auth/Login.vue";
import PostShow from "../pages/posts/PostShow.vue";

// 라우팅 정의 배열
const routes = [
  {
    path: '/',
    redirect: '/posts', // `path`로 설정된 경로롤 이동할때 `redirect`에 설정된 경로로 재연결 시켜주는 속셩
  },


  // 인증
  {
    path: "/login",
    component: Login,
  },


  // 유저
  {
    path: "/sign-up",
    component: SignUp,
  },
  

  // 게시글
  {
    path: "/posts", // 라우팅 경로 설정
    component: PostIndex, // 해당 경로로 이동할때 랜더링할 컴포넌트 지정
  },
  {
    path: "/posts/:id",
    component: PostShow,
  },

  // 에러
  {
    path: "/errors",
    component: CustomError,
  },
];

// 라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(),
  // routes: routes, --변수명과 속성명이 같으면 축약가능
  routes,
});

export default router;
