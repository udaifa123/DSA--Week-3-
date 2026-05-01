//________________________________Search in rotated sorted array_________________________________
function searchRotated(arr,target){
    let left=0;
    let right=arr.length-1;

    while(left<=right){
        let mid=Math.floor((left+right) /2);

        if(arr[mid]===target){
            return mid;
        }

        if(arr[left]<=arr[mid]){
            if(target>=arr[left] && target <arr[mid]){
                right=mid-1;
            }else{
                left=mid+1;
            }
        }

        else{
            if(target>arr[mid] && target <=arr[right]){
                left=mid+1;
            }else{
                right=mid-1;
            }
        }
    }
    return -1;
}

console.log(searchRotated([4,5,6,7,0,1,2],0))

//⏱️ Complexity

//👉 Time → O(log n)
//👉 Space → O(1)




//___________________________Find pivot(rotation point)_______________________
function findPivot(arr){
    let left=0,right=arr.length-1;

    while(left<right){
        let mid=Math.floor((left+right)/2);

        if(arr[mid]>arr[right]){
            left=mid+1;
        }else{
            right=mid;
        }
    }
    return left;
}
console.log(findPivot([4,5,6,1,2,3]))





//______________________Search API logic__________________________
function paginate(arr,page,limit){
    let start=(page-1)*limit;
    let end=start+limit;

    return arr.slice(start,end);
}
console.log(paginate([1,2,3,4,5,6,7,8],2,3))





//__________________________Search API(Simple)________________________________
function searchAPI(arr,query){
    return arr.filter(item=>item.includes(query));
}
console.log(searchAPI(["apple","banana","mango"],"an"))





//__________________________Count rotations_________________________
function countRotations(arr){
    return findPivot(arr)
}
console.log(countRotations([4,5,6,1,2,3]))