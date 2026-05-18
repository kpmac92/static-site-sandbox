This app is meant to be served as a static site. Run `npm run build` then navigate to the index in the out folder. 

`index-old.html` is the first pass at this. It is good old fashioned hand-written html.

The click handler wasn't being added to the button in `cat-button.tsx` until I added these lines to the next.config file: 
```  basePath: '',
  assetPrefix: './', 
  ```
Apparently this fixes something about the imports in the output files. Unfortunately it was Claude that saved me when google, reddit, stack overflow, etc all failed.