let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".questionTwo");
let button = document.querySelector("button");
let login = document.querySelector(".login");
let image = document.querySelector("img")



button.addEventListener("click", function () {
let batman = document.querySelector(".message");
 let answer1 = input1.value;
  let answer2 = input2.value;
 if ( answer1>= 2022 && answer2 === "Realistic" ) {
   batman.innerHTML = "Robert Pattison - The Batman (2022)";
   image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCwrgHCxwxZFrvNUKWkkc7C-mWPuLcJTBq4g&s";
 } else if (answer1 >=2022 && answer2 === "Animated" ) {
   batman.innerHTML = "Troy Baker - Batman and Superman: Battle of the Super Sons (2022)";
   image.src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvfY4TWN1kWy_fe_PoxQM0XybRduv-1Q2wuQ&s";
 } else if (answer1 >=2016 && answer2 ==="Realistic"){
    batman.innerHTML = "Ben Affleck - DCEU (2016)";
   image.src ="https://www.comicbasics.com/wp-content/uploads/2023/06/affleck-batman-1300x702.webp";
 } else if (answer1 >=2016 && answer2 ==="Animated"){
    batman.innerHTML = "Jason O'mara - Batman: Bad Blood (2016)";
   image.src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlZwOVO7zeNrTKnhlMb28FfsD5kmJURnHyhg&s";
 } else if (answer1 >=2005 && answer2 ==="Realistic"){
    batman.innerHTML = "Christopher Nolan - The Dark Knight Trilogy (2005)";
   image.src ="https://cdn.i-scmp.com/sites/default/files/styles/1020x680/public/d8/images/methode/2020/06/04/758ede48-a570-11ea-8ea0-d7434be00753_image_hires_061651.jpeg?itok=EdbD3v0-&v=1591222625";
 } else if (answer1 >=2005 && answer2 ==="Animated"){
    batman.innerHTML = "Rino Romano - The Batman vs. Dracula (2005)";
   image.src ="https://i0.wp.com/manapop.com/wp-content/uploads/2025/12/vlcsnap-2025-04-27-11h10m47s492.png?ssl=1";
 } else if (answer1 >=1989  && answer2 ==="Realistic"){
    batman.innerHTML = "Michael Keaton - Batman (1989)";
   image.src ="https://variety.com/wp-content/uploads/2024/04/M8DBATM_WB002.jpg?w=1000&h=667&crop=1";
 } else if (answer1 >=1989  && answer2 ==="Animated"){
    batman.innerHTML = "Kevin Conroy - Batman: Mask Of The Phantasm (1993)";
   image.src = "https://m.media-amazon.com/images/M/MV5BNGMxYzQ5MGEtMDIyNy00MDA2LWExY2EtZWM1Y2M4ZGIzMTU2XkEyXkFqcGc@._V1_.jpg";
 } else if (answer1 >=1966  && answer2 ==="Realistic"){
    batman.innerHTML = "Adam West - Batman (1966)";
   image.src = "https://ew.com/thmb/hgLKV7XINyx8V7kUFXjEH5MKXq8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Batman_1-a9bfe17821464c098d29b6842c7c56e7.jpg";
 } else if (answer1 >=1966  && answer2 ==="Animated"){
    batman.innerHTML = "Your too old for an animated batman";
   image.src = "https://img.freepik.com/free-vector/hand-drawn-old-man-cartoon-illustration_52683-117765.jpg?semt=ais_hybrid&w=740&q=80";
 } else if (answer1 === ""  && answer2 ===""){
 batman.innerHTML = "Enter your birth year and your preference";
   image.src = "https://i5.walmartimages.com/seo/Enter-Sign_bccf2aa0-436d-46c3-a7cf-a4a501d0ffb1.d59080ef769ac91a8333b2fda4370f7e.jpeg";

 } else {
    batman.innerHTML = "Your too old for any batman";
   image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCk7IeHQSLsv-w9eWOSUl_IVtQ70owFpgo7A&s";
 }
});