//_________________________________MERGE SORT___________________________________
function mergeSort(arr){
    if(arr.length<=1){
        return arr;
    }

    let mid=Math.floor(arr.length/2);

    let left=mergeSort(arr.slice(0,mid));
    let right=mergeSort(arr.slice(mid));

    return merge(left,right);
}

function merge(left,right){
    let result=[];
    let i=0;
    let j=0;

    while(i<left.length && j<right.length){
        if(left[i]<right[j]){
            result.push(left[i]);
            i++;
        }else{
            result.push(right[j]);
            j++;
        }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}

console.log("Merge Sort:",mergeSort([5,3,8,4,2]))

//⏱️ Complexity

//👉 Time → O(n log n)
//👉 Space → O(n)





//________________________________________QUICK SORT_______________________________
function quickSort(arr){
    if(arr.length <=1){
        return arr;
    }

    let pivot=arr[arr.length-1];
    let left=[];
    let right=[];

    for(let i=0;i<arr.length-1;i++){
        if(arr[i]<pivot){
            left.push(arr[i]);
        }else{
            right.push(arr[i]);
        }
    }

    return [...quickSort(left),pivot,...quickSort(right)];
}

console.log("Quick Sort:",quickSort([5,3,8,4,2]))

//⏱️ Complexity

//👉 Average → O(n log n)
//👉 Worst → O(n²)




//_______________________________Sort descending(Quick Sort)___________________________________
function quickSortDesc(arr){
    if(arr.length<=1) return arr;

    let pivot=arr[arr.length-1];
    let left=[];
    let right=[];

    for(let i=0;i<arr.length-1;i++){
        if(arr[i]>pivot){
            left.push(arr[i]);
        }else{
            right.push(arr[i]);
        }
    }

    return [...quickSortDesc(left),pivot,...quickSortDesc(right)];
}

console.log(quickSortDesc([5,3,8,1]))





//____________________________Find kth smallest(usig sort)____________________________
function kthSmallest(arr,k){
    let sorted=mergeSort(arr);
    return sorted[k-1];
}
console.log(kthSmallest([7,2,5,3],2))