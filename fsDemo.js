//import fs from 'fs';
import fs from 'fs/promises'
// readfile() -> callback
// fs.readFile('./test.txt', 'utf8', (err, data) => {
//     if(err) throw err;
//     console.log(data);
// }); 

// // readFileSync - Synchronous
// const data = fs.readFileSync('./test.txt', 'utf8');
// console.log(data)

// readFile() -> promise .then()
// fs.readFile('./test.txt', 'utf8')
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err))
  
// readFile() -> async await
const readFile = async () => {
    try{
        const data = await fs.readFile('./test.txt', 'utf8');
        console.log(data);
    }
    catch(err){
        console.log(err);
    }
}

// writefile
const writefile = async () => {
    try{
        await fs.writeFile('./test.txt', 'Hello, I am writing to this file')
        console.log('File written to ... ')
    }
    catch(err){
        console.log(err);
    }
}
// appendfile
const appendfile = async () => {
    try{
        await fs.appendFile('./test.txt', '\nThis is appended text')
        console.log('File appended to ...')
    }
    catch(err){
        console.log(err)
    }
}
writefile();
appendfile();
readFile();