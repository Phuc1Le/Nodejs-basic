import url from 'url';

const urlString = "https://www.google.com/search?q=hello+world";

// URL object
const urlObj = new URL(urlString);
console.log(urlObj)
console.log(urlObj.pathname)

// format()
console.log(url.format(urlObj))

// import.meta.url - file url
console.log(import.meta.url)

// fileURLToPath()
console.log(url.fileURLToPath(import.meta.url))

const paramObject = new URLSearchParams(urlObj.search)
// console.log(paramObject)
console.log(paramObject.get('q'))
paramObject.append('limit', '5')
console.log(paramObject)
paramObject.delete('limit')