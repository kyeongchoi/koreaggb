/**
 * 한국 지오지브라 연구소 웹사이트 설정
 *
 * [Google Apps Script 공지사항 연동 방법]
 * 1. gas/Code.gs 코드를 구글 스프레드시트의 Apps Script에 붙여넣고 웹 앱으로 배포합니다.
 * 2. 배포 후 발급된 웹 앱 URL(https://script.google.com/macros/s/.../exec)을
 *    아래 GAS_WEB_APP_URL에 입력하세요.
 * 3. 비워두면 브라우저 로컬 저장소(데모 모드)로 동작하여 미리 테스트할 수 있습니다.
 */
window.GIK_CONFIG = {
  GAS_WEB_APP_URL: "https://script.google.com/macros/s/AKfycbwnUmAtIC4mWRf1yENHvYSzkcdJ3j86tpD8vuQwIH5gWnbAgyGJs47cs1RwwwSOwLei/exec",
  // GAS_WEB_APP_URL이 비어있는 데모 모드에서만 사용되는 임시 테스트 비밀번호
  // 실제 GAS 연동 시에는 Apps Script의 스크립트 속성(ADMIN_PASSWORD)이 사용됩니다.
  DEMO_ADMIN_PASSWORD: "admin1234",
};
