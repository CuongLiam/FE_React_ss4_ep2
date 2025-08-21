let arr : string[] = ["Nguyen Van A", "Nguyen Van B", "Nguyen Van C"];

// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

arr.forEach((val) =>{
    console.log(val);
})

let grade : number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];

const avg = (grade : number[]) =>{
    let total = 0;
    for (let i = 0; i < grade.length; i++) {
        total += grade[i];
    }
    return total / grade.length;
}

console.log(avg(grade));
