//_______________________________________Linear Search____________________________________
function linearSearch(arr,target){
    for(let i=0;i<arr.length;i++){
        if(arr[i]===target){
            return i;
        }
    }
    return-1;
}
console.log("Linear:",linearSearch([5,3,8,4,2],4))

//⏱️ Complexity

//👉 Time → O(n)
//👉 Space → O(1)





//______________________________Binary Search________________________________
function binarySearch(arr,target){
    let left=0;
    let right=arr.length-1;

    while(left<=right){
        let mid=Math.floor((left+right) /2);

        if(arr[mid]===target){
            return mid;
        }else if(arr[mid]<target){
            left=mid+1;
        }else{
            right=mid+1;
        }
    }

    return -1;
}
console.log("Binary:",binarySearch([1,2,3,4,5],4))

//⏱️ Complexity

//👉 Time → O(log n)
//👉 Space → O(1)





//_____________________________Recursive Binary Search___________________________________
function binarySearchRec(arr,target,left,right){
    if(left>right) return -1;

    let mid=Math.floor((left+right) /2);

    if(arr[mid]===target) return mid;

    if(arr[mid]<target){
        return binarySearch(arr,target,mid+1,right);
    }else{
        return binarySearchRec(arr,target,left,mid-1);
    }
}

console.log("Binary Rec:",binarySearch([1,2,3,4,5],3,0,4))





//_________________________Search in string array__________________________________
function searchString(arr,target){
    return binarySearch(arr,target);
}

console.log(searchString(["apple","banana","mango"],"banana"))






//__________________________________Check element exists________________________________
function exists(arr,target){
    return binarySearch(arr,target) !==-1;
}
console.log(exists([1,2,3,4],5))





//__________________________find first occurance_____________________________
function firstOccurrence(arr,target){
    let left=0,right=arr.length-1;
    let result=-1;

    while(left<right){
        let mid=Math.floor((left+right)/2);

        if(arr[mid]===target){
            result=mid;
            right=mid-1;
        }else if(arr[mid]<target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }
    return result;
}
console.log(firstOccurrence([1,2,2,2,3],2))