let userName:string = 'puli';
 let age:number = 21;
  let isActive:boolean = true;
   let empty:null = null; 
   let notAssignment:undefined = undefined;

   let fruits:string[]=['apple','orange','cherry','grapes'];
   

   let ages:number[]=[20,40,30];

   let person:[string,number,boolean] = ['puli',21,true];

   let value:any = 'hey';
   
  // value = 1;
  // value= null;
   value.toUpperCase();

   let  book:unknown = 'hoo';

   //book=1;
  // book=false;

  if( typeof book =='string'){

    book.toUpperCase();

  }


   









   
   console.log(userName);
    console.log(age); 
    
    console.log(isActive);
     console.log(empty);
      console.log(notAssignment);
      console.log(fruits);
      console.log(ages);
      console.log(person);