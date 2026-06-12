//console.log("Hello Jai Venkatesh");
//var a=10
//var b=123.456
//var c="Venkatesh"
//var d=false

// var a=10
// var b="123"
// if(a==b)
// {
//     console.log("Jai Venkatesh");
// }
// else
// {
//     console.log("Shalem Raja");
// }
// for(var i = 1; i < 10; i++)
// {
//     console.log(i);
// }
var year = 3;
var count=0;
for(var i = 1; i <= year; i++)
{
    
    if(year % i == 0)
    {
        count++;
    }
}
if(count == 2)
{
    console.log("Prime Number");
}
else
{
    console.log("Not a Prime");
}