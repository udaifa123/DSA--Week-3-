//_______________________________BUBBLE SORT__________________________________
function bubbleSort(arr){
    let n=arr.length;

    for(let i=0;i<n;i++){
        for(let j=0;j<n-i-1;j++){
            if(arr[j]>arr[j+1]){

                let temp=arr[j]
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
        }
    }
    return arr;
}

console.log("Bubble Sort:",bubbleSort([5,3,8,4,2]))

//Time-O(n2)
//Space-O(1)




//____________________________________SELECTION SORT______________________________
function selectionSort(arr){
    let n=arr.length;

    for(let i=0;i<n;i++){
        let minIndex=i;

        for(let j=i+1;j<n;j++){
            if(arr[j]<arr[minIndex]){
                minIndex=j;
            }
        }

        let temp=arr[i];
        arr[i]=arr[minIndex];
        arr[minIndex]=temp;
    }

    return arr;
}
console.log("Selection Sort:",selectionSort([5,3,8,4,2]))

//⏱️ Complexity

//👉 Time → O(n²)
//👉 Space → O(1)




//______________________________INSERTION SORT____________________________________
function insertionSort(arr){
    let n=arr.length;

    for(let i=1;i<n;i++){
        let key=arr[i];
        let j=i-1;

        while(j>=0 && arr[j] >key){
            arr[j+1]=arr[j];
            j--;
        }

        arr[j+1]=key;
    }
    return arr;
}
console.log("Inserion Sort:",insertionSort([5,3,8,4,2]))


//⏱️ Complexity

//👉 Time → O(n²)
//👉 Space → O(1)





//__________________________BUbble sort_______________________________
function bubbleSort(arr){
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j]>arr[j+1]){
                let temp=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
        }
    }
    return arr;
}
console.log(bubbleSort([5,1,4,2,8]))





//_______________________Selection Sort_________________________________
function selectionSort(arr){
    for(let i=0;i<arr.length;i++){
        let minIndex=i;

        for(let j=i+1;j<arr.length;j++){
            if(arr[j]<arr[minIndex]){
                minIndex=j;
            }
        }

        let temp=arr[i];
        arr[i]=arr[minIndex];
        arr[minIndex]=temp;
    }

    return arr;
}

console.log(selectionSort([5,1,4,2,8]))




//____________________________Insertion Sort________________________________
function insertionSort(arr){
    for(let i=1;i<arr.length;i++){
        let key=arr[i];
        let j=i-1;

        while(j>=0 && arr[j] > key){
            arr[j+1]=arr[j];
            j--;
        }

        arr[j+1]=key;
    }
    return arr;
}
console.log(insertionSort([5,1,4,2,8]))





//_______________________________Sort Array Descending__________________________
function sortDesc(arr){
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j]<arr[j+1]){
                [arr[j],arr[j+1]] = [arr[j+1],arr[j]];
            }
        }
    }
    return arr; 
}
console.log(sortDesc([1,2,3,4]))




//_____________________________Find Largest After Sorting_______________________
function findLargest(arr){
    let sorted=bubbleSort(arr);
    return sorted[sorted.length-1];
}

console.log(findLargest([5,3,9,1]))




//_________________________________Check Already Sorted_________________________
function isSorted(arr){
    for(let i=0;i<arr.length-1;i++){
        if(arr[i] >arr[i+1]){
            return false;
        }
    }
    return true;
}
console.log(isSorted([1,2,3,4]))




//________________________________Count Swaps in Bubble sort_____________________________
function countSwaps(arr){
    let swaps=0;

    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j]>arr[j+1]){
                [arr[j],arr[j+1]] = [arr[j+1],arr[j]];
                swaps++;
            }
        }
    }
    return swaps;
}
console.log("Swaps:",countSwaps([5,1,4]))