const timer = {
    seconds: 0,

    start() {
        setInterval(() => {
            this.seconds++;
            // I using this in 6 line to show that this seconds is the seconds from 2 line
            console.log(this.seconds);
        }, 1000)
    }
};

timer.start();