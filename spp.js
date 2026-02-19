// agar ham chate hn ka read more ka utton par click karne se baki ka text ya detail dikhen to use hoga 
function readMore(){
    let text = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus neque cupiditate magnam omnis iusto quasi suscipit nesciunt provident animi et porro libero consequatur quo labore itaque dolor necessitatibus repellat. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt corrupti obcaecati dolores fugiat officia, ullam molestiae quod a dicta repellendus sapiente quisquam exercitationem pariatur dolore doloribus laboriosam eius voluptates voluptatibus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, laudantium.lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus neque cupiditate magnam omnis iusto quasi suscipit nesciunt provident animi et porro libero consequatur quo labore itaque dolor necessitatibus repellat. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt corrupti obcaecati dolores fugiat officia, ullam molestiae quod a dicta repellendus sapiente quisquam exercitationem pariatur dolore doloribus laboriosam eius voluptates voluptatibus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, laudantium.loremLorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus neque cupiditate magnam omnis iusto quasi suscipit nesciunt provident animi et porro libero consequatur quo labore itaque dolor necessitatibus repellat. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt corrupti obcaecati dolores fugiat officia, ullam molestiae quod a dicta repellendus sapiente quisquam exercitationem pariatur dolore doloribus laboriosam eius voluptates voluptatibus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, laudantium.lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus neque cupiditate magnam omnis iusto quasi suscipit nesciunt provident animi et porro libero consequatur quo labore itaque dolor necessitatibus repellat. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt corrupti obcaecati dolores fugiat officia, ullam molestiae quod a dicta repellendus sapiente quisquam exercitationem pariatur dolore doloribus laboriosam eius voluptates voluptatibus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, laudantium.";
    document.getElementById('readmore').innerHTML = text;
  
};
const hideText = document.getElementById("hideText");
const link = document.getElementById("textlink");

link.onclick = () => {
    if(hideText.style.display === "none"){
        hideText.style.display = "inline";
        link.textContent = "Read Less";
    }
    else{
        hideText.style.display = "none";
        link.textContent = "Read More";
    }
};