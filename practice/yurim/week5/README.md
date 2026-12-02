# Week5 챌린지 실습📤

> State 관리하기의 각 파트 첫 번째 공식 챌린지  
> 총 6문제 + 챌린지가 없는 마지막 파트는 개념 정리로
> 관리할 State도 많고 파일도 多多. 하나씩 가보자,응응.

## 1. CSS 클래스를 추가하고 제거하기

- [공식 챌린지](https://ko.react.dev/learn/reacting-to-input-with-state#challenges)
- [App.js](./01-reacting-to-input/App.js)
- [styles.css](./01-reacting-to-input/styles.css)

사진 선택 여부를 `isActive` 하나로 관리했다.  
State에 따라 배경과 사진의 `className`을 계산한다.

사진 클릭은 `stopPropagation()`으로 배경 클릭까지 이어지지 않도록 처리 완 !!

### 확인해보자

1. 처음에는 보라색 배경이 표시된다.
2. 사진을 누르면 배경 강조가 사라지고 사진 테두리가 강조된다.
3. 사진 바깥 배경을 누르면 처음 상태로 돌아온다.

사진 골랐는데 배경까지 같이 반응하면 당황VIBE

---

## 2. 업데이트되지 않는 컴포넌트 수정하기

- [공식 챌린지](https://ko.react.dev/learn/choosing-the-state-structure#challenges)
- [Clock.js](./02-choosing-state-structure/Clock.js)

기존 `useState(props.color)`는 첫 렌더링의 색상을 초기값으로 사용했다.  
부모가 다른 색상을 전달해도 내부 State가 자동으로 따라가는 구조는 아니었던 것.

별도의 색상 State를 제거하고 `color` prop을 바로 사용했다.

### 확인해보자

공식 샌드박스의 `Clock.js`를 교체하고 색상을 변경한다.  
선택한 색상이 시계에 바로 반영되는지 확인 !!

색상 하나 관리하려다 State 두 군데 맞추는 일은 줄여보자구.

---

## 3. 동기화된 입력

- [공식 챌린지](https://ko.react.dev/learn/sharing-state-between-components#challenges)
- [App.js](./03-sharing-state/App.js)

입력값을 공통 부모인 `SyncedInputs`로 끌어올렸다.  
두 입력창은 같은 `text`와 변경 핸들러를 전달받는다.

**Hwang's 응용**  
입력창 이름을 스장 메모/ 동지s 메모로 변경했다.

### 확인해보자

첫 번째 입력창에 글을 쓰면 두 번째에도 같은 글이 표시된다.  
반대로 수정해도 두 입력값이 함께 바뀌는지 확인.

둘이 눈치껏 맞추는 방식? 부모가 하나의 값을 관리합니다 ~~

---

## 4. 입력 문자열이 사라지는 것 고치기

- [공식 챌린지](https://ko.react.dev/learn/preserving-and-resetting-state#challenges)
- [App.js](./04-preserving-and-resetting-state/App.js)

힌트 표시 여부에 따라 Form의 트리 위치가 달라지던 구조를 수정했다.  
같은 부모 아래 같은 자리에 Form을 유지하도록 JSX를 정리했다.

### 확인해보자

1. 초안에 `이번 주도 해냈다`를 입력한다.
2. 힌트 보기/ 숨기기를 반복한다.
3. 입력 문자열이 유지되는지 확인.

힌트 좀 봤다고 작성하던 글까지 잊어버리면 곤란하니까.

---

## 5. 이벤트 핸들러에서 Action 전달하기

- [공식 챌린지](https://ko.react.dev/learn/extracting-state-logic-into-a-reducer#challenges)
- [실습 폴더](./05-extracting-state-logic/)

공식 챌린지의 핵심은 이미 작성된 Reducer에 맞춰 Action을 전달하는 것.

- 수신자 선택 → `changed_selection`과 `contactId` 전달
- 메시지 입력 → `edited_message`와 `message` 전달

**Hwang's 응용**  
연락처를 Real:ly 동지s로 변경했다. 이메일은 실습용 예시 ~~

### 확인해보자

1. 메시지를 입력하면 입력값이 바뀐다.
2. 다른 수신자를 누르면 선택 표시와 받는 사람이 바뀐다.
3. 수신자 변경 시 메시지는 비워진다.
4. 새 메시지를 쓰고 보내면 해당 수신자와 내용이 알림에 표시된다.

첫 번째 챌린지에서는 전송 후 입력값이 유지된다.  
전송 후 비우기/ 수신자별 초안 복원은 다음 챌린지 범위.

---

## 6. Context로 prop drilling 대체하기

- [공식 챌린지](https://ko.react.dev/learn/passing-data-deeply-with-context#challenges)
- [App.js](./06-passing-data-with-context/App.js)
- [Context.js](./06-passing-data-with-context/Context.js)

App → List → Place → PlaceImage로 전달하던 `imageSize`를 Context로 옮겼다.  
중간 컴포넌트는 크기 prop을 전달하지 않고, PlaceImage에서 직접 읽는다.

사진 데이터는 App.js 안에 모았다.

### 확인해보자

체크박스를 켜면 모든 사진이 `100 → 150px`로 커짐.
해제하면 다시 `100px`.

사진은 키웠고요. 중간 컴포넌트의 전달 업무는 줄였습니다.

---

## 7. Reducer와 Context로 앱 확장하기

- [공식 문서](https://ko.react.dev/learn/scaling-up-with-reducer-and-context)

이 파트에는 별도의 공식 챌린지가 없드라.

그/래/서 아티클에서 다음 흐름을 정리함.

1. Provider에서 `useReducer`로 State 관리
2. State와 dispatch를 각각 Context로 제공
3. 하위 컴포넌트에서 필요한 Context 읽기
4. Action 전달 → Reducer 계산 → 새 State로 화면 갱신

Provider를 따로 두면 각자 State를 가진다는 점까지 확인할 것.
PLZ.
