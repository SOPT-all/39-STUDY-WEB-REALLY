# Week6. 탈출구 ①

> Ref/ DOM 조작/ Effect 동기화/ 불필요한 Effect

Week5에서는 State를 어디에 두고/ 누구와/ 공유할지 알아봤다면?  
이번에는 **화면에 표시하지 않을 값을 기억하거나, DOM과 외부 시스템에 연결하는 방법**을 알아보자.

탈출구라는 이름에 스터디 탈출부터 생각하셨나요?  
**개 큰 경고.**
아직 2주는 더 함께 함께하셔야 합니다,응응.

## 학습 자료

1. [Ref로 값 참조하기](https://ko.react.dev/learn/referencing-values-with-refs)
2. [Ref로 DOM 조작하기](https://ko.react.dev/learn/manipulating-the-dom-with-refs)
3. [Effect로 동기화하기](https://ko.react.dev/learn/synchronizing-with-effects)
4. [Effect가 필요하지 않은 경우](https://ko.react.dev/learn/you-might-not-need-an-effect)

---

## 1. Ref로 값 참조하기

### 기억은 해야 하는데 화면을 바꿀 필요는 없다면?

클릭 횟수를 기억해서 알림에만 보여준다고 해보자.

```jsx
import { useRef } from "react";

export default function ReviewCounter() {
  const countRef = useRef(0);

  function handleClick() {
    countRef.current += 1;
    alert(`리뷰 요청 ${countRef.current}회째 .. 많관부`);
  }

  return (
    <button type="button" onClick={handleClick}>
      리뷰 요청
    </button>
  );
}
```

`useRef(0)`은 `{ current: 0 }` 형태의 객체를 반환한다.  
이후 렌더링에서도 같은 Ref 객체를 받는다.

값은 `current`로 읽고 수정한다.  
클릭 횟수는 증가하지만? **Ref 변경 자체는 리렌더링을 요청하지 ❌❌**

### State와 Ref, 대체 무엇을 기억할까?

| 구분                  | State                      | Ref                 |
| --------------------- | -------------------------- | ------------------- |
| 렌더링 사이 값 유지   | 가능                       | 가능                |
| 업데이트              | setter로 요청              | current 직접 변경   |
| 변경 시 리렌더링 요청 | 요청함                     | 요청하지 않음       |
| For example           | 입력값, 화면에 보이는 점수 | 타이머 ID, DOM 노드 |

화면에 리뷰 개수를 표시해야 한다면 State로 관리한다.  
Ref를 JSX에 출력해두고/ 클릭할 때마다? 바뀌길 기대하면 곤란하십니다.

### 일반 변수와는 뭐가 다른데?

컴포넌트 내부의 일반 변수는 함수가 다시 실행되면 새로 만들어짐.  
Ref는 렌더링 사이에 값을 유지하며, 각 컴포넌트가 따로따로

그래서 타이머를 취소할 때 필요한 ID처럼  
나중에 다시 읽어야 하는 값을 저장 가능한.

```jsx
const timerRef = useRef(null);

function handleCancel() {
  clearTimeout(timerRef.current);
  timerRef.current = null;
}
```

실제 타이머 생성·해제는 이벤트 핸들러나 Effect 등에서 처리함.

### 렌더링 중에는 건드리지 말기

초기화에 필요한 예외적인 경우를 제외하면  
렌더링 중 `ref.current`를 읽거나 쓰는 것을 피함.

Ref는 변경돼도 React가 렌더링을 요청받지 않으므로  
화면 계산의 기준으로 쓰면 동작을 예측하기 Not EASY.

### H황의 한 줄 정리

화면이 알아야 할 값은 State.  
화면을 바꾸지 않고 기억할 값은 Ref로 보관G0.

---

## 2. Ref로 DOM 조작하기

### 버튼 누르면 리뷰 입력창으로 G0G0

포커스 이동은 실제 DOM 노드에 접근해야 함.

```jsx
import { useRef } from "react";

export default function ReviewForm() {
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current?.focus();
  }

  return (
    <section>
      <label>
        리뷰 내용 <input ref={inputRef} placeholder="동지에게 한마디" />
      </label>
      <button type="button" onClick={handleFocus}>
        리뷰 작성하러 가기
      </button>
    </section>
  );
}
```

1. `useRef(null)`로 Ref를 만든다.
2. 대상 요소에 `ref={inputRef}`를 연결
3. React가 DOM 노드를 연결하면 `current`로 접근
4. 클릭 핸들러에서 `focus()`를 호출

같은 방식으로 `scrollIntoView()`나 크기 측정 API 사용도 가넝한 !!

### current는 언제 채워질까?

렌더링 중에는 새 DOM이 아직 반영되지 않았을 수 있음 주의
React는 커밋 과정에서 Ref를 연결하고, 해당 노드를 제거하면 다시 `null`로 설정

State를 바꾼 직후에도 새 DOM에 바로 접근할 수 있다고 가정하면 **Warning**

```jsx
setShowInput(true);
inputRef.current?.focus();
```

조건부 입력창을 새로 표시하는 상황이라면,  
아직 커밋 전이어서 포커스가 적용되지 않을 수 있다.

### 직접 만든 컴포넌트 안의 input은?

React 19에서는?
`ref`를 prop으로 받아 내부 DOM에 연결할 수 있다.

```jsx
function ReviewInput({ ref }) {
  return <input ref={ref} />;
}
```

부모는 `<ReviewInput ref={inputRef} />`로 전달,
자식이 실제 입력창까지 연결해야 DOM에 접근 가능

### DOM을 만질 수 있다고 전부 수정해도 될까?

포커스/ 스크롤/ 측정처럼 필요한 작업에 활용하자.

React가 관리하는 자식 노드를 직접 제거 or 구조를 바꾸면  
다음 커밋에서 React의 예상과 실제 DOM이 달라질 수 있음

목록 삭제는 State로 표현하고,
입력창 포커스는 Ref로 처리하는 식으로 역할을 정하면 된다.

### H황의 한 줄 정리

Ref를 연결하고, DOM이 반영된 뒤 필요한 작업을 하자.  
current가 처음부터 input을 들고 기다리는 건 아니었으세요~

---

## 3. Effect로 동기화하기

### React의 값과 브라우저 기능을 맞춰야 한다면?

Effect는 컴포넌트를 **외부 시스템과 동기화**할 때 사용한다.

예를 들면?

- 재생 State에 맞춰 동영상 재생/ 일시정지
- 현재 채팅방에 맞춰 서버 연결
- 화면이 표시되는 동안 브라우저 이벤트 구독

렌더링에서는 UI를 계산하고,
Effect에서는 커밋 이후 필요한 동기화를 수행한다.

### 클릭 때문에 할 일과, 동기화할 일

| 상황                                  | 처리 위치     |
| ------------------------------------- | ------------- |
| 보내기 버튼을 눌러 메시지 전송        | 이벤트 핸들러 |
| 현재 채팅방이 표시되는 동안 연결 유지 | Effect        |
| Props와 State로 화면 내용 계산        | 렌더링        |

'이 값이 바뀌었네?'만 보고 Effect부터 만들기 전에  
**어떤 이유로 실행돼야 하는 일인지** 생각해볼 것

### 브라우저 이벤트 연결해보기

```jsx
import { useEffect, useState } from "react";

export default function StudyConnection() {
  const [isOnline, setIsOnline] = useState(null);

  useEffect(() => {
    function handleConnectionChange() {
      setIsOnline(navigator.onLine);
    }

    handleConnectionChange();

    window.addEventListener("online", handleConnectionChange);
    window.addEventListener("offline", handleConnectionChange);

    return () => {
      window.removeEventListener("online", handleConnectionChange);
      window.removeEventListener("offline", handleConnectionChange);
    };
  }, []);

  return (
    <p>
      {isOnline === null
        ? "연결 상태 확인ing .."
        : isOnline
          ? "브라우저가 온라인으로 보고 중"
          : "브라우저가 오프라인으로 보고 중"}
    </p>
  );
}
```

브라우저의 네트워크 상태 보고를 UI와 맞추는 예시다.
**재미있지 아니한가?**
특정 서버에 실제로 접속할 수 있는지까지 보장하는 값은 ❌❌

### 의존성 배열은 실행 횟수 소원수리함이 아님

| 작성 방식  | 기본 실행 흐름                         |
| ---------- | -------------------------------------- |
| 배열 생략  | 매 커밋 후 실행                        |
| `[]`       | 마운트 시 실행                         |
| `[roomId]` | 마운트 시와 roomId가 바뀐 커밋 후 실행 |

Effect 안에서 사용하는 Props/ State 같은 반응형 값을 의존성에 포함한다.  
React는 각 값을 `Object.is`로 비교

린터 경고를 지우려고 필요한 의존성을 빼면  
과거 값을 사용하는 버그가 생길 수 있으니 주의

### Cleanup은 다음 연결 전에 정리하는 일

의존성이 바뀌면?

```text
이전 값으로 실행했던 Effect 정리
→ 새 값으로 Effect 실행
```

컴포넌트가 제거될 때도 정리한다.

- 이벤트 등록 → 해제
- 연결 → 연결 해제
- 타이머 시작 → 취소

데이터 요청은 취소하거나, 더 이상 유효하지 않은 응답을 무시하도록 처리한다.  
예전 검색 결과가 늦게 도착해서 최신 결과를 덮어쓰면 곤란하니까요?

### 개발 중 두 번 실행되는 이유?

Strict Mode에서는 개발 중 추가로  
**설정 → 정리 → 설정** 과정을 실행해 정리 로직을 확인함.

Ref 플래그로 두 번째 실행만 막기보다  
다시 연결돼도 올바르게 동작하도록 Cleanup을 구현하자.

위 실행 표도 이 개발용 추가 과정을 함께 고려해야 함.

### H황의 한 줄 정리

Effect에는
연결할 대상과 정리할 일을 같이 생각하자.  
입장만 있고 퇴장이 없는 구독은 곤란VIBE.

---

## 4. Effect가 필요하지 않은 경우

### 배웠으니까 일단 useEffect부터?

Week5에서 State를 줄였는데  
Effect로 다시 계산값을 저장하고 있다면 잠깐 멈춰봐.

```jsx
const [firstName, setFirstName] = useState("유림");
const [lastName, setLastName] = useState("황");
const [fullName, setFullName] = useState("");

useEffect(() => {
  setFullName(lastName + firstName);
}, [lastName, firstName]);
```

계산 가능한 값을 별도로 저장하면  
Effect에서 State를 바꿈과 동시에 추가 렌더링이 필요해진다.

```jsx
const fullName = lastName + firstName;
```

렌더링 중 계산하면 됨.

### 목록 필터링도 같은 원리

```jsx
const visibleTasks = tasks.filter((task) => !showOnlyPending || !task.done);
```

필터 결과를 State와 Effect로 따로 맞추기보다  
현재 목록과 필터 조건으로 계산한다.

실제로 계산 비용이 크다면 `useMemo`로 캐시하는 방법을 고려 가능.

```jsx
const visibleTasks = useMemo(() => filterTasks(tasks, query), [tasks, query]);
```

`useMemo`의 계산도 순수해야 한다.  
성능상 필요를 확인하고 적용 진행해.

### 제출 버튼 눌렀으면 그 핸들러에서

```jsx
function handleSubmit(event) {
  event.preventDefault();
  sendReview(message);
}
```

특정 제출 때문에 보내는 요청은 해당 핸들러에서 처리한다.  
`sendReview`는 요청을 수행하는 함수라고 가정했다.

제출 여부를 State에 저장하고 Effect에서 감시하도록 만들면  
원래 사용자 행동과 실행되는 코드 사이가 멀어질 수 있다.

### 리뷰어가 바뀌면 초안을 초기화하고 싶어?

Week5의 key를 다시 꺼낼 시간이겠지?

```jsx
<ReviewDraft key={reviewerId} reviewerId={reviewerId} />
```

대상마다 별개인 초안이라면 key로 하위 State를 초기화할 수 있다.  
Props 변경을 Effect로 감시해 뒤늦게 초안을 지우는 구조를 줄일 수 있다.

### 부모에게 알리는 것도 같은 이벤트에서

사용자가 값을 바꿨다면 그 핸들러에서  
자신의 State 업데이트와 부모 콜백 호출을 함께 처리 가능.

둘이 같은 값을 유지해야 한다면?
State를 부모로 끌어올리는 방법도 생각해보자구

### H황의 한 줄 정리

Effect를 쓰기 전에 계산/ 이벤트/ key로 해결되는지 확인하자.  
탈출구를 배웠다고 모든 문으로 탈출할 필요는 없으니까요?

---

## Hwang's SELF questions?

1. **Ref 값을 바꾸면 왜 화면이 그대로예요?**  
   current 변경은 리렌더링을 요청하지 않는다.
   화면에 표시할 정보는 State로 관리한다.

2. **그래서 Ref는 일반 변수랑 뭐가 달라?**  
   같은 컴포넌트가 유지되는 동안 렌더링 사이에 같은 Ref 객체를 받는다.

3. **inputRef.current는 언제 사용 가능?**  
   React가 커밋 과정에서 DOM 노드를 연결한 뒤 접근한다.
   초기값과 노드 제거 후 값은 null일 수 있음.

4. **Effect는 브라우저가 그린 뒤에만 실행돼요?**  
   커밋 이후 실행되지만
   브라우저 페인트와의 순서는 상황에 따라 달라질 수 있다.

5. **빈 의존성 배열이면 무조건 한 번이에요?**  
   마운트마다 실행되며 개발용 Strict Mode에서는 추가 설정·정리 과정이 있다.

6. **Cleanup은 컴포넌트가 사라질 때만 실행돼요?**  
   의존성이 바뀌어 Effect를 다시 실행하기 전에도 이전 Effect를 정리한다.

7. **State가 바뀌면 Effect에서 다음 값을 계산하면 되지요?**  
   렌더링에 필요한 파생 값은 렌더링 중 계산할 수 있다.
   외부 시스템과 동기화해야 하는지 먼저 CHECK.

---

## 흐름 RE보기

| 고민                                      | 연결되는 개념  |
| ----------------------------------------- | -------------- |
| 다시 렌더링해도 기억할 내부 값이 필요하다 | Ref            |
| 실제 입력창에 포커스를 주고 싶다          | DOM Ref        |
| 현재 화면을 외부 시스템과 맞춰야 한다     | Effect         |
| 연결이나 구독을 시작했다                  | Cleanup        |
| 기존 값으로 화면 데이터를 만들고 싶다     | 렌더링 중 계산 |
| 특정 클릭 때문에 작업해야 한다            | 이벤트 핸들러  |

이번 주도 탈출구까지 확인 완.  
스터디 출구는 아직 멀쩡히 열어두겠습니다.
아/무/래/도 다음 주에도 오셔야 하니까.🤘🏽

## 실습 기록📤

- [Week6 챌린지 실습 모아보기](../../../practice/yurim/week6/README.md)
- Ref/ DOM 조작/ Effect 동기화/ 불필요한 Effect의 첫 번째 공식 챌린지 총 4문제
- 전송 취소/ 영상 재생·정지/ 마운트 시 포커스/ Effect 없는 목록 계산 실습
