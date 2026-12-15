import { useState } from 'react';

export default function Picture() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className={
        isActive ? 'background' : 'background background--active'
      }
      onClick={() => setIsActive(false)}
    >
      <img
        className={
          isActive ? 'picture picture--active' : 'picture'
        }
        onClick={(e) => {
          e.stopPropagation();
          // 저번주에 했던 부모한테 이벤트 안 주는 스탑쁘로빠게이션!
          setIsActive(true);
        }}
        alt="GitHub 프로필 사진"
        src="https://github.com/KimJongHyun2.png"
      />
    </div>
  );
}