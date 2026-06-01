 const num= Math.ceil(Math.random()* 10);
        console.log(num);
        const gnum=prompt("guess the number between 1 and 10");
        if(gnum==num){
            console.log("matched!")
        }
        else{
            console.log("not matched , try again");
        }