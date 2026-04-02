let arr = [1,8,6,2,5,4,8,3,7];
var i = 0, j = arr.length-1;
while (i < j) {
    if (arr[i]<arr[j]) {
        i++;
    }
    else if (arr[i] > arr[j]) {
        j--;
    }
     area =Math.min(arr[i], arr[j]) * (j - i);
}

document.getElementById("array").innerHTML = output;