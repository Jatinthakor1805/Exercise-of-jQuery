$(document).ready(function () {
   // your jQuery code here
   console.log("We are using jQuery");
   // $('selector').action()
   //  $('p').click(); //click on p 
   $('p').click(function () {
      console.log('you clicked on p', this);
      //  $(this).hide();
   })

   $('p').dblclick(function () {
      console.log('you double clicked on p', this);
      // $(this).hide();
   })

   $('p').mouseenter(function () {
      console.log('you entered: ', this);
      // $(this).hide();
   })

   $('p').hover(function () {
      console.log('you hovered on: ', this);
      // $(this).hide();
   },
      function () {
         console.log('Thanks for coming')
      })

   //   there are three main types of selectors in jQuery
   // 1. element selector
   // 2. id selector
   // 3. class selector

   //1. Element selector - This is an example of element selector which clicks on all P
   //$('p').click();

   //2. Id selector - This is an example of element selector
   //$('#second').click();

   //3. class selector - This is an example of element selector
   //$('.odd').click();

   //other selectors
   //$('*').click() // clicks on all the element
   //$('p.odd').click() // clicks on all the element
   //$('p:first').click()

   // demoing the on method 
/*   $('p').on(
      {
         click: function () {
            console.log('thanks for clicking', this);
         },
         mouseleave: function () {
            console.log("mouseleave");
         }
     }) */ 


   /*      $('#JP').hide(1000, function(){
            console.log("hidden");
         })

          $('#JP').show(1000, function(){
            console.log("show");
         })
 */
     //    $('#btn').click(function(){
       //     $('#JP').toggle(1000);
         //})

         // fadeIn()
         // fadeOut()
         // fadeToggle()
         // fadeTo()
          
         $('#btn').click(function(){
            $('#JP').fadeOut(1000);
         })

     
  /*  $('#btn').click(function(){
            $('#JP').fadeToggle(1000);
         })
*/

  /*       $('#btn').click(function(){
            $('#JP').fadeTo(1000);
         })
*/

 //$('#JP').slideUp(1000, function(){
  // console.log('Done');
//} )
 
//$('#JP').slideDown(1000)
//$('#JP').slideToggle(1000)


// Animate funciton in Jquery 
/*
$('#JP').animate({
   opacity:0.3,
   height: '150px',
   width:'350px'
},"2000")
*/

// $('#JP').animate({opacity:0.3},4000);
// $('#JP').animate({opacity:0.9},4000);
// $('#JP').animate({width:'350px'},4000);


})




