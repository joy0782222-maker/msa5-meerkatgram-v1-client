<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import loginValidator from '../../utils/validator/domain/auth/loginValidator';
import myAxios from '../../api/myAxios';
import { useAuthStore } from '../../store/useAuthStore';

const authStore = useAuthStore();
const router = useRouter();

const loginForm = ref({
  email: '',
  password: ''
})

const validErrors = ref({
  email: '',
  password: ''
});

const handleSubmit = async () => {
  // 유효성 검사
  validErrors.value.email = loginValidator.email(loginForm.value.email);
  validErrors.value.password = loginValidator.password(loginForm.value.password);

  if (validErrors.value.email || validErrors.value.password) {
    // 유효성 검사 실패시, `handleSubmit()`처리 종료
    return;
  }

  // 로그인 API 호출
  try {
    const response = await myAxios.post('/api/auth/login', loginForm.value);
    authStore.setAuthState(response.data.payload.user, response.data.payload.accessToken);

    router.replace('/posts'); // Web History를 남기지 않고 설정한 페이지로 이동
  } catch (error) {
    console.error(error);
  }
  
}
</script>

<template>
  <main class="page page-narrow stack">
    <h2 class="hero-logo">Meerkatgram</h2>
    <form class="form" novalidate @submit.prevent="handleSubmit">
      <div class="field">
        <label class="field-label" for="email">이메일</label>
        <input class="input" type="email" id="email" placeholder="user@example.com" v-model="loginForm.email">
        <p class="msg-error" v-if="validErrors.email">{{ validErrors.email}}</p>
      </div>
      <div class="field">
        <label class="field-label" for="password">비밀번호</label>
        <input class="input" type="password" id="password" placeholder="비밀번호" v-model="loginForm.password">
        <p class="msg-error" v-if="validErrors.password">{{ validErrors.password}}</p>
      </div>

      <button class="btn btn-block" type="submit">로그인</button>
    </form>

    <p class="link-row">계정이 없으신가여?
      <RouterLink to="/sign-up">회원가입</RouterLink>
    </p>
  </main>
</template>
