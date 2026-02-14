/*let userName=document.getElementById("username").value;--> value ethuku kudukurom na antha input box kulla irruka values aa edukum athukaaga tha .value nu kudukurom
let email=document.getElementById("email").value.trim();---> trim() ethukaga na input box la front and back la irruka empty space aa remove paana help pannum
let password=document.getElementById("password").value
let conformpassword=document.getElementById("conformpassword").value
console.log(userName,email,password,conformpassword)*/


document.getElementById("form-validate").addEventListener('submit',function(event)/*event na oru parameter
athu "name is required" nu vanthutu udanee maraiyuratha handle panna*/
{
    console.log(event);/*event la enna irruku nu check panna*/
    event.preventDefault();
    /*preventdefault kudula na enna tha namba data vangitu atha submit pannalum athu 
    poidum antha data pogama irruku tha kudukurom preventdefault kudutha values sumit pannum pothu page reload aagathu athunaala values pogathu
    *//*preventdefault() function use panna maraiyathu apdiyee irrukum span la 
    kudutha sentence laam*/


    let userName=document.getElementById("username").value.trim()
let email=document.getElementById("email").value.trim()
let password=document.getElementById("password").value.trim()
let conformpassword=document.getElementById("conformpassword").value.trim()

let isValid=true;/*enga la error varumo anga la isvalid false aagum*/

/*username=Hemapriyaa sakthivelmurugan*/
/*^$----->compulsory illa and AND operator maathiri work pannum*/
let uNamePattern=/^[A-Za-z]+ [A-Za-z]$/;
if(userName==="")
{
    document.getElementById("uName-error").innerText="*Name is required"
    isValid=false;
}
else if(!uNamePattern.test(userName))/*test ethachum oru string anta pattern kuda match aagutha nu check pannum*/
{
    document.getElementById("uName-error").innerText="*Enter your full name"
    isValid=false
}
else if(uNamePattern.test(userName))/*ippo email enter pannathuku aprom um enter full name varum even full name kuduthu irrunthaalm so atha handle panna 
help pannum*/
{
     document.getElementById("uName-error").innerText=""
     isValid=true
}
/*email*/

/*abc@gmai.com*/
let emailPattern=/^[a-z0-9]+@+[a-z]{4,}\.[a-z]{2,}$//*{} curly bracket la yen kuduthu irrrukanga na minimum 2 comma athuku mela nu artham*/
if(email==="")
{
    document.getElementById("mail-error").innerText="*email is required"
    isValid=false
}
else if(!emailPattern.test(email))
{
    document.getElementById("mail-error").innerText="*Enter correct email"
    isValid=false
}
else if(emailPattern.test(email))
{
    document.getElementById("mail-error").innerText=""
    isValid=true
}

/*password*/

if(password==="")
{
    document.getElementById("password-error").innerText="*password is required";
    isValid=false;
}
else if(password.length < 3 || password.length > 10)
{
    document.getElementById("password-error").innerText="Enter password between 3 to 10 characters";
    isValid=false;
}
else
{
    document.getElementById("password-error").innerText="";
    isValid=true
}


/*conform password*/

if(conformpassword==="")
{
   document.getElementById("cpassword-error").innerText="*Conform password is required";
   isValid=false
}
else if(password!==conformpassword)
{
    document.getElementById("cpassword-error").innerText="*incorrect password";
    isValid=false
}
else 
{
    document.getElementById("cpassword-error").innerText="";
    isValid=true
}
if(isValid)
{
    alert(`hi ${userName}, Welcome to our website`);
}

})
