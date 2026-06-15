function login() {
  const studentId = document.getElementById('studentId').value.trim();
  const password = document.getElementById('password').value.trim();
  const error = document.getElementById('loginError');

  if (studentId === '' || password === '') {
    error.textContent = '학번과 비밀번호를 모두 입력해주세요.';
    return;
  }

  error.textContent = '';
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('mainPage').classList.remove('hidden');
}

function uploadFile() {
  const fileInput = document.getElementById('fileInput');
  const message = document.getElementById('uploadMessage');

  if (fileInput.files.length === 0) {
    message.textContent = '파일을 먼저 선택해주세요.';
    return;
  }

  message.textContent = '파일 업로드가 완료되었습니다.';
}

function translateText() {
  showResult(`번역 결과\n\n원문: 심리학은 인간의 행동과 정신 과정을 연구하는 학문이다.\n\n중국어 번역: 心理学是研究人类行为和心理过程的学科。`);
}

function summarizeText() {
  showResult(`요약 결과\n\n1. 심리학은 인간 행동을 연구한다.\n2. 심리학은 정신 과정을 이해하려고 한다.\n3. 유학생은 번역과 요약을 통해 수업 내용을 더 쉽게 이해할 수 있다.`);
}

function showHistory() {
  showResult(`학습 기록\n\n1. 심리학 강의자료.pdf - 번역 완료 / 요약 완료\n2. 사회심리학 PPT.pptx - 번역 완료\n3. 건강심리학 노트.docx - 요약 완료`);
}

function showResult(text) {
  document.getElementById('mainPage').classList.add('hidden');
  document.getElementById('resultPage').classList.remove('hidden');
  document.getElementById('resultBox').textContent = text;
}

function goMain() {
  document.getElementById('resultPage').classList.add('hidden');
  document.getElementById('mainPage').classList.remove('hidden');
}
