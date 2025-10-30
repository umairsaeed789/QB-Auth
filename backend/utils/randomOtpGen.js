
const randomOtpGen = ()=>{
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// function randomOtpGen() {
//   return Math.floor(100000 + Math.random() * 900000).toString();
// }

export default randomOtpGen;
