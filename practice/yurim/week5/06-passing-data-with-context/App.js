import { useContext, useState } from "react";
import { ImageSizeContext } from "./Context.js";

const places = [
  {
    id: 0,
    name: "무지개 마을",
    description: "스터디 끝나면 산책하고 싶은 곳",
    imageUrl: "https://react.dev/images/docs/scientists/5qwVYb1.jpeg",
  },
  {
    id: 1,
    name: "금속 꽃 조각상",
    description: "공식문서에서 자주 마주친 익숙한 그 꽃",
    imageUrl: "https://react.dev/images/docs/scientists/ZF6s192.jpg",
  },
];

export default function App() {
  const [isLarge, setIsLarge] = useState(false);
  const imageSize = isLarge ? 150 : 100;

  return (
    <section>
      <h1>Real:ly TODAY 풍경</h1>

      <label>
        <input
          type="checkbox"
          checked={isLarge}
          onChange={(event) => setIsLarge(event.target.checked)}
        />
        사진 확대
      </label>

      <ImageSizeContext.Provider value={imageSize}>
        <List />
      </ImageSizeContext.Provider>
    </section>
  );
}

function List() {
  return (
    <ul>
      {places.map((place) => (
        <li key={place.id}>
          <Place place={place} />
        </li>
      ))}
    </ul>
  );
}

function Place({ place }) {
  return (
    <>
      <PlaceImage place={place} />
      <p>
        <strong>{place.name}</strong> — {place.description}
      </p>
    </>
  );
}

function PlaceImage({ place }) {
  const imageSize = useContext(ImageSizeContext);

  return (
    <img
      src={place.imageUrl}
      alt={place.name}
      width={imageSize}
      height={imageSize}
      style={{ objectFit: "cover" }}
    />
  );
}
