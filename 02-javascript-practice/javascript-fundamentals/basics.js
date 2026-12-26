
    let num=2;
    for(let i=1; i<=10;i++){
      document.write(num +"*" + i + "="+ (num*i)+"<br>");
    
    }

    let balls=["red","green","red","orange"];
    console.log(balls[0]);
    balls.push("blue");
    balls.pop();
    balls.unshift("grey");
    balls.shift();


    for(let i=0; i<balls.length;i++){
      console.log(balls[i]);
    }

    function multiplication(a,b){
      return a*b;
    }

    let product=multiplication(10,5);
    console.log(product);

    function iseven(num) {
      if(num%2==0){
        return true;
      }else{
        return false;
      }
    }

    console.log(iseven(6));

    function max(a,b,c){
      if(a>b && a>c){
        console.log("num1 is greater");
      }
      else if(b>a && b>c){
        console.log("num2 is greater");
      }
      else{
        console.log("num3 is greater");
      }
    }
    max(1,7,15);

