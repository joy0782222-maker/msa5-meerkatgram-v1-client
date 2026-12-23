/**
 * 이메일 유효성 체크
 * @param {string} val 검증할 문자열
 * @returns {string} 통과시 빈문자열(''), 실패시 에러
 */
export const email = val => {
  const regex = /^(?=.{1,100}$)[0-9a-zA-Z](?!.*?[\-_.]{2})[a-zA-Z0-9\-_.]{2,63}@[0-9a-zA-Z](?!.*?[\-_.]{2})[a-zA-Z0-9\-_.]{2,63}\.[a-zA-Z]{2,10}$/;

  // 값 존재 여부 체크
  if(!val) {
    return '이메일은 필수';
  }

  // 값 양식 맞는지 체크
  if (!regex.test(val)) {
    return '이메일 형식으로';
  }

  return '';
}

/**
 * 비밀번호 유효성 체크
 * @param {string} val 검증할 문자열
 * @returns {string} 통과시 빈문자열(''), 실패시 에러메세지
 */
export const password = (val) => {
  const regex = /^[0-9a-zA-Z!@#$%^&*()_]{8,20}$/;

  if(!val) {
    return '비밀번호는 필수입니다.';
  }

  if(!regex.test(val)) {
    return '비밀번호는 8~20자의 영문 대소문자, 숫자, 특수문자(!@#$%^&*()_)로 입력해 주세요.';
  }

  return '';
}

/**
 * 비밀번호 확인 유효성 검사
 * @param {string} password 
 * @param {string} confirmPassword 
 * @returns {string} 통과시 빈문지열 실패시 에러메세지
 */
export const confirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) {
    return '비밀번호 확인';
  }

  return password === confirmPassword ? '' : '비밀번호가 같지않다';
}
/**
 * 닉네임 유효성 검사
 * @param {*} val 
 * @returns
 */
export const nickname = (val) => {
  const regex = /^[0-9a-zA-Z가-힣_]{1,20}$/;

  if (!val) {
    return '닉네임 필수';
  }
  if (!regex.test(val)) {
    return '영어 대소문자, 한글, 숫자, _, 1~20자로 입력';
  }

  return '';
}

/**
 * 프로필 유효성 검사
 * @param {File} val 
 * @returns 
 */
export const profile = (val) => {
  if (!val) {
    return '프로필 필수';
  }

  return '';
}
