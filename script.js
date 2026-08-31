/**************************************************************
 *                                                            *
 *      ███████╗ ██████╗ ██╗   ██╗███╗   ██╗██████╗           *
 *      ██╔════╝██╔═══██╗██║   ██║████╗  ██║██╔══██╗          *
 *      █████╗  ██║   ██║██║   ██║██╔██╗ ██║██║  ██║          *
 *      ██╔══╝  ██║   ██║██║   ██║██║╚██╗██║██║  ██║          *
 *      ██║     ╚██████╔╝╚██████╔╝██║ ╚████║██████╔╝          *
 *      ╚═╝      ╚═════╝  ╚═════╝ ╚═╝  ╚═══╝╚═════╝           *
 *                                                            *
 *      ███████╗ ██████╗ ██████╗  ██████╗ ███████╗            *
 *      ██╔════╝██╔═══██╗██╔══██╗██╔════╝ ██╔════╝            *
 *      █████╗  ██║   ██║██████╔╝██║  ███╗█████╗              *
 *      ██╔══╝  ██║   ██║██╔══██╗██║   ██║██╔══╝              *
 *      ██║     ╚██████╔╝██║  ██║╚██████╔╝███████╗            *
 *      ╚═╝      ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝            *
 *                                                            *
 *            vanilla js · strings · arrays · math            *
 *                                                            *
 **************************************************************/


/* ============================================================
 *   ____  _        _
 *  / ___|| |_ _ __(_)_ __   __ _
 *  \___ \| __| '__| | '_ \ / _` |
 *   ___) | |_| |  | | | | | (_| |
 *  |____/ \__|_|  |_|_| |_|\__, |
 *                          |___/
 *           m a n i p u l a t i o n s
 * ============================================================ */

//String manupilations


function reverse_string(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}


function char_count(str) {


    let i = 0;
    for (; i <= str.length; i++) {
    }
    return i;
}


function first_letter_cap(str) {
    var result = " ";
    for (let i = 0; i < str.length; i++) {
        let current = str[i];
        let prev = str[i - 1];
        if (i === 0 || prev === " ") {
            result += current.toUpperCase()
        }
        else {
            result += current;
        }


    }
    return result;
}


/* ============================================================
 *      _                    
 *     / \   _ __ _ __ __ _ _   _
 *    / _ \ | '__| '__/ _` | | | |
 *   / ___ \| |  | | | (_| | |_| |
 *  /_/   \_\_|  |_|  \__,_|\__, |
 *                          |___/
 *                    f u n c t i o n s
 * ============================================================ */

//Array functions


function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}


//Minimum and maximum


function findMax(array) {
    let max = array[0];
    for (let i = 1; i < array.length; i++) {
        if (max < array[i]) {
            max = array[i];
        }
    }
    return max;
}


function findMin(array) {
    let min = array[0];
    for (let i = 1; i < array.length; i++) {
        if (min > array[i]) {
            min = array[i];
        }
    }
    return min;
}


/* ============================================================
 *   __  __       _   _
 *  |  \/  | __ _| |_| |__
 *  | |\/| |/ _` | __| '_ \
 *  | |  | | (_| | |_| | | |
 *  |_|  |_|\__,_|\__|_| |_|
 *
 *           f u n c t i o n s
 * ============================================================ */

//Mathematical function


function isPrime(n) {
    if (n <= 1) {
        return false;
    }
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}


// Factorial 


function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
