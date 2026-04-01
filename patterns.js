function pattern1() {
    for (let i = 0; i < 4; i++) {

        let row = "";

        for (let j = 0; j < 4; j++) {

            row += "* ";
        }

        console.log(row);
    }
}

function pattern2() {
    for (let i = 0; i < 5; i++) {

        let row = "";

        for (let j = 0; j <= i; j++) {

            row += "* ";

        }

        console.log(row);
    }
}

function pattern3(n) {
    for (let i = 1; i <= n; i++) {

        let row = "";

        for (let j = 1; j <= i; j++) {

            row += j;

        }

        console.log(row);
    }
}

function pattern4(n) {
    for (let i = 1; i <= n; i++) {

        let row = "";

        for (let j = 1; j <= i; j++) {

            row += i;

        }

        console.log(row);
    }
}

function pattern5(n) {

    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n - i; j++) {

            row += "* ";

        }
        console.log(row);
    }
}

function pattern6(n) {

    for (let i = 0; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {

            row += j;

        }
        console.log(row);
    }
}

function pattern7(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n - i - 1; j++) {

            row += " ";
        }
        for (let j = 0; j < 2 * i + 1; j++) {

            row += "*";
        }
        for (let j = 0; j < n - i - 1; j++) {

            row += " ";
        }
        console.log(row);
    }
}

function pattern8(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < i ; j++) {

            row += " ";
        }
        for (let j = 0; j < 2*n-(2 * i + 1); j++) {

            row += "*";

        }
        for (let j = 0; j < i ; j++) {

            row += " ";
        }
        console.log(row);
    }
}
pattern1();
pattern2();
pattern3(5);
pattern4(5);
pattern5(5);
pattern6(5);
pattern7(5);
pattern8(5);


