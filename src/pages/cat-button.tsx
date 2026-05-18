'use client';

export default function CatButton () {
    function getCat() {
        console.log('called getCat');

        const responseCodes = ['200', '201', '202', '203', '300', '301', '302', '400', '401', '402', '403']
        const index = Math.floor(Math.random() * 11);
        const src = `https://http.cat/${responseCodes[index]}`
        const newImage = document.createElement('img');
        newImage.setAttribute('src', src)
        newImage.setAttribute('id', 'cat-pic')
        newImage.setAttribute('height', '500px')
        newImage.setAttribute('width', '800px')
        const oldImage = document.getElementById('cat-pic')
        const imageContainer = document.getElementById('image-container')
        if (imageContainer) {
            oldImage && imageContainer.removeChild(oldImage)
            imageContainer.appendChild(newImage);
        }
        // cors error, will need to be on same domain
        // fetch('https://http.cat/504').then(data => console.log(data))
    }

    return (<div><button onClick={getCat}>Get Cat</button></div>)
}
