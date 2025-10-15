import { error } from 'console';
import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

function greetHandler(name){
    console.log("Hello "+name)
}

function goodbyeHandler(name){
    console.log("goodbye "+name)
}

// Register event listener
myEmitter.on('greet', greetHandler)
myEmitter.on('goodbye', goodbyeHandler)

// Emit events
myEmitter.emit('greet', 'John');
myEmitter.emit('goodbye', 'John');

// error handling
myEmitter.on('error', (err)=>{
    console.log("Error:", err)
})
myEmitter.emit('error', new Error("Oops"))