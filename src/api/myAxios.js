import axios from "axios";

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

// todo: 인터셉터 처리 22일 진행

export default myAxios;
