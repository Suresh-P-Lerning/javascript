/**
 * Multiple condition
 */

const hasCar= true;
const bcs=false; 
const salary= 25000;

// if(hasCar==true && bcs==true){
//     console.log('tumi korte parba')
// }else{
//     console.log('tumi biya korte parbana')
// }
// if(hasCar==true || bcs==true){
//     console.log('tumi korte parba')
// }else{
//     console.log('tumi biya korte parbana')
// }

// if((hasCar==true || bcs==true)&&salary>20000){
//     console.log('tumi korte parba')
// }else{
//     console.log('tumi biya korte parbana')
// }
if((hasCar==true && bcs==true)||salary>20000){
    console.log('tumi korte parba')
}else{
    console.log('tumi biya korte parbana')
}