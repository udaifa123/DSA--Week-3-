//_____________________________First Occurrence_______________________________
function firstOccurrence(arr,target){
    let left=0, right=arr.length-1;
    let ans=-1;

    while(left<=right){
        let mid=Math.floor((left+right) /2);

        if(arr[mid]===target){
            ans=mid;
            right=mid-1;
        }else if(arr[mid] < target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }

    return ans;
}
console.log(firstOccurrence([1,2,2,2,3],2))





//____________________________Last Occurrence___________________________________
function lastOccurrence(arr,target){
    let left=0,right=arr.length-1;
    let ans=-1;

    while(left<=right){
        let mid=Math.floor((left+right)/2);

        if(arr[mid]===target){
            ans=mid;
            left=mid+1;
        }else if(arr[mid]<target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }
    return ans;
}
console.log(lastOccurrence([1,2,2,2,3],2))





//____________________________Lower bound__________________________________
function lowerBound(arr,target){
    let left=0,right=arr.length-1;
    let ans=arr.length;

    while(left<=right){
        let mid=Math.floor((left+right) /2);

        if(arr[mid]>=target){
            ans=mid;
            right=mid-1;
        }else{
            left=mid+1;
        }
    }
    return ans;
}
console.log(lowerBound([1,2,4,6],3))






//________________________Upper bound____________________________________
function upperBound(arr,target){
    let left=0,right=arr.length-1;
    let ans=arr.length;

    while(left<=right){
        let mid=Math.floor((left+right) /2);

        if(arr[mid]>target){
            ans=mid;
            right=mid-1;
        }else{
            left=mid+1;
        }
    }
    return ans;
}
console.log(upperBound([1,2,4,6],4))




//______________________Search insert position________________________
function searchInsert(arr,target){
    let left=0,right=arr.length-1;

    while(left<=right){
        let mid=Math.floor((left+right) /2);

        if(arr[mid]===target){
            return mid;
        }else if(arr[mid]<target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }
    return left;
}
console.log(searchInsert([1,3,5,6],4))





//__________________________Peak element(basic)_______________________________
function findPeak(arr){
    let left=0, right=arr.length-1;

    while(left<right){
        let mid=Math.floor((left+right) /2);

        if(arr[mid]<arr[mid+1]){
            left=mid+1;
        }else{
            right=mid;
        }
    }
    return left;
}
console.log(findPeak([1,2,3,1]))

