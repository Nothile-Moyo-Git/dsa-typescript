/**
 * Name: Quick Sort
 * 
 * Description: Another way to sort algorithms, find the smallest number in an array
 * 
 * Date created: 20/10/2026
 */

// =======================================================================================================================
// Quick sort
//
// Works by choosing a random value (pivot), and then moving all smaller values left
// All larger values are moved right, at the ends / beginning of the arrays
//
// It does this by executing the pivot function, which takes a value, and compares all values on the right hand side of it
// The ones that are smaller are placed next to the pivot value, and are swapped with the value at that position
// 
// So for example, we start with the first value, the fourth value is smaller than it, so we swap it with the first
// Then the fifth is smaller than it, so we swap it with the second
//
// After this, we leapfrog, where we place our pivot value on the right hand side with the final value in that group
//
// From here, we split the array, and pass that through, with a node structure decending down
//
// =======================================================================================================================

// The type that accompanies every type we may use
type SortableItem = string | number | { name: string, age: number };

// Typing for the comparison function
type Comparitor = <T extends SortableItem>(a : T, b: T) => number;

// Typing for our pivot function, you can find a description of the function later
type PivotInterface = <T extends SortableItem>(values: T[], comparator: Comparitor, start: number, end: number) => number

// Type to merge two sorted arrays together
type QuickSortInterface = <T extends SortableItem>(values : T[], comparator: Comparitor, start: number, end: number) => T[];

// Default compare values
const compareValues: Comparitor = <T extends SortableItem>(a: T, b: T) => {

    // Check the types of the values that we pass through
    // This allows us to access properties from our variables
    const areNumbers = typeof(a) === 'number' && typeof(b) === 'number';
    const areStrings = typeof(a) === 'string' && typeof(b) === 'string';
    const areObjects = typeof(a) === 'object' && typeof(b) === 'object';

    // Check types and return based on this
    if (areNumbers) {
        return a - b;

    }

    if (areStrings) {
        return a.length - b.length;
    }
 
    if (areObjects) {
        return a.age - b.age;
    }

    return 0;
};

const numbers: number[] = [11, 40, 40, 50, 43, 10, 30, 42, 20, 6, 19, 32, 20, 41, 23, 27];
const numbersShort: number[] = [20, 42, 30, 6, 10];
const numbersTiny: number[] = [20, 30, 6];

const leapfrog = <T extends SortableItem>(values: T[], swapIndex: number, start: number) => {

    // Get the swapIndex value, the start value, and swap them
    // The start value is the initial one, so this should work
    const first = values[start];
    const second = values[swapIndex];

    if (first !== undefined && second !== undefined) {
        values[start] = second;
        values[swapIndex] = first;
    }

    return values;
};

// =======================================================================================================================
// Pivot
//
// Takes the array which needs to be sorted, and iterates through a range passed as parameters
// The parameters track the current chunk of the array to work through
// 
// It iterates through, and moves the smaller values to the left
// It returns the index to perform the leapfrog later on
//
// =======================================================================================================================
const Pivot: PivotInterface = <T extends SortableItem>(values: T[], comparator?: Comparitor, start: number = 0, end: number = values.length - 1) => {
    
    // So, we create a temp value here to create new pointers
    // This is because moving a value also changes the assigned pointer
    // This means that if you move a value into the position of another value, you get duplicates
    // So we create a temp value here we deallocate later.
    const temp = [...values];
    const chosen = values[start];

    console.log("Values: ", values);
    
    // We increment here 
    let swapIndex = start + 1;

    // Iterate through the values in our array
    for (let i = start; i <= end; i++) {

        // We're getting the current value and the value we're going to swap
        const first = values[swapIndex];
        const currentValue = values[i];

        // Do the swap here for the pivot
        if (first !== undefined && currentValue !== undefined && chosen !== undefined) {

            let result = 0;

            // Compare the values, if chosen is larger (greater than 1), 
            if (comparator) {
                result = comparator(chosen, currentValue);
            } else {

                // I'll use my default function here that covers it to cover the types
                result = compareValues(chosen, currentValue);
            }

            if (result > 0) {
                temp[swapIndex] = currentValue;
                temp[i] = first;

                // Increment swap index since we'll pivot the upcoming value
                swapIndex++
            }
        }
    } 

    console.log("Updated values: ", temp);

    // Update the original array because we have the set values now
    values = temp;

    // Take the value away so we get the proper index for leapfrogging
    // So we're going to decrement here
    const returnIndex = swapIndex - 1;

    // We'll perform a leap frog here whilst returning the swap index.
    // I think that this is part of pivot
    const leaped = leapfrog(values, returnIndex, start);

    console.log("Leapfrogged values: ", leaped);
    console.log("\n");

    return returnIndex;
};

