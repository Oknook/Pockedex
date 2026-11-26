// 키 바인딩 동기화용 content script
let customKey = 'P';

// 저장된 키 불러오기
chrome.storage.local.get(['customKey'], (result) => {
  if (result.customKey) {
    customKey = result.customKey;
  }
});

// storage 값이 바뀌면 동기화
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.customKey) {
    customKey = changes.customKey.newValue;
  }
});