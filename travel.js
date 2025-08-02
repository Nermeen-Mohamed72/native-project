let searchBtn = document.querySelector("#search-btn");
/*use queryselctor بدل get elment id لان ده بيطلب اي دي بس انما التاني بيطلب اي دي او كلاس */
/* id(#)
class(.)
كده عملت كاتش */ 
let searchForm = document.querySelector(".search-form")
let loginform = document.querySelector(".login-form")
let menuBar = document.querySelector("#menu-bar") // المتغير ده بيتحكم في ايقونه المنيو
let amenu = document.querySelector(".navbar")  //انكر تاج بيتحكم في الناف بار ككل
let vidBtn = document.querySelectorAll(".video-btn")
  //  كده ابقي اتحكمت في الخمسه عشان عندي مجموعه من الاسبان مش اسبان واحد 
  //مهمه المتغير بتخزن مجموعه من البيانات في واحد متغير بس


function showbar(){
    searchBtn.classList.toggle("fa-times") // بتتحول لاكس
    searchForm.classList.toggle("active") //اكتف دي كلاس مربوط بال سي اس اس
}
/*
classlist=>  خاصيه موجوده في الجافا بتمكني اني اقدر احدد اي كلاس نيم لاي عنصر موجود في الس اس اس او في اتش تي ام ال
toggle بيبدل السيرش بالاكس ونحطلو الايقونه اللي عايزه تتبدل معاها */
function showform(){
    loginform.classList.add("active")
    loginform.innerHTML = `
        <i class="fas fa-times" id="form-close" onclick="hideform()"></i>
        <form action="">
            <h3>login</h3>
            <input type="email" class="box" placeholder="Enter your email">
            <input type="password" class="box" placeholder="Enter your password">
            <input type="submit" value="login now" class="btn">
            <input type="checkbox" id="remember">
            <label for="remember">remember me</label>
            <p>forget password <a href="">click here</a></p>
            <p>don't have acount? <a href="">sign up</a></p>
        </form>
    `;
}
function hideform(){
    loginform.classList.remove("active")
    loginform.innerHTML = ''

}
function showmenu(){
    menuBar.classList.toggle("fa-times") //بتتحول لاكس 
    amenu.classList.toggle("active") //عايزين الاكتف دي تبقي اكتف لما نعمل ريسبونس(يعني نغير نوع الموبايل شو) ع الصفحه وتخفي الناف بار وتحولهم داخل المنيو
}
vidBtn.forEach(slide =>{
    slide.addEventListener("click" , function(){
        document.querySelector(".controls .blue").classList.remove("blue");
        slide.classList.add("blue");
        let src = slide.getAttribute("data-src"); //هنا بيجيب الداتا سورس من كل فيديو 
        document.querySelector("#video-slider").src = src ; 
        // // هنا بيغير مصدر الفيديو حسب الداتا سورس اللي جابها من كل فيديو
        // src اول واحده اللي هو اول فيديو يعني 
        //src تاني واحده دي المتغير اللي بيجيب الداتا سورس من كل فيديو
    })
}) // هيدخل جوه المتغير هيلاقي خمسه اسبان فهينفذ الوظيفه كل فيديو علي foreach
//=> arrow function عشان مش محتاج كذا سطر عشان استخدم التانيه
// 

// slide=>.    function
// event listener =>.  بتمكني اني اضيف حدث معين 
// controls >div ,.blue> ;كلاس 


var swiper = new Swiper(".review-slider", {
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500
  },
    breakpoints: {
        640: {
           slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        },
    }
});
 