const PivotMutator: QuickSortInterface = <T extends SortableItem>(values: T[], comparator: Comparitor, start: number = 0, end: number = values.length - 1) => {
    
   // So, we create a temp value here to create new pointers
    // This is because moving a value also changes the assigned pointer
    // This means that if you move a value into the position of another value, you get duplicates
    // So we create a temp value here we deallocate later.
    const chosen = values[start];

    console.log("Values: ", values);
    
    // We increment here 
    let swapIndex = start + 1;

    // Iterate through the values in our array
    for (let i = start; i <= end; i++) {

        // We're getting the current value and the value we're going to swap
        const first = values[swapIndex];
        const currentValue = values[i];

        // Do the swap here for the pivot
        if (first !== undefined && currentValue !== undefined && chosen !== undefined) {

            let result = 0;

            // Compare the values, if chosen is larger (greater than 1), 
            if (comparator) {
                result = comparator(chosen, currentValue);
            } else {

                // I'll use my default function here that covers it to cover the types
                result = compareValues(chosen, currentValue);
            }

            if (result > 0) {
                values[swapIndex] = currentValue;
                values[i] = first;

                // Increment swap index since we'll pivot the upcoming value
                swapIndex++
            }
        }
    } 

    console.log("Updated values: ", values);

    // Take the value away so we get the proper index for leapfrogging
    // So we're going to decrement here
    const returnIndex = swapIndex - 1;

    // We'll perform a leap frog here whilst returning the swap index.
    // I think that this is part of pivot
    const leaped = leapfrog(values, returnIndex, start);

    console.log("Leapfrogged values: ", leaped);
    console.log("\n");

    return returnIndex;
};

const QuickSort: QuickSortInterface = <T extends SortableItem>(values: T[], comparator: Comparitor, start: number = 0, end: number = values.length - 1) => {

    console.log("Start: ", start);
    console.log("End: ", end);
    console.log("End - start", end - start);
    console.log("\n");

    // No point in pivoting when the value is one
    if (end - start <= 0) {
        console.log(">".repeat(50));
        console.log("\n");
        return values;
    }

    // For learning Pick the number 11 as the initial pivot
    const chosen = values[start];
    let swapIndex = start;
    let outcome: T[] = [];

    // Swap the values in the array
    const swap = (values: T[], swapIndex: number, currentIndex: number) => {
        const temp = [...values];
        const first = values[swapIndex];
        const second = values[currentIndex];

        console.log("Temp: ", temp);
        console.log("First: ", first);
        console.log("Second: ", second);
        console.log("SwapIndex: ", swapIndex);
        console.log("CurrentIndex: ", currentIndex);

        if (first !== undefined && second !== undefined) {
            temp[swapIndex] = second;
            temp[currentIndex] = first;
        }

        return temp;
    };

    const leapfrog = (values: T[], swapIndex: number) => {

        // Get the swapIndex value, the start value, and swap them
        // The start value is the initial one, so this should work
        const temp = [...values];
        const first = values[start];
        const second = values[swapIndex];

        if (first !== undefined && second !== undefined) {
            temp[start] = second;
            temp[swapIndex] = first;
        }

        return temp;
    };

    console.log("Values: ", values);
    console.log("Starting iterations: ");
    console.log("\n");

    for (let i = start; i <= end; i++) {
        const value = values[i];
        console.log("Index: ", i);
        console.log("Current Value: ", value);
        console.log("Chosen: ", chosen);

        if (value !== undefined && chosen !== undefined) {
            if (chosen > value) {
                console.log("Swapping:");
                swapIndex++;
                outcome = swap(values, swapIndex, i);
                values = outcome;
                console.log("Outcome: ", outcome);
            }
        }

        console.log("-".repeat(50));
    }

    // Move the pivot value into its position through a swap
    console.log("Pre swap: ", values);
    const pivotedValues = leapfrog(values, swapIndex);
    console.log("Leapfrog: ", pivotedValues);

    console.log("\n");
    console.log("=".repeat(50));
    console.log("\n");


    // Pivot left side
    // Pivot right hand side with a max size of 3 for now for testing

    let leftSideValues: T[] = [];
    let rightSideValues: T[] = [];

    console.log("Split left: ");

    const leftSplit = QuickSort(pivotedValues, comparator, start, swapIndex - 1);
    if (leftSplit !== undefined) {
        leftSideValues = leftSplit;
    }

    // If we updated our array on the left hand side, then we pass it through to the right
    // That's because we return an updated array of split values
    const leftPivot = leftSplit ?? pivotedValues;

    console.log("Split right: ");
    const rightSplit = QuickSort(leftPivot, comparator, swapIndex + 1, end);

    if (rightSplit !== undefined) {
        rightSideValues = rightSplit;
    }
    
    console.log("Start: ", start);
    console.log("End: ", end);
    console.log("Values: ", values);
    console.log("Left values: ", leftSideValues);
    console.log("Right values: ", rightSideValues);
    // console.log("Returned: ", returned);

    // We'll need to call pivot for the other two halves of the array
    let returnValue: T[] = pivotedValues;

    // Since we do the right split last, return that for the final one, or default to the original
    // leapfrogged value
    if (leftSideValues && leftSideValues.length > 0) {

        // Since we split on the left side, we return that first
        returnValue = [...leftSideValues];
    }

    // If we have values on the right, then we return that instead
    if (rightSideValues && rightSideValues.length > 0) {

        // Since we split on the right hand side, we return that second
        returnValue = [...rightSideValues];
    }

    console.log("Return value: ", returnValue);

    return returnValue;
};

// console.log("Pivot: [11, 40, 40, 50, 43, 10, 30, 42, 20, 6, 19, 32, 20, 41, 23, 27]", pivot(numbers));
console.log("Pivot on smaller array [20, 42, 30, 10, 6]: ", QuickSort(numbersShort, compareValues, 0, numbersShort.length));

// Handling the split when there are only two numbers
/* console.log("Pivot and swap on an updated array [6, 10, 20, 42, 30]: ", 
    pivot([6, 10, 20, 42, 30], 3, 4, 1)
); */

const arr1 = [5, 4, 9, 10, 2, 20, 8, 7, 3];
const arr2 = [8, 4, 2, 5, 0, 10, 11, 12, 13, 16];