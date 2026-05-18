'use client';

import CatButton from "./cat-button";

export default function Home() {

  return (
    <div>
      <h1>Hello World</h1>
      <p>I am testing out hosting static sites on s3. This one was built with next.js</p>
      <div id="image-container">
        <img id='cat-pic' src="https://http.cat/404" height="500px" width="800px" />
      </div>

      <CatButton />
    </div>
  );
}
