// 팝업 열 때 저장된 다크모드 상태 불러오기
chrome.storage.local.get(['darkMode'], (result) => {
  const enabled = result.darkMode || false;
  document.getElementById('toggle').checked = enabled;
  if (enabled) document.body.classList.add('dark-mode');
});

// 토글 변경 시 저장
document.getElementById('toggle').addEventListener('change', function() {
  const enabled = this.checked;
  document.body.classList.toggle('dark-mode', enabled);
  chrome.storage.local.set({ darkMode: enabled });
});

// 키 바인딩 변경
const setKeyBtn = document.getElementById('setKeyBtn');
const info = document.getElementById('info');
let waitingForKey = false;
let currentKey = 'P';

// 팝업이 열릴 때 저장된 키 불러오기
chrome.storage.local.get(['customKey'], (result) => {
  if (result.customKey) {
    currentKey = result.customKey;
  }
  setKeyBtn.textContent = currentKey;
});

// 버튼 클릭 시 키 입력 대기
setKeyBtn.addEventListener('click', () => {
  waitingForKey = true;
  setKeyBtn.textContent = '입력 대기 중...';
  info.textContent = '변경할 키를 눌러주세요!';
});

// 키 입력 감지
document.addEventListener('keydown', (e) => {
  if (!waitingForKey) return;

  if (e.code.startsWith('Key')) {
    currentKey = e.code.replace('Key', '').toUpperCase();
  } else if (e.code.startsWith('Digit')) {
    currentKey = e.code.replace('Digit', '');
  } else {
    currentKey = e.code;
  }

  chrome.storage.local.set({ customKey: currentKey }, () => {
    setKeyBtn.textContent = currentKey;
    info.textContent = `저장되었습니다: ${currentKey}`;
    waitingForKey = false;
  });
});