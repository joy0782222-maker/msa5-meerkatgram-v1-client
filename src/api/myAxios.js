import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const myAxios = axios.create({
  // Axios 호출시 url 가장 앞에 내가 설정한 값을 접두사로 붙임
  baseURL: import.meta.env.VITE_API_SERVER_URL,

  // header 세팅
  headers: {
    'Content-Type': 'application/json',
  },
  // 크로스 도메인(서로 다른 도메인)에 요청을 보낼때
  // credential 정보를 담아 보낼지 여부 결정
  // credential 정보: Cookies, Header Authorization 항목 등
  withCredentials: true,
});

// Request Intersepter
myAxios.interceptors.request.use((config) => {
  const authStore = useAuthStore();

  // todo: 엑세스 토큰 만료시 API서버로의 요청이 모두 401에러 발생
    //   - 새로고침으로 해결되지만 유저 편의성을 위해 추후 추가 처리 필요

  // 액세스 토큰이 있으면 Header에  Authoriatuon에 Bearer 토큰을 세팅
  if (authStore.accessToken) {
    config.headers.Authorization =`Bearer ${authStore.accessToken}`;
  }
  
  return config;
});

export default myAxios;
