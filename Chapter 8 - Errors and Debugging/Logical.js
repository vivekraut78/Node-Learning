const Logical=()=>
{
    let num=5;
    if(num=10)
    {
        console.log(num);
    }
    else
    {
        console.log("Number is not 10");
    }

    //Prints undefined error
    let arr=[1,2,3,4,5];
    for(let i=0;i<=arr.length;i++)
    {
        console.log(arr[i]);
    }

    //Expected number 15 but prints 105
    let number=10;
    console.log(number+'5');

}
module.exports=Logical;