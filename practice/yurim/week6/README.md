# Week6 챌린지 실습📤

> Ref/ DOM 조작/ Effect 동기화/ 불필요한 Effect  
> 각 파트의 첫 번째 공식 챌린지, 총 4문제  
> 탈출구 사용법, 직접 눌러보면서 알아보자,응응.

## 1. 정상적으로 동작하지 않는 채팅 입력창 수정

- [공식 챌린지](https://ko.react.dev/learn/referencing-values-with-refs#challenges)
- [App.js](./01-referencing-values-with-refs/App.js)

지역 변수에 저장한 타이머 ID가 리렌더링 때 초기화되어 취소하지 못하던 문제임.  
ID를 Ref에 보관하고 취소 버튼에서 `clearTimeout`에 전달.

컴포넌트가 제거될 때도 남은 타이머를 정리하도록 추가 완.

### 확인·캡처하기

1. 메시지를 입력하고 보내기 Click
2. 3초 안에 취소
3. 3초가 지나도? 전송 알림이 뜨지 않는지 확인!!
4. 다시 보내고 기다리면 전송 알림이 뜨는 구조

전송 대기 화면과 전송 알림을 캡처한다.  
취소 성공 여부는 직접 기다려서 확인할 것.

보내기 취소했는데 보내버리면 그것은 취소가 아니잖아요 ..?

---

## 2. 비디오 재생과 멈춤

- [공식 챌린지](https://ko.react.dev/learn/manipulating-the-dom-with-refs#challenges)
- [App.js](./02-manipulating-dom-with-refs/App.js)

버튼 문구만 바꿔서는 비디오가 재생되지 ❌❌
Ref로 video DOM에 접근해 `play()`와 `pause()`를 호출했다.

재생·일시정지·종료 이벤트에 맞춰 버튼 상태도 갱신한다.

### 확인·캡처하기

1. 재생 버튼을 누르면 영상이 움직이고 버튼이 일시정지로 바뀜
2. 일시정지를 누르면 영상이 멈추고 버튼이 재생으로 바뀜
3. 다시 재생할 수 있는지 확인할 것

영상이 재생 중인 화면과 일시정지한 화면을 캡처한다.

버튼 혼자 재생 중이라고 주장하는 상황은 해결.

---

## 3. 마운트 시 input 필드에 포커스하기

- [공식 챌린지](https://ko.react.dev/learn/synchronizing-with-effects#challenges)
- [MyInput.js](./03-synchronizing-with-effects/MyInput.js)

렌더링 중에는 Ref에 DOM이 연결되지 않았을 수 있다.  
Effect에서 `focus()`를 호출해 커밋 이후 포커스를 이동했다.

### 확인·캡처하기

1. 공식 샌드박스에서 form 보기를 Click
2. 입력창을 따로 누르지 않고 바로 타이핑 시도
3. form 숨기기 → 다시 보기를 해도 자동 포커스되는지 확인
4. 대문자로 만들기 체크박스를 눌러도 입력창으로 포커스가 돌아가지 않아야 함.

form 보기를 누른 직후 입력창이 강조된 화면을 캡처한다.  
확인용으로 글자를 입력해도 된다.

마운트 때만 포커스. 다른 곳 눌렀는데 다시 데려오지 말기 PLZ.

---

## 4. Effect 없이 데이터 변환하기

- [공식 챌린지](https://ko.react.dev/learn/you-might-not-need-an-effect#challenges)
- [App.js](./04-you-might-not-need-an-effect/App.js)
- [todos.js](./04-you-might-not-need-an-effect/todos.js)

미완료 목록/ 표시할 목록/ 푸터 를 따로 저장하던 State와 Effect를 제거했다.  
목록은 렌더링 중 계산하고 푸터 도 JSX로 작성했다.

### 확인·캡처하기

1. 처음에는 할 일 3개와 남은 개수 2개가 표시된다.
2. 미완료만 보기를 켜면 완료 항목이 숨김처리. 남은 개수는 여전히 2개.
3. 새 할 일을 추가하면 미완료 목록에 나타나고 남은 개수는 3개가 됨.

미완료만 보기 상태에서 새 항목을 추가한 화면을 캡처한다.

화면에 필요한 계산, Effect까지 출장 보낼 필요? 없었네요.미안.

---

## H황의 한 줄 정리

기억할 ID는 Ref에, 실제 DOM 동작은 브라우저 API로.  
동기화에는 Effect를 쓰고, 계산 가능한 값은 렌더링 중에 구하자?